/* Música opcional: solo suena cuando el invitado toca el botón 🎵.
   1) Si existe assets/audio/<musicFile> la reproduce (poné ahí un archivo propio o con licencia).
   2) Si no, genera una melodía original suave (escala pentatónica) con Web Audio. */
(() => {
  const cfg = window.EVENT_CONFIG || {}, btn = document.getElementById("music");
  if (!btn) return;
  let ctx, master, audio, timer, mode = null, playing = false, step = 0, next = 0;
  const MEL = [392,0,440,392, 329.63,0,392,0, 293.66,329.63,392,0, 261.63,0,0,0, 392,440,523.25,440, 392,0,329.63,0, 293.66,0,329.63,293.66, 261.63,0,0,0];
  const BASS = [130.81, 130.81, 110, 98];
  const tone = (f, t, d, g, type) => {
    const o = ctx.createOscillator(), e = ctx.createGain();
    o.type = type; o.frequency.value = f;
    e.gain.setValueAtTime(.0001, t); e.gain.exponentialRampToValueAtTime(g, t + .01); e.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(e); e.connect(master); o.start(t); o.stop(t + d + .05);
  };
  const sched = () => {
    while (next < ctx.currentTime + .5) {
      const f = MEL[step % MEL.length];
      if (f) { tone(f, next, 1.1, .2, "triangle"); tone(f * 2, next, .45, .04, "sine"); }
      if (step % 8 === 0) tone(BASS[(step / 8 | 0) % 4], next, 2.4, .26, "sine");
      next += .36; step++;
    }
  };
  const initSynth = () => {
    master = ctx.createGain(); master.gain.value = cfg.musicVolume ?? .5;
    const d = ctx.createDelay(); d.delayTime.value = .3; const fb = ctx.createGain(); fb.gain.value = .3;
    master.connect(d); d.connect(fb); fb.connect(d); d.connect(ctx.destination); master.connect(ctx.destination);
  };
  const startSynth = () => { if (!master) initSynth(); mode = "synth"; ctx.resume(); next = ctx.currentTime + .05; clearInterval(timer); timer = setInterval(sched, 120); sched(); };
  const ui = on => { playing = on; btn.classList.add("started"); btn.classList.toggle("on", on); btn.setAttribute("aria-pressed", String(on)); btn.setAttribute("aria-label", on ? "Pausar música" : "Activar música"); btn.firstElementChild.textContent = on ? "🎵" : "🔇"; };
  const pause = () => { if (mode === "file") audio.pause(); else if (mode === "synth") { clearInterval(timer); ctx.suspend(); } };
  const resume = () => { if (mode === "file") audio.play(); else if (mode === "synth") startSynth(); };

  btn.addEventListener("click", () => {
    if (playing) { pause(); ui(false); return; }
    if (mode) { resume(); ui(true); return; }
    // Primer toque: el contexto se crea dentro del gesto del usuario
    ctx = new (window.AudioContext || window.webkitAudioContext)(); ctx.resume();
    ui(true);
    if (cfg.musicFile) {
      audio = new Audio(`assets/audio/${encodeURI(cfg.musicFile)}`); audio.loop = true; audio.volume = cfg.musicVolume ?? .5;
      audio.play().then(() => { mode = "file"; }).catch(startSynth);
    } else startSynth();
  });
  document.addEventListener("visibilitychange", () => { if (!mode || !playing) return; document.hidden ? pause() : resume(); });
})();

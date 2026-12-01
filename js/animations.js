(() => {
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $$ = s => [...document.querySelectorAll(s)];
  if (rm) { $$("[data-anim]").forEach(e => e.classList.add("in")); return; }

  // Entrada al hacer scroll (con escalonado por --d)
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
  $$("[data-anim]").forEach(e => io.observe(e));
  // La portada entra apenas se ve
  $$(".cover [data-anim]").forEach(e => e.classList.add("in"));

  // Luciérnagas doradas (partículas suaves) en atardecer y portada
  $$(".fx").forEach(fx => { for (let i = 0; i < 14; i++) {
    const s = document.createElement("i"), z = 4 + Math.random() * 8;
    s.style.cssText = `left:${Math.random() * 100}%;width:${z}px;height:${z}px;animation-duration:${9 + Math.random() * 9}s;animation-delay:${-Math.random() * 12}s;--dx:${(Math.random() - .5) * 80}px`;
    fx.appendChild(s); } });

  // Un único loop de scroll: escenas tipo película, parallax y botón "subir"
  const film = document.querySelector("[data-film]"), frs = $$(".fr"), dots = $$(".dots i"), up = document.querySelector(".up");
  const par = $$("[data-parallax]");
  let tick = false, cur = 0;
  const run = () => {
    tick = false;
    if (film) {
      const r = film.getBoundingClientRect(), p = Math.min(.999, Math.max(0, -r.top / (r.height - innerHeight)));
      const i = Math.floor(p * frs.length);
      if (i !== cur) { frs[cur].classList.remove("on"); dots[cur].classList.remove("on"); cur = i; frs[i].classList.add("on"); dots[i].classList.add("on"); }
    }
    par.forEach(el => { const r = el.getBoundingClientRect(); el.style.translate = `0 ${(r.top + r.height / 2 - innerHeight / 2) * el.dataset.parallax}px`; });
    up.classList.toggle("show", scrollY > innerHeight);
  };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
  run();
})();

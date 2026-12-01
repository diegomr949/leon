(() => {
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // León: el cartel cae letra por letra
  const h1 = document.querySelector(".sign h1");
  if (h1) { const t = h1.textContent.trim(); h1.setAttribute("aria-label", t); h1.innerHTML = [...t].map((c, i) => `<span aria-hidden="true" style="--i:${i}">${c}</span>`).join(""); }
  // Melena y burbujas: se activan al entrar en pantalla
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .3 });
  document.querySelectorAll(".mane,.bubble,.pack li").forEach(e => io.observe(e));
  // Confeti: solo responde a una acción (confirmar)
  const confetti = (n = 70) => {
    if (rm) return;
    const cols = ["#ffb320", "#e0481b", "#2f5d34", "#1fa3c9", "#fff1cf"];
    for (let i = 0; i < n; i++) {
      const c = document.createElement("i"); c.className = "confetti";
      c.style.cssText = `left:${Math.random() * 100}%;background:${cols[i % 5]};--x:${(Math.random() - .5) * 220}px;--r:${Math.random() * 900 - 450}deg;--t:${2.2 + Math.random() * 1.8}s;border-radius:${i % 3 ? 2 : 8}px`;
      document.body.appendChild(c); setTimeout(() => c.remove(), 4200);
    }
  };
  const st = document.getElementById("formStatus");
  if (st) new MutationObserver(() => st.classList.contains("success") && confetti()).observe(st, { attributes: true, attributeFilter: ["class"] });
  ["wa1", "wa2"].forEach(id => document.getElementById(id)?.addEventListener("click", () => confetti(36)));
})();

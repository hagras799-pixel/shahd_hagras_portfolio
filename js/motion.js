/* Motion: scroll reveals, progress bar, hero glow, card tilt, magnetic buttons. */
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* Scroll reveals (items stagger by position inside their parent) */
  $$(".sec-head,.cols>*,.card,.row,.tablist,.proj,.contact").forEach(el => {
    el.classList.add("rv");
    el.style.setProperty("--d", Math.min([...el.parentElement.children].indexOf(el), 5) * 90 + "ms");
  });
  const seen = (th) => new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); o.unobserve(e.target); } }), { threshold: th, rootMargin: "0px 0px -6% 0px" });
  const a = seen(0.12), b = seen(0.02);
  $$(".rv").forEach(el => a.observe(el)); $$(".sec").forEach(el => b.observe(el));
  $$(".chips").forEach(ul => [...ul.children].forEach((li, i) => li.style.setProperty("--i", i)));

  /* Scroll progress + nav shadow */
  const bar = document.getElementById("progress"), nav = document.querySelector(".nav"); let tick = false;
  const onScroll = () => {
    tick = false; const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(scrollY / max, 1) : 0) + ")"; nav.classList.toggle("scrolled", scrollY > 8);
  };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true }); onScroll();

  if (still || !fine) return;

  /* Hero light follows the pointer */
  const hero = document.querySelector(".hero");
  hero.addEventListener("pointermove", e => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty("--mx", e.clientX - r.left + "px"); hero.style.setProperty("--my", e.clientY - r.top + "px");
  });

  /* 3D tilt on project cards */
  $$(".proj").forEach(p => {
    const f = $(".frame", p);
    p.addEventListener("pointermove", e => {
      const r = f.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      f.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) scale(1.015)`;
    });
    p.addEventListener("pointerleave", () => { f.style.transform = ""; });
  });
  function $(s, r) { return r.querySelector(s); }

  /* Magnetic buttons */
  $$(".cta .btn,.nav-cta").forEach(btn => {
    btn.addEventListener("pointermove", e => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * .22).toFixed(1)}px,${((e.clientY - r.top - r.height / 2) * .32).toFixed(1)}px)`;
    });
    btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
  });
})();

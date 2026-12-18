/* Portfolio behaviour: theme, language/RTL, nav, tabs, case-study modal, form, copy. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const store = { get: k => { try { return localStorage.getItem(k) } catch { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch {} } };
  const EN_ERR = { "err.req": "This field is required.", "err.mail": "Enter a valid email, like name@example.com.", "err.min": "Write at least 10 characters.", "c.copied": "Profile link copied", "c.fail": "Copy failed. Please copy the link manually." };
  const EN_ARIA = { "t.aria": "Switch to dark mode", "m.close": "Close" };
  const isAr = () => root.lang === "ar";
  const t = k => isAr() ? (AR[k] ?? EN_ERR[k]) : EN_ERR[k];

  /* ---------- i18n ---------- */
  function translate(scope = document) {
    $$("[data-k]", scope).forEach(el => {
      if (el._en === undefined) el._en = el.innerHTML;
      el.innerHTML = isAr() && AR[el.dataset.k] ? AR[el.dataset.k] : el._en;
    });
    $$("[data-k-aria]", scope).forEach(el => el.setAttribute("aria-label", isAr() ? AR[el.dataset.kAria] : EN_ARIA[el.dataset.kAria]));
  }
  function setLang(l) {
    root.lang = l; root.dir = l === "ar" ? "rtl" : "ltr"; store.set("lang", l);
    translate(); const b = $("#lang"); b.textContent = l === "ar" ? "EN" : "AR";
    b.setAttribute("aria-label", l === "ar" ? "Switch language to English" : "Switch language to Arabic");
    document.title = l === "ar" ? "شهد هجرس | مصممة UI/UX وطالبة علوم حاسب" : "Shahd Hagras | UI/UX Designer & Computer Science Student";
    syncTheme(); 
  }
  $("#lang").addEventListener("click", () => setLang(isAr() ? "en" : "ar"));

  /* ---------- theme ---------- */
  function syncTheme() {
    const dark = root.dataset.theme === "dark";
    const label = isAr() ? (dark ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الليلي") : (dark ? "Switch to light mode" : "Switch to dark mode");
    $("#theme").setAttribute("aria-label", label);
    $("#theme").setAttribute("aria-pressed", dark);
    $('meta[name="theme-color"]').content = dark ? "#1C1512" : "#F6EFE6";
  }
  $("#theme").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; store.set("theme", root.dataset.theme); syncTheme();
  });

  /* ---------- nav: drawer + active section ---------- */
  const menu = $("#menu"), burger = $("#burger");
  const closeMenu = (focus) => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); if (focus) burger.focus(); };
  burger.addEventListener("click", () => {
    const open = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", open);
    if (open) $("a", menu).focus();
  });
  menu.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")) closeMenu(true); });
  const links = $$('.links a[href^="#"]:not(.btn)');
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) links.forEach(a => { const on = a.hash === "#" + en.target.id; a.classList.toggle("on", on); on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); });
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main > section[id]").forEach(s => io.observe(s));

  /* ---------- skills tabs ---------- */
  const tabs = $$('[role="tab"]');
  const pick = tab => tabs.forEach(x => { const on = x === tab; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1; $("#" + x.getAttribute("aria-controls")).hidden = !on; });
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => pick(tab));
    tab.addEventListener("keydown", e => {
      const step = { ArrowRight: isAr() ? -1 : 1, ArrowLeft: isAr() ? 1 : -1 }[e.key];
      if (e.key === "Home" || e.key === "End" || step) {
        e.preventDefault();
        const n = tabs[e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : (i + step + tabs.length) % tabs.length];
        pick(n); n.focus();
      }
    });
  });

  /* ---------- case-study modal (native <dialog>: focus trap + Escape built in) ---------- */
  const dlg = $("#modal"), body = $("#m-body"); let opener = null;
  $$("[data-open]").forEach(b => b.addEventListener("click", () => {
    opener = b; body.replaceChildren($("#" + b.dataset.open).content.cloneNode(true));
    translate(body); dlg.showModal(); dlg.scrollTop = 0; document.body.style.overflow = "hidden"; $("#close").focus();
  }));
  $("#close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", () => { document.body.style.overflow = ""; opener && opener.focus(); });

  /* ---------- copy profile link ---------- */
  $("#copy").addEventListener("click", async e => {
    const btn = e.currentTarget, s = $("#copy-status"), url = btn.dataset.url;
    try { await navigator.clipboard.writeText(url); s.textContent = t("c.copied"); }
    catch { const i = Object.assign(document.createElement("input"), { value: url }); document.body.append(i); i.select();
      try { document.execCommand("copy"); s.textContent = t("c.copied"); } catch { s.textContent = t("c.fail"); } i.remove(); }
    const old = btn.innerHTML; btn.textContent = s.textContent; setTimeout(() => { btn.innerHTML = old; }, 2000);
  });

  /* ---------- init ---------- */
  syncTheme();
  if (isAr()) setLang("ar"); else $("#lang").textContent = "AR";


  /* ---------- certificate lightbox ---------- */
  const lb = $("#lightbox"), lbImg = $("#lb-img");
  $$(".cert-open").forEach(b => b.addEventListener("click", () => { lbImg.src = b.dataset.full; lbImg.alt = $("img", b).alt; lb.showModal(); }));
  $("#lb-close").addEventListener("click", () => lb.close());
  lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
})();

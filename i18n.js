// FenerHotspur — The Digital Universe · UTF-8 Localization (EN / TR / DA)
(() => {
  const STORAGE_KEY = "fh_lang";
  const SUPPORTED = ["en", "tr", "da"];

  const T = {
    en: {
      title: "FenerHotspur — The Digital Universe",
      desc: "FenerHotspur — The Digital Universe. Independent creator, game developer, and digital architect in Copenhagen building games, retro-futuristic TV ecosystems, software, and interactive experiments.",
      skip: "Skip to content",
      nav_works: "Selected Works",
      nav_disciplines: "Disciplines",
      nav_workshop: "Workshop",
      nav_universe: "Universe",
      nav_about: "About",
      drawer_meta: "FenerHotspur — Digital Universe · Copenhagen",
      hero_eyebrow: "Index 00 / The Digital Universe",
      hero_sub: "Independent Creator. Game Developer. Digital Architect.",
      hero_lead: "Building ideas into experiences — from side-scrolling martial arts games and alternate-history lunar simulations to retro-futuristic Android TV ecosystems and experimental web platforms.",
      btn_explore: "Explore Selected Works →",
      btn_github: "Visit GitHub Profile ↗",
      rail_base: "Base: <strong>Copenhagen</strong>",
      rail_archive: "Archive: <strong>26 Public Repositories</strong>",
      rail_focus: "Focus: <strong>Games · TV · Web · Labs</strong>",
      rail_built: "Built independently",
      s1_idx: "01 / Selected Works",
      s1_title: "Crafted across <em>disciplines</em>.",
      s1_copy: "A curated hierarchy of flagship productions, live television platforms, and automated sports intelligence systems. Select any work to inspect its dossier.",
      f_all: "All",
      f_games: "Games",
      f_ent: "Entertainment",
      f_sw: "Software & Data",
      f_exp: "Experiments",
      s2_idx: "02 / Creative Disciplines",
      s2_title: "A multi-disciplinary <em>practice</em>.",
      s3_idx: "03 / The Workshop",
      s3_title: "Ongoing labs &amp; <em>archives</em>.",
      s4_idx: "04 / GitHub Universe",
      s4_title: "Open source &amp; <em>handover-ready</em>.",
      s5_idx: "05 / About",
      footer_motto: "Built independently. Driven by curiosity.",
      footer_bottom_r: "Copenhagen · Static GitHub Pages Architecture",
      modal_close: "Close project dossier"
    },
    tr: {
      title: "FenerHotspur — Dijital Evren",
      desc: "FenerHotspur — Dijital Evren. Kopenhag'da oyunlar, retro-fütüristik TV ekosistemleri, yazılımlar ve etkileşimli deneyimler geliştiren bağımsız üretici ve dijital mimar.",
      skip: "İçeriğe atla",
      nav_works: "Seçili İşler",
      nav_disciplines: "Disiplinler",
      nav_workshop: "Atölye",
      nav_universe: "Evren",
      nav_about: "Hakkında",
      drawer_meta: "FenerHotspur — Dijital Evren · Kopenhag",
      hero_eyebrow: "İndeks 00 / Dijital Evren",
      hero_sub: "Bağımsız Üretici. Oyun Geliştirici. Dijital Mimar.",
      hero_lead: "Fikirleri deneyimlere dönüştürüyorum — yandan kaydırmalı dövüş sanatları oyunları ve alternatif tarih ay simülasyonlarından retro-fütüristik Android TV ekosistemlerine ve deneysel web platformlarına kadar.",
      btn_explore: "Seçili İşleri Keşfet →",
      btn_github: "GitHub Profilini Ziyaret Et ↗",
      rail_base: "Konum: <strong>Kopenhag</strong>",
      rail_archive: "Arşiv: <strong>26 Açık Depo</strong>",
      rail_focus: "Odak: <strong>Oyun · TV · Web · Laboratuvar</strong>",
      rail_built: "Bağımsız olarak üretildi",
      s1_idx: "01 / Seçili İşler",
      s1_title: "Farklı <em>disiplinlerde</em> üretildi.",
      s1_copy: "Amiral gemisi yapımlar, canlı televizyon platformları ve otonom spor analitiği sistemlerinden oluşan seçkin bir arşiv. Dosyasını incelemek için herhangi bir projeye tıklayın.",
      f_all: "Tümü",
      f_games: "Oyunlar",
      f_ent: "Eğlence",
      f_sw: "Yazılım & Veri",
      f_exp: "Deneyler",
      s2_idx: "02 / Yaratıcı Disiplinler",
      s2_title: "Çok disiplinli bir <em>pratik</em>.",
      s3_idx: "03 / Atölye",
      s3_title: "Devam eden laboratuvarlar ve <em>arşivler</em>.",
      s4_idx: "04 / GitHub Evreni",
      s4_title: "Açık kaynak ve <em>teslime hazır</em>.",
      s5_idx: "05 / Hakkında",
      footer_motto: "Bağımsız üretildi. Merakla beslendi.",
      footer_bottom_r: "Kopenhag · Statik GitHub Pages Mimarisi",
      modal_close: "Proje dosyasını kapat"
    },
    da: {
      title: "FenerHotspur — Det Digitale Univers",
      desc: "FenerHotspur — Det Digitale Univers. Uafhængig skaber, spiludvikler og digital arkitekt i København.",
      skip: "Spring til indhold",
      nav_works: "Udvalgte Værker",
      nav_disciplines: "Discipliner",
      nav_workshop: "Værksted",
      nav_universe: "Univers",
      nav_about: "Om",
      drawer_meta: "FenerHotspur — Digitalt Univers · København",
      hero_eyebrow: "Indeks 00 / Det Digitale Univers",
      hero_sub: "Uafhængig Skaber. Spiludvikler. Digital Arkitekt.",
      hero_lead: "Ideer omsat til oplevelser — fra kampsportsspil og alternative månesimulationer til retro-futuristiske Android TV-økosystemer og eksperimentelle webplatforme.",
      btn_explore: "Udforsk Udvalgte Værker →",
      btn_github: "Besøg GitHub-profil ↗",
      rail_base: "Base: <strong>København</strong>",
      rail_archive: "Arkiv: <strong>26 Offentlige Repos</strong>",
      rail_focus: "Fokus: <strong>Spil · TV · Web · Labs</strong>",
      rail_built: "Bygget uafhængigt",
      s1_idx: "01 / Udvalgte Værker",
      s1_title: "Skabt på tværs af <em>discipliner</em>.",
      s1_copy: "En kurateret samling af flagskibsprojekter, live tv-platforme og automatiserede sportsanalysesystemer. Vælg et projekt for at åbne dets dossier.",
      f_all: "Alle",
      f_games: "Spil",
      f_ent: "Underholdning",
      f_sw: "Software & Data",
      f_exp: "Eksperimenter",
      s2_idx: "02 / Kreative Discipliner",
      s2_title: "En tværfaglig <em>praksis</em>.",
      s3_idx: "03 / Værkstedet",
      s3_title: "Igangværende labs &amp; <em>arkiver</em>.",
      s4_idx: "04 / GitHub-univers",
      s4_title: "Open source &amp; <em>klar til overdragelse</em>.",
      s5_idx: "05 / Om",
      footer_motto: "Bygget uafhængigt. Drevet af nysgerrighed.",
      footer_bottom_r: "København · Statisk GitHub Pages-arkitektur",
      modal_close: "Luk projektdossier"
    }
  };

  function detectLang() {
    try {
      const q = new URLSearchParams(window.location.search).get("lang");
      if (q && SUPPORTED.includes(q.toLowerCase())) {
        const l = q.toLowerCase();
        localStorage.setItem(STORAGE_KEY, l);
        return l;
      }
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.includes(saved)) return saved;
    } catch (_) {}
    return "en";
  }

  let lang = detectLang();

  function apply(l) {
    const d = T[l] || T.en;
    document.documentElement.lang = l;
    document.title = d.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", d.desc);

    const setText = (sel, val) => {
      document.querySelectorAll(sel).forEach((el) => { el.textContent = val; });
    };
    const setHtml = (sel, val) => {
      document.querySelectorAll(sel).forEach((el) => { el.innerHTML = val; });
    };

    setText(".skip-link", d.skip);
    ['works', 'disciplines', 'workshop', 'universe', 'about'].forEach((id) => {
      setText(`header .nav-links a[href="#${id}"], .mobile-drawer nav a[href="#${id}"]`, d[`nav_${id}`]);
    });
    setText(".drawer-meta", d.drawer_meta);
    setText(".hero .eyebrow span:last-child", d.hero_eyebrow);
    setText(".hero-subtitle-serif", d.hero_sub);
    setText(".hero-lead", d.hero_lead);
    setText('.hero-actions a[href="#works"]', d.btn_explore);
    setText('.hero-actions a[href*="github.com"]', d.btn_github);

    const railSpans = document.querySelectorAll(".hero-rail-group span");
    if (railSpans[0]) railSpans[0].innerHTML = d.rail_base;
    if (railSpans[1]) railSpans[1].innerHTML = d.rail_archive;
    if (railSpans[2]) railSpans[2].innerHTML = d.rail_focus;
    const railEnd = document.querySelector(".hero-rail > span");
    if (railEnd) railEnd.textContent = d.rail_built;

    const secMap = [
      ["#works", d.s1_idx, d.s1_title],
      ["#disciplines", d.s2_idx, d.s2_title],
      ["#workshop", d.s3_idx, d.s3_title],
      ["#universe", d.s4_idx, d.s4_title],
      ["#about", d.s5_idx, null]
    ];
    secMap.forEach(([sel, idx, title]) => {
      const idxEl = document.querySelector(`${sel} .section-index`);
      if (idxEl) idxEl.textContent = idx;
      if (title) {
        const titleEl = document.querySelector(`${sel} .section-title`);
        if (titleEl) titleEl.innerHTML = title;
      }
    });
    setText("#works .section-copy", d.s1_copy);

    const fMap = { all: d.f_all, games: d.f_games, entertainment: d.f_ent, software: d.f_sw, experiments: d.f_exp };
    Object.entries(fMap).forEach(([k, v]) => setText(`.filter-btn[data-filter="${k}"]`, v));

    setText(".footer-motto", d.footer_motto);
    const fb = document.querySelectorAll(".footer-bottom span");
    if (fb[1]) fb[1].textContent = d.footer_bottom_r;

    const mc = document.getElementById("modal-close");
    if (mc) mc.setAttribute("aria-label", d.modal_close);

    document.querySelectorAll(".fh-lang-btn[data-lang]").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === l;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function setLang(l) {
    if (!SUPPORTED.includes(l)) return;
    lang = l;
    try { localStorage.setItem(STORAGE_KEY, l); } catch (_) {}
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", l);
      window.history.replaceState({}, "", url.toString());
    } catch (_) {}
    apply(l);
  }

  function init() {
    document.querySelectorAll(".fh-lang-btn[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.getAttribute("data-lang")));
    });
    apply(lang);
  }

  window.FHI18N = { setLang, getLang: () => lang };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

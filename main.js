(() => {
  const SITE = window.SITE || {};
  const PROJECTS = window.PROJECTS || [];
  const CLIENTS = window.CLIENTS || [];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  const $ = s => document.querySelector(s);
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const icon = id => `<svg class="icon" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const meta = p => [p.client !== p.title ? p.client : "", p.type].filter(Boolean).join(" — ");
  const roleLine = p => (p.roles || []).join(" · ");

  /* ───────── Site text ───────── */
  document.querySelectorAll("[data-site]").forEach(el => { if (SITE[el.dataset.site]) el.textContent = SITE[el.dataset.site]; });
  $("#year").textContent = new Date().getFullYear();
  if (SITE.email) $("#mailBig").href = `mailto:${SITE.email}`;
  $("#contactLinks").innerHTML = [
    SITE.email && `<li><a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></li>`,
    SITE.instagram && `<li><a href="https://instagram.com/${esc(SITE.instagram)}" target="_blank" rel="noopener">Instagram @${esc(SITE.instagram)}</a></li>`,
    SITE.phone && `<li><a href="tel:${esc(SITE.phone.replace(/\s/g, ""))}">${esc(SITE.phone)}</a></li>`
  ].filter(Boolean).join("");

  /* ───────── Search ───────── */
  const hay = PROJECTS.map(p => ({
    p,
    strong: norm(`${p.title} ${p.client}`),
    all: norm(`${p.title} ${p.client} ${p.type} ${p.year} ${(p.roles || []).join(" ")} ${(p.tags || []).join(" ")} ${p.keywords || ""} ${p.description || ""}`)
  }));
  const search = q => {
    const terms = norm(q).split(/[\s,]+/).filter(Boolean);
    if (!terms.length) return null;
    return hay
      .filter(h => terms.every(t => h.all.includes(t)))
      .map(h => ({ p: h.p, score: terms.reduce((s, t) => s + (h.strong.includes(t) ? 3 : 0) + (norm((h.p.tags || []).join(" ")).includes(t) ? 2 : 0), 0) }))
      .sort((a, b) => b.score - a.score || PROJECTS.indexOf(a.p) - PROJECTS.indexOf(b.p))
      .map(h => h.p);
  };

  /* ───────── Strip ───────── */
  const strip = $("#strip");
  const status = $("#status");
  // ?work=id,id,… → a hand-picked set (e.g. for a job application) replaces the featured row
  const picked = (new URLSearchParams(location.search).get("work") || "")
    .split(",").map(s => s.trim()).filter(Boolean)
    .map(id => PROJECTS.find(p => p.id === id)).filter(Boolean);
  const featured = picked.length ? picked : PROJECTS.filter(p => p.featured).slice(0, 3);

  const cover = p => {
    if (p.cover) return `<div class="card-cover" style="--c:${esc(p.color || "#222")}"><img src="${esc(p.cover)}" alt="" loading="lazy" decoding="async"${p.coverPos ? ` style="object-position:${esc(p.coverPos)}"` : ""}></div>`;
    return `<div class="card-cover is-placeholder" style="--c:${esc(p.color || "#222")}"><span class="ph">Cover · ${esc(p.id)}.jpg</span></div>`;
  };
  const card = (p, i) => `
    <button class="card" type="button" data-id="${esc(p.id)}" style="--i:${i}" aria-label="${esc(`${p.title}, ${meta(p)}`)}">
      ${cover(p)}
      ${p.video ? `<span class="card-play">${icon("play")}Play</span>` : ""}
      <span class="card-label">
        <span class="card-title">${esc(p.title)}</span>
        <span class="card-meta">${esc(roleLine(p) || meta(p))}</span>
      </span>
    </button>`;
  const moreCard = i => `
    <button class="card card-more" type="button" data-more style="--i:${i}" aria-label="See all ${PROJECTS.length} projects">
      ${icon("plus")}<span>All work · ${PROJECTS.length}</span>
    </button>`;

  const renderStrip = (list, q) => {
    resetMotion();
    if (list && !list.length) {
      strip.classList.remove("is-scroll");
      strip.innerHTML = `<div class="strip-empty"><strong>Nothing for “${esc(q)}”</strong>Try a word below or open all work</div>`;
      return;
    }
    const items = list || featured;
    strip.classList.toggle("is-scroll", items.length > 3);
    strip.innerHTML = items.map(card).join("") + moreCard(items.length);
  };

  const q = $("#q");
  const qClear = $("#qClear");
  const tagsEl = $("#tags");

  // quick-search chips: the most used tags
  const tagCount = {};
  PROJECTS.forEach(p => (p.tags || []).forEach(t => { tagCount[t] = (tagCount[t] || 0) + 1; }));
  const topTags = Object.entries(tagCount).sort((a, b) => b[1] - a[1]).slice(0, 7).map(([t]) => t);
  tagsEl.innerHTML = topTags.map(t => `<button class="tag" type="button" aria-pressed="false" data-tag="${esc(t)}">${esc(t)}</button>`).join("");

  const update = () => {
    const value = q.value.trim();
    const list = search(value);
    renderStrip(list, value);
    qClear.hidden = !value;
    tagsEl.querySelectorAll(".tag").forEach(b => b.setAttribute("aria-pressed", String(norm(b.dataset.tag) === norm(value))));
    if (!list) status.innerHTML = picked.length
      ? `<b>Picked for you</b> · ${featured.length} project${featured.length > 1 ? "s" : ""} · <a href="${esc(location.pathname)}">See all work</a>`
      : `<b>Selected work</b> · ${featured.length} of ${PROJECTS.length}`;
    else status.innerHTML = list.length
      ? `<b>${list.length} result${list.length > 1 ? "s" : ""}</b> for “${esc(value)}” · <button type="button" data-reset>Show selected work</button>`
      : `<b>0 results</b> · <button type="button" data-reset>Show selected work</button>`;
  };

  q.addEventListener("input", update);
  $("#search").addEventListener("submit", e => { e.preventDefault(); strip.querySelector(".card")?.focus(); });
  qClear.addEventListener("click", () => { q.value = ""; update(); q.focus(); });
  tagsEl.addEventListener("click", e => {
    const b = e.target.closest(".tag");
    if (!b) return;
    q.value = b.getAttribute("aria-pressed") === "true" ? "" : b.dataset.tag;
    update();
  });
  status.addEventListener("click", e => { if (e.target.closest("[data-reset]")) { q.value = ""; update(); } });
  addEventListener("keydown", e => {
    if (e.key === "/" && !/input|textarea/i.test(document.activeElement.tagName) && !document.querySelector("dialog[open]")) {
      e.preventDefault(); q.focus();
    }
  });

  /* Smooth hover: each card's flex-grow eases toward its target every frame.
     Gaps between cards don't count as leaving, so nothing snaps back mid-move. */
  const wide = matchMedia("(min-width: 761px)");
  let active = null, raf = 0;
  const grow = new Map();
  const scrolling = () => strip.classList.contains("is-scroll");
  // Row mode: flex-grow shares. Scroll mode (search results): a width multiplier,
  // so the hovered card grows and the others keep their size.
  const goal = c => {
    const more = c.hasAttribute("data-more");
    if (scrolling()) return !more && c === active ? 1.7 : 1;
    if (!active) return more ? .32 : 1;
    if (c === active) return more ? .5 : 1.7;
    return more ? .32 : .85;
  };
  const baseWidth = () => Math.min(460, Math.max(280, innerWidth * .3)); // matches the CSS clamp
  // Timed tween on a hard ease-out — cubic-bezier(0, .85, .1, 1): bursts on the first frame, then lands.
  // Each card tweens from wherever it is, so switching cards mid-move never jumps.
  const DUR = 450; // ms
  const bez = (x1, y1, x2, y2) => {
    const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
    const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    const X = t => ((ax * t + bx) * t + cx) * t, Y = t => ((ay * t + by) * t + cy) * t;
    const dX = t => (3 * ax * t + 2 * bx) * t + cx;
    return x => {
      let t = x;
      for (let i = 0; i < 8; i++) { const d = dX(t); if (Math.abs(d) < 1e-6) break; t -= (X(t) - x) / d; t = Math.min(1, Math.max(0, t)); }
      let lo = 0, hi = 1; // bisection fallback for flat spots
      if (Math.abs(X(t) - x) > 1e-4) { t = x; for (let i = 0; i < 30; i++) { (X(t) < x ? (lo = t) : (hi = t)); t = (lo + hi) / 2; } }
      return Y(t);
    };
  };
  const snap = bez(0, .85, .1, 1);
  const tick = now => {
    let moving = false;
    strip.querySelectorAll(".card").forEach(c => {
      const t = goal(c);
      let s = grow.get(c);
      if (!s) { // first hover after a render: start from the resting size, not the target
        const rest = scrolling() ? 1 : c.hasAttribute("data-more") ? .32 : 1;
        s = { x: rest, from: rest, to: rest, t0: now }; grow.set(c, s);
      }
      if (s.to !== t) { s.from = s.x; s.to = t; s.t0 = now; }
      const p = Math.min(1, (now - s.t0) / DUR);
      s.x = s.from + (s.to - s.from) * snap(p);
      if (p < 1) moving = true;
      if (scrolling()) { if (!c.hasAttribute("data-more")) c.style.flexBasis = `${(baseWidth() * s.x).toFixed(1)}px`; }
      else c.style.flexGrow = s.x.toFixed(4);
    });
    raf = moving ? requestAnimationFrame(tick) : 0;
  };
  const setActive = c => {
    if (c === active) return;
    active = c;
    strip.querySelectorAll(".card").forEach(x => x.classList.toggle("is-active", x === c));
    strip.classList.toggle("has-active", !!c);
    if (!wide.matches) return;
    if (!raf) raf = requestAnimationFrame(tick);
  };
  const resetMotion = () => {
    cancelAnimationFrame(raf); raf = 0; active = null; grow.clear();
    strip.classList.remove("has-active");
  };
  strip.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    const c = e.target.closest(".card");
    if (c) setActive(c); // over a gap: keep the current card open
  });
  strip.addEventListener("pointerleave", () => setActive(null));
  strip.addEventListener("focusin", e => { const c = e.target.closest(".card"); if (c) setActive(c); });
  strip.addEventListener("focusout", e => { if (!strip.contains(e.relatedTarget)) setActive(null); });
  wide.addEventListener("change", () => { resetMotion(); strip.querySelectorAll(".card").forEach(x => { x.style.flexGrow = ""; x.classList.remove("is-active"); }); });

  strip.addEventListener("click", e => {
    const c = e.target.closest(".card");
    if (!c) return;
    if (c.hasAttribute("data-more")) openIndex(q.value.trim());
    else openViewer(c.dataset.id);
  });

  /* ───────── Clients ───────── */
  $("#logos").innerHTML = CLIENTS.map(c => `
    <li>
      <button class="logo-cell" type="button"${c.project ? ` data-id="${esc(c.project)}"` : " disabled"} aria-label="${esc(`${c.name}${c.info ? `: ${c.info}` : ""}`)}">
        <span class="logo-face">${c.logo
          ? `<img src="${esc(c.logo)}" alt="" loading="lazy">`
          : `<span class="logo-ph">${esc(c.name)}</span>`}</span>
        ${c.info ? `<span class="logo-info" aria-hidden="true"><b>${esc(c.name)}</b><span>${esc(c.info)}</span></span>` : ""}
      </button>
    </li>`).join("");
  $("#logos").addEventListener("click", e => {
    const b = e.target.closest(".logo-cell[data-id]");
    if (b) openViewer(b.dataset.id);
  });

  /* ───────── Dialog helpers ───────── */
  const wireClose = d => {
    d.addEventListener("click", e => { if (e.target.closest("[data-close]")) d.close(); });
    d.addEventListener("close", () => { document.body.style.overflow = ""; });
  };
  const show = d => { document.body.style.overflow = "hidden"; d.showModal(); };

  /* ───────── Index ("+") ───────── */
  const index = $("#index");
  const iq = $("#iq");
  const list = $("#indexList");
  const empty = $("#indexEmpty");
  $("#indexCount").textContent = PROJECTS.length;
  wireClose(index);

  // Full-screen reel: one project per screen. A wheel flick or arrow key moves exactly one
  // project (no free scrolling); the side list shows where you are and jumps on click.
  const reelNav = $("#reelNav");
  let cur = 0, wheelQuiet = 0, wheelHeld = false;
  const slides = () => list.querySelectorAll(".slide");
  // the side list is a drum: each name sits at its distance from the current project (--d),
  // so it rolls, tilts and fades away from the middle like a physical picker wheel
  const markNav = () => reelNav.querySelectorAll("button").forEach((b, k) => {
    const d = k - cur;
    b.setAttribute("aria-current", d === 0 ? "true" : "false");
    b.style.setProperty("--d", d);
    b.style.setProperty("--a", Math.abs(d));
  });
  const go = k => { // instant, like pressing a "next" button: no glide from one project to the next
    const n = slides().length; if (!n) return;
    cur = Math.max(0, Math.min(n - 1, k)); markNav();
    index.scrollTop = cur * index.clientHeight;
  };
  index.addEventListener("wheel", e => {
    if (!slides().length || Math.abs(e.deltaY) < 2) return;
    e.preventDefault();
    // one move per gesture: ignore the rest of the flick (trackpad inertia) until the wheel goes quiet
    clearTimeout(wheelQuiet); wheelQuiet = setTimeout(() => { wheelHeld = false; }, 160);
    if (wheelHeld) return;
    wheelHeld = true;
    go(cur + Math.sign(e.deltaY));
  }, { passive: false });
  index.addEventListener("keydown", e => {
    if (e.target === iq) return;
    const k = { ArrowDown: 1, PageDown: 1, " ": 1, ArrowUp: -1, PageUp: -1 }[e.key];
    if (k) { e.preventDefault(); go(cur + k); }
    if (e.key === "Home") { e.preventDefault(); go(0); }
    if (e.key === "End") { e.preventDefault(); go(slides().length - 1); }
  });
  reelNav.addEventListener("click", e => { const b = e.target.closest("[data-go]"); if (b) go(+b.dataset.go); });
  // touch / scrollbar: keep the side list in sync with wherever the reel ends up
  index.addEventListener("scroll", () => {
    const k = Math.round(index.scrollTop / (index.clientHeight || 1));
    if (k !== cur) { cur = k; markNav(); }
  }, { passive: true });

  // Full-screen reel: one project per screen.
  const slideObserver = new IntersectionObserver(entries => entries.forEach(en => {
    en.target.classList.toggle("in", en.isIntersecting);
  }), { root: index, threshold: .55 });

  const renderIndex = () => {
    const value = iq.value.trim();
    const items = search(value) || PROJECTS;
    slideObserver.disconnect();
    list.innerHTML = items.map((p, k) => `
      <li class="slide" style="--c:${esc(p.color || "#222")}">
        <button type="button" data-id="${esc(p.id)}" aria-label="Open ${esc(p.title)}">
          <span class="slide-img" style="${p.cover ? `background-image:url('${esc(p.cover)}');` : ""}background-position:${esc(p.coverPos || "center")}"></span>
          <span class="slide-info">
            ${roleLine(p) ? `<span class="slide-roles">${esc(roleLine(p))}</span>` : ""}
            <span class="slide-title"><span>${esc(p.title)}</span></span>
            <span class="slide-meta">${esc([p.client, p.year].filter(Boolean).join(" · "))}</span>
          </span>
          <span class="slide-open">Open project<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></span>
        </button>
      </li>`).join("");
    list.querySelectorAll(".slide").forEach(s => slideObserver.observe(s));
    reelNav.innerHTML = items.map((p, k) => `<li><button type="button" data-go="${k}">${esc(p.title)}</button></li>`).join("");
    index.scrollTop = 0; cur = 0; markNav();
    empty.hidden = items.length > 0;
    empty.textContent = items.length ? "" : `Nothing for “${value}”.`;
  };
  const openIndex = value => {
    iq.value = value || "";
    show(index);
    renderIndex();
    if (fine) iq.focus({ preventScroll: true });
  };
  iq.addEventListener("input", renderIndex);
  list.addEventListener("click", e => {
    const b = e.target.closest("button[data-id]");
    if (b) { index.close(); openViewer(b.dataset.id); }
  });

  /* ───────── Viewer ───────── */
  const viewer = $("#viewer");
  const media = $("#viewerMedia");
  wireClose(viewer);
  // the close event fires async: skip the cleanup if another project was opened in the meantime
  viewer.addEventListener("close", () => {
    if (viewer.open) return;
    media.innerHTML = "";
    history.replaceState(null, "", location.pathname + location.search); // drop #project from the address
  });
  // every project has its own link: …/#samsung opens it directly
  const projectLink = id => `${location.origin}${location.pathname}#${id}`;
  const fromHash = () => { const id = decodeURIComponent(location.hash.slice(1)); if (PROJECTS.some(p => p.id === id)) openViewer(id); };
  addEventListener("hashchange", fromHash);
  $("#copyLink").addEventListener("click", async e => {
    const btn = e.currentTarget, url = projectLink(current.id);
    try { await navigator.clipboard.writeText(url); btn.dataset.state = "done"; }
    catch { prompt("Copy this link:", url); }
    setTimeout(() => { delete btn.dataset.state; }, 1600);
  });

  const outroHTML = o => {
    const stats = (o?.stats || []).filter(s => s.value);
    if (!o || !(o.text || o.url || stats.length)) return "";
    return `${stats.length ? `<ul class="outro-stats" role="list">${stats.map(s => `<li><b>${esc(s.value)}</b><span>${esc(s.label)}</span></li>`).join("")}</ul>` : ""}
      <p class="outro-text">${esc(o.text || "")}${o.url ? ` <a href="${esc(o.url)}" target="_blank" rel="noopener">${esc(o.handle || "Open Instagram")}<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a>` : ""}</p>`;
  };

  const embed = (v, poster) => {
    if (!v) return "";
    if (v.type === "file" && v.src) {
      return `<video src="${esc(v.src)}"${poster ? ` poster="${esc(poster)}"` : ""} controls autoplay playsinline preload="metadata"></video>`;
    }
    if (!v.id) return "";
    if (v.type === "instagram") {
      return `<iframe src="https://www.instagram.com/p/${encodeURIComponent(v.id)}/embed/" title="Instagram post" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen scrolling="no" loading="lazy"></iframe>`;
    }
    const src = v.type === "vimeo"
      ? `https://player.vimeo.com/video/${encodeURIComponent(v.id)}?autoplay=1&dnt=1`
      : `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?autoplay=1&rel=0&modestbranding=1`;
    return `<iframe src="${src}" title="Video" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen></iframe>`;
  };
  const ratioOf = v => v?.ratio || (v?.vertical ? "9/16" : "16/9");
  const shape = r => { const [w, h] = r.split("/").map(Number); return h > w ? "tall" : h === w ? "square" : "wide"; };

  let current = null;
  const showClip = (p, i) => {
    const clips = [p.video, ...(p.extras || [])].filter(Boolean);
    const v = clips[i];
    const r = ratioOf(v);
    const poster = i === 0 && shape(r) === "wide" ? p.cover : "";
    const bg = p.cover && !v ? `background-image:url('${esc(p.cover)}');` : "";
    if (v?.mockup) { // the video plays on a screen inside a real-world photo
      const m = v.mockup, [l, t, w, h] = m.screen;
      media.innerHTML = `<div class="frame mock" style="aspect-ratio:${esc(m.ratio)}">
        <img src="${esc(m.image)}" alt="">
        <div class="mock-screen" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%">
          <video src="${esc(v.src)}" autoplay muted loop playsinline preload="auto" style="object-fit:${m.fit === "cover" ? "cover" : "fill"}"></video>
        </div>
      </div>`;
    } else {
    const kind = v?.type === "instagram" ? "insta" : shape(r);
    media.innerHTML = `<div class="frame ${kind}" style="${kind === "insta" ? "" : `aspect-ratio:${r};`}--c:${esc(p.color || "#222")};${bg}">${embed(v, poster)}</div>`;
    }
    $("#viewerOutro").innerHTML = outroHTML(p.outro);
    $("#viewerClips").innerHTML = clips.length > 1
      ? clips.map((c, k) => `<li><button class="tag" type="button" data-clip="${k}" aria-pressed="${k === i}">${esc(c.label || `Clip ${k + 1}`)}</button></li>`).join("")
      : "";
  };

  function openViewer(id) {
    const p = PROJECTS.find(x => x.id === id);
    if (!p) return;
    current = p;
    showClip(p, 0);
    viewer.scrollTop = 0;
    $("#viewerMeta").textContent = [p.client, p.type, p.year].filter(Boolean).join(" · ");
    $("#viewerTitle").textContent = p.title;
    // @handles listed in p.creators become brighter names with a hover card
    const byHandle = Object.fromEntries((p.creators || []).map(c => [c.handle.toLowerCase(), c]));
    $("#viewerDesc").innerHTML = esc(p.description || "").replace(/@([\w.]*\w)/g, (m, h) => {
      const c = byHandle[h.toLowerCase()];
      if (!c) return m;
      return `<span class="mention" tabindex="0">@${esc(c.handle)}<span class="mention-card" role="tooltip">
        <b>${esc(c.name)}</b>${c.info ? `<span>${esc(c.info)}</span>` : ""}
        <a href="https://www.instagram.com/${encodeURIComponent(c.handle)}/" target="_blank" rel="noopener">Instagram<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a>
      </span></span>`;
    });
    $("#viewerRole").textContent = p.role || roleLine(p);
    $("#viewerTags").innerHTML = (p.tags || []).map(t => `<li><button class="tag" type="button" data-tag="${esc(t)}">${esc(t)}</button></li>`).join("");
    $("#viewerLinks").innerHTML = (p.links || []).map(l => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a></li>`).join("");
    history.replaceState(null, "", `${location.pathname}${location.search}#${p.id}`);
    if (!viewer.open) show(viewer);
  }
  $("#viewerClips").addEventListener("click", e => {
    const b = e.target.closest("[data-clip]");
    if (b && current) showClip(current, +b.dataset.clip);
  });
  // tags in the viewer run a search
  $("#viewerTags").addEventListener("click", e => {
    const b = e.target.closest("[data-tag]");
    if (!b) return;
    viewer.close();
    q.value = b.dataset.tag;
    update();
    $("#work").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  });

  /* ───────── Go ───────── */
  update();
  fromHash();
  if (!reduce) {
    document.documentElement.classList.add("intro");
    setTimeout(() => document.documentElement.classList.remove("intro"), 1200);
  }
})();

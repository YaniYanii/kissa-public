// KISSA site behaviour: menu, bag, waitlist popup, lightbox, shop filters, product page.
(() => {
  const K = window.KISSA, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
                  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };

  /* drawers (menu + bag) */
  const scrim = $(".scrim");
  const closeAll = () => { $$(".drawer.on").forEach((d) => d.classList.remove("on")); scrim.classList.remove("on"); document.body.style.overflow = ""; resetMenu(); };
  const open = (sel) => { closeAll(); $(sel).classList.add("on"); scrim.classList.add("on"); document.body.style.overflow = "hidden"; };
  $$("[data-open]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); open(b.dataset.open); }));
  $$("[data-close]").forEach((b) => b.addEventListener("click", closeAll));
  scrim.addEventListener("click", closeAll);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeAll(); closeLb(); } });
  /* menu groups open in place, one at a time */
  function resetMenu() { $$("[data-acc]").forEach((b) => b.setAttribute("aria-expanded", "false")); }
  $$("[data-acc]").forEach((b) => b.addEventListener("click", () => {
    const was = b.getAttribute("aria-expanded") === "true"; resetMenu(); b.setAttribute("aria-expanded", was ? "false" : "true");
  }));

  /* waitlist dialog: once per visitor after some scrolling, or from any "join" button */
  const pop = $("#pop");
  const popH = pop && $("h2", pop), popP = pop && $("p", pop), popDef = pop && [popH.textContent, popP.textContent];
  const showPop = (msg) => {
    if (!pop || !pop.showModal) { location.href = "../website/index.html#waitlist"; return; }
    if (pop.open) return;
    const m = msg || popDef; popH.textContent = m[0]; popP.textContent = m[1];
    closeAll(); pop.showModal(); store.set("kissa-popup", "1");
  };
  $$("[data-join]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); showPop(); }));
  $$("[data-checkout]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault();
    const st = $$(".steps li"); if (st[1]) { st.forEach((x, i) => x.classList.toggle("on", i < 2)); }
    showPop(["Checkout opens at launch", "KISSA opens in Spring 2027. Join the waitlist and get 15% off your first order when we launch."]); }));
  if (pop) {
    $$("[data-pop-close]", pop).forEach((b) => b.addEventListener("click", () => pop.close()));
    pop.addEventListener("click", (e) => { if (e.target === pop) pop.close(); });
    if (store.get("kissa-popup") !== "1" && !document.body.dataset.nopop) {
      const onScroll = () => {
        if (scrollY < (document.body.scrollHeight - innerHeight) * 0.35) return;
        removeEventListener("scroll", onScroll); showPop();
      };
      addEventListener("scroll", onScroll, { passive: true });
    }
  }

  /* lightbox: photo grows a bit, page shaded, arrows + swipe, tap outside closes */
  const lb = $(".lb"); let list = [], idx = 0;
  const show = () => { $(".frame img", lb).src = list[idx]; };
  window.openLb = (srcs, i) => { list = srcs; idx = i; show(); lb.classList.add("on"); document.body.style.overflow = "hidden"; };
  function closeLb() { if (lb) { lb.classList.remove("on"); document.body.style.overflow = ""; } }
  if (lb) {
    lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
    $(".prev", lb).addEventListener("click", () => { idx = (idx - 1 + list.length) % list.length; show(); });
    $(".next", lb).addEventListener("click", () => { idx = (idx + 1) % list.length; show(); });
    let x0 = null;
    lb.addEventListener("touchstart", (e) => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) { idx = (idx + (dx < 0 ? 1 : -1) + list.length) % list.length; show(); }
    });
  }
  $$("[data-wall]").forEach((wall) => {
    const all = $$("button", wall);
    all.forEach((b) => b.addEventListener("click", () => {
      const btns = all.filter((x) => x.offsetParent !== null);
      openLb(btns.map((x) => $("img", x).src), btns.indexOf(b));
    }));
  });

  /* helpers for cards */
  const sw = (c, on) => `<span class="sw${on ? " on" : ""}" style="background:${K.COLOURS[c].hex}" title="${K.COLOURS[c].name}"></span>`;
  const placeholder = (item, c) => {
    const hex = K.COLOURS[c].hex, dark = ["burgundy", "black"].includes(c);
    const stripe = item.line === "lina" ? `<span class="stripes"><i style="background:${c === "burgundy" ? K.COLOURS["ballet-slipper"].hex : K.COLOURS.burgundy.hex}"></i><i style="background:${c === "burgundy" ? K.COLOURS["ballet-slipper"].hex : K.COLOURS.burgundy.hex}"></i></span>` : "";
    return `<div class="ph-box tex-jersey" style="background-color:${hex};color:${dark ? "#fff" : "#4F2631"}">${stripe}<span class="soon">Photos coming soon</span></div>`;
  };
  const pic = (item, c, main) => item.photos && item.photos[c] ? `<img src="${rot(item, c, main)[0]}" alt="${item.name} in ${K.COLOURS[c].name}" loading="lazy">` : placeholder(item, c);
  const href = (item, c) => `../website/product.html?item=${item.id}&colour=${c}`;
  /* Shop grid cards: browse the colour's photos with arrows / swipe before opening the product (Yana 12-21 05:27) */
  /* colour switch on a card: each card of the same item starts that colour on a different photo (Yana 12-21 05:51) */
  const rot = (item, c, main) => {
    const ph = item.photos && item.photos[c]; if (!ph || !main || main === c) return ph;
    const n = item.colours.length, k = ((item.colours.indexOf(main) - item.colours.indexOf(c)) % n + n) % n % ph.length;
    return [...ph.slice(k), ...ph.slice(0, k)];
  };
  const slides = (item, c, main) => {
    const ph = rot(item, c, main);
    if (!ph || ph.length < 2) return pic(item, c, main);
    return `<div class="cs">${ph.map((p, i) => `<img src="${p}" alt="${item.name} in ${K.COLOURS[c].name}, photo ${i + 1}" loading="lazy">`).join("")}</div>
      <span class="ca prev" role="button" aria-label="Previous photo" hidden><svg viewBox="0 0 12 24"><path d="M10 3 L3 12 L10 21"/></svg></span><span class="ca next" role="button" aria-label="Next photo"><svg viewBox="0 0 12 24"><path d="M2 3 L9 12 L2 21"/></svg></span>
      <span class="cdots">${ph.map((_, i) => `<i${i ? "" : ' class="on"'}></i>`).join("")}</span>`;
  };
  window.cardHTML = (item, c, slide) => {
    c = c || item.colours[0]; const L = K.LINES[item.line];
    return `<article class="card${slide ? " slide" : ""}" data-id="${item.id}" data-main="${c}"><a href="${href(item, c)}"><div class="pic">${slide ? slides(item, c) : pic(item, c)}</div>
      <div class="nm"><span>${item.name}</span><span class="pr">${K.money(item.price)}</span></div><div class="sub">${L.fabric}</div></a>
      <div class="sws">${item.colours.map((x) => `<button aria-label="${K.COLOURS[x].name}" data-c="${x}">${sw(x, x === c)}</button>`).join("")}</div></article>`;
  };
  /* one card per item AND colour (Yana 12-21): Gabriela Pants first (Anna in sunglasses), colours rotate item to item so the grid never looks all one colour */
  const ORDER = ["gabriela-pants", "gabriela-jacket", "gabriela-shorts"];
  window.colourCards = () => {
    const lines = Object.keys(K.LINES);
    const items = [...K.ITEMS].sort((a, b) => {
      const la = lines.indexOf(a.line), lb = lines.indexOf(b.line);
      if (la !== lb) return la - lb;
      const ia = ORDER.indexOf(a.id), ib = ORDER.indexOf(b.id);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || K.ITEMS.indexOf(a) - K.ITEMS.indexOf(b);
    });
    /* spread (Yana 12-21 05:51, Claude's pick): first every item once, then their 2nd colours, then 3rd, so the same piece never sits next to itself */
    /* each item's colour order is rotated so neighbours in the grid differ in colour and first colours stay balanced */
    const used = {}, rows = [];
    items.forEach((item, k) => {
      const n = item.colours.length, prev = rows[k - 1] || [];
      let best = null, bs = Infinity;
      for (let r = 0; r < n; r++) {
        const o = [...item.colours.slice(r), ...item.colours.slice(0, r)];
        const sc = k === 0 ? r : o.reduce((a, c, j) => a + (c === prev[j] ? 10 : 0), 0) + (used[o[0]] || 0);
        if (sc < bs) { bs = sc; best = o; }
      }
      used[best[0]] = (used[best[0]] || 0) + 1; rows.push(best);
    });
    const out = [], max = Math.max(...rows.map((r) => r.length));
    for (let j = 0; j < max; j++) items.forEach((item, k) => { if (rows[k][j]) out.push({ item, c: rows[k][j] }); });
    return out;
  };
  const wireSlide = (card) => {
    const cs = $(".cs", card); if (!cs) return;
    const prev = $(".ca.prev", card), next = $(".ca.next", card), dots = $$(".cdots i", card);
    const n = dots.length;
    const at = () => Math.round(cs.scrollLeft / cs.clientWidth);
    const upd = () => { const k = at(); dots.forEach((d, i) => d.classList.toggle("on", i === k)); prev.hidden = k === 0; next.hidden = k >= n - 1; };
    const go = (d) => (e) => { e.preventDefault(); e.stopPropagation(); cs.scrollTo({ left: (at() + d) * cs.clientWidth, behavior: "smooth" }); };
    prev.addEventListener("click", go(-1)); next.addEventListener("click", go(1));
    cs.addEventListener("scroll", () => requestAnimationFrame(upd), { passive: true });
  };
  window.wireCards = (root) => $$(".card", root).forEach((card) => {
    wireSlide(card);
    const item = K.ITEMS.find((i) => i.id === card.dataset.id);
    $$(".sws button", card).forEach((b) => b.addEventListener("click", () => {
      const c = b.dataset.c;
      const main = card.dataset.main;
      $(".pic", card).innerHTML = card.classList.contains("slide") ? slides(item, c, main) : `${pic(item, c, main)}`;
      wireSlide(card);
      $("a", card).href = href(item, c);
      $$(".sw", card).forEach((s) => s.classList.remove("on")); $(".sw", b).classList.add("on");
    }));
  });

  /* shop page: one toolbar, every filter a column; nothing ticked = all; counts live; 0 = disabled */
  const shop = $("#shop");
  if (shop) {
    const ICON = {
      "top-short": '<path d="M8 7 L11 7 Q15 11 19 7 L22 7 L23 18 Q15 21 7 18 Z"/>',
      "top-long": '<path d="M10 5 L13 5 Q15 7 17 5 L20 5 L26 10 L25 22 L22 22 L21 13 L21 26 L9 26 L9 13 L8 22 L5 22 L4 10 Z M15 7 L15 26"/>',
      "bottom-long": '<path d="M9 3 L21 3 L23 28 L17 28 L15 11 L13 28 L7 28 Z"/>',
      "bottom-medium": '<path d="M10 5 L20 5 L21 20 L16.5 20 L15 12 L13.5 20 L9 20 Z"/>',
      "bottom-shorts": '<path d="M8 8 L22 8 L24 19 L17 19 L15 13 L13 19 L6 19 Z"/>',
    };
    const svg = (k) => `<svg viewBox="0 0 30 30" fill="none" stroke="#4F2631" stroke-width="1.6" stroke-linejoin="round">${ICON[k]}</svg>`;
    const GROUPS = [
      { key: "line", title: "Collection", opts: Object.keys(K.LINES), test: (e, v) => e.item.line === v },
      { key: "piece", title: "Tops", opts: ["top-short", "top-long"], test: (e, v) => e.item.piece === v, shared: "piece" },
      { key: "piece", title: "Bottoms", opts: ["bottom-long", "bottom-medium", "bottom-shorts"], test: (e, v) => e.item.piece === v, shared: "piece" },
      { key: "colour", title: "Colour", opts: Object.keys(K.COLOURS), test: (e, v) => e.c === v },
    ];
    const params = new URLSearchParams(location.search);
    const sel = { line: new Set(), piece: new Set(), colour: new Set() };
    for (const k of Object.keys(sel)) (params.get(k) || "").split(",").filter(Boolean).forEach((v) => sel[k].add(v));
    const CARDS = colourCards();
    const matchWith = (S, e, skip) => Object.keys(S).every((k) => k === skip || !S[k].size ||
      [...S[k]].some((v) => (k === "line" ? e.item.line === v : k === "piece" ? e.item.piece === v : e.c === v)));
    const match = (e, skip) => matchWith(sel, e, skip);
    /* phone: 4 dropdown buttons; ticks change only a draft, the grid changes only on "Show" (Yana 12-21 04:20) */
    let openG = null, draft = null;
    const cloneSel = () => Object.fromEntries(Object.keys(sel).map((k) => [k, new Set(sel[k])]));
    const swatch = (g, v) => g.key === "line" ? `<span class="fsw tex-jersey" style="background-color:${v === "gabriela" ? "#64313E" : v === "mila" ? "#8a5a66" : "#64313E"};${v === "lina" ? "background-image:linear-gradient(90deg,transparent 40%,#F3D6D7 40% 48%,transparent 48% 54%,#F3D6D7 54% 62%,transparent 62%)" : ""}"></span>` : "";
    const mobileHTML = () => {
      const bar = GROUPS.map((g, i) => {
        const n = g.opts.filter((v) => sel[g.key].has(v)).length;
        return `<button class="mpill${openG === i ? " open" : ""}${n ? " has" : ""}" data-g="${i}">${g.title}${n ? ` (${n})` : ""}<span class="car">${openG === i ? "▴" : "▾"}</span></button>`;
      }).join("");
      let panel = "";
      if (openG !== null) {
        const g = GROUPS[openG];
        const rows = g.opts.map((v) => {
          const n = CARDS.filter((e) => matchWith(draft, e, g.key) && g.test(e, v)).length, on = draft[g.key].has(v);
          return `<button class="mopt${on ? " on" : ""}" data-mk="${g.key}" data-mv="${v}" ${!n && !on ? "disabled" : ""}><span class="tick"></span>${swatch(g, v)}${label(g, v)}</span>${g.key === "line" ? "</span>" : ""}<span class="mc">${n}</span></button>`;
        }).join("");
        const total = CARDS.filter((e) => matchWith(draft, e)).length;
        panel = `<div class="mpanel">${rows}<div class="mfoot"><button class="mclear" data-mclear="${g.key}">Clear</button><button class="mshow">Show ${total} ${total === 1 ? "result" : "results"}</button></div></div>`;
      }
      return `<div class="mbar">${bar}</div>${panel}`;
    };
    const renderMobile = () => { $(".mfilters", shop).innerHTML = mobileHTML(); };
    const label = (g, v) => g.key === "line"
      ? `<span><span class="fb">${K.LINES[v].fabric}</span><span class="ln">${K.LINES[v].name}`
      : g.key === "colour" ? `<span class="dot" style="background:${K.COLOURS[v].hex}"></span><span>${K.COLOURS[v].name}`
      : `${svg(v)}<span>${K.PIECES[v]}${v === "bottom-medium" ? ' <span class="c">to the knee</span>' : ""}`;
    const chipName = (k, v) => k === "line" ? K.LINES[v].name : k === "colour" ? K.COLOURS[v].name : (v.startsWith("top") ? K.PIECES[v] + " top" : K.PIECES[v] + (v === "bottom-shorts" ? "" : " bottom"));
    const render = () => {
      $(".filters", shop).innerHTML = '<div class="flab"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 5h14M3 10h14M3 15h14"/><circle cx="7" cy="5" r="1.8"/><circle cx="13" cy="10" r="1.8"/><circle cx="9" cy="15" r="1.8"/></svg>Filter by</div><div class="fcols">' + GROUPS.map((g) => `<div class="fcol"><h3>${g.title}</h3>${g.opts.map((v) => {
        const n = CARDS.filter((e) => match(e, g.key) && g.test(e, v)).length, on = sel[g.key].has(v);
        const sw = g.key === "line" ? `<span class="fsw tex-jersey" style="background-color:${v === "gabriela" ? "#64313E" : v === "mila" ? "#8a5a66" : "#64313E"};${v === "lina" ? "background-image:linear-gradient(90deg,transparent 40%,#F3D6D7 40% 48%,transparent 48% 54%,#F3D6D7 54% 62%,transparent 62%)" : ""}"></span>` : "";
        return `<button class="opt${on ? " on" : ""}" data-k="${g.key}" data-v="${v}" ${!n && !on ? "disabled" : ""}><span class="tick"></span>${sw}${label(g, v)} <span class="c">(${n})</span></span>${g.key === "line" ? "</span>" : ""}</button>`;
      }).join("")}</div>`).join("") + '</div><div class="mfilters"></div>';
      renderMobile();
      const chips = Object.keys(sel).flatMap((k) => [...sel[k]].map((v) => `<button class="chip" data-k="${k}" data-v="${v}">${chipName(k, v)} ✕</button>`));
      $(".chips", shop).innerHTML = chips.length ? chips.join("") + '<button class="clear">Clear all</button>' : '<span class="none">Showing everything. Tick a filter to narrow it down.</span>';
      const items = CARDS.filter((e) => match(e));
      $$(".count", shop).forEach((el) => { el.textContent = items.length + (items.length === 1 ? " result" : " results"); });
      $(".grid", shop).innerHTML = items.map((e) => cardHTML(e.item, e.c, true)).join("");
      wireCards(shop);
      const q = Object.keys(sel).filter((k) => sel[k].size).map((k) => k + "=" + [...sel[k]].join(",")).join("&");
      history.replaceState(null, "", location.pathname + (q ? "?" + q : ""));
    };
    shop.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b || b.disabled) return;
      if (b.closest(".mfilters")) e.stopPropagation();
      if (b.dataset.g !== undefined) { const i = +b.dataset.g; openG = openG === i ? null : i; draft = cloneSel(); renderMobile(); return; }
      if (b.dataset.mk) { const d = draft[b.dataset.mk]; d.has(b.dataset.mv) ? d.delete(b.dataset.mv) : d.add(b.dataset.mv); renderMobile(); return; }
      if (b.dataset.mclear) { GROUPS[openG].opts.forEach((v) => draft[b.dataset.mclear].delete(v)); renderMobile(); return; }
      if (b.classList.contains("mshow")) { Object.keys(sel).forEach((k) => { sel[k] = draft[k]; }); openG = null; render(); return; }
      if (b.classList.contains("clear")) { Object.values(sel).forEach((s) => s.clear()); render(); return; }
      if (b.dataset.k) { const s = sel[b.dataset.k]; s.has(b.dataset.v) ? s.delete(b.dataset.v) : s.add(b.dataset.v); render(); }
    });
    document.addEventListener("click", (e) => { if (openG !== null && !e.target.closest(".mfilters")) { openG = null; renderMobile(); } });
    render();
  }

  /* home: product cards rows */
  $$("[data-featured]").forEach((el) => { el.innerHTML = el.dataset.featured.split(",").map((x) => { const [id, c] = x.split(":"); const item = K.ITEMS.find((i) => i.id === id); return item ? cardHTML(item, c) : ""; }).join(""); wireCards(el); });
  $$("[data-cards]").forEach((el) => { el.innerHTML = K.ITEMS.filter((i) => i.line === el.dataset.cards).map((i) => cardHTML(i)).join(""); wireCards(el); });

  /* product page */
  const pp = $("#product");
  if (pp) {
    const p = new URLSearchParams(location.search);
    const item = K.ITEMS.find((i) => i.id === p.get("item")) || K.ITEMS[1];
    let c = item.colours.includes(p.get("colour")) ? p.get("colour") : item.colours[0];
    const L = K.LINES[item.line];
    document.title = item.name + " – KISSA";
    $(".tag.l", pp).textContent = L.fabric;
    $("h1", pp).textContent = item.name;
    $(".price", pp).textContent = K.money(item.price);
    $(".coll-l", pp).innerHTML = `<a href="../website/shop.html?line=${item.line}">${L.name} collection</a>`;
    $("[data-fabric]", pp).textContent = L.fabricText + (item.id === "mila-leggings" ? " The leggings use a slightly heavier jersey (about 220–240 g/m²) so they stay opaque." : "");
    $("[data-fit]", pp).textContent = item.summary;
    const ICONS = {
      fabric: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9h16M4 14h16M9 4v16M14 4v16" opacity=".45"/>',
      band: '<defs><linearGradient id="gF" x1="0" x2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".9"/><stop offset=".45" stop-color="currentColor" stop-opacity=".3"/><stop offset="1" stop-color="currentColor" stop-opacity=".95"/></linearGradient><clipPath id="cT"><ellipse cx="30" cy="8" rx="7" ry="3"/></clipPath></defs><path d="M2 9h13l-1 12.5h-4l-1.5-7-1.5 7H3z" opacity=".45"/><rect x="2" y="9" width="13" height="3" fill="currentColor" fill-opacity=".2"/><g opacity=".8"><path d="M4.2 9.2v2.8"/><path d="M6.4 9.2v2.8"/><path d="M8.6 9.2v2.8"/><path d="M10.8 9.2v2.8"/><path d="M13 9.2v2.8"/></g><path d="M16.6 10.5h3.2M18.6 9l1.5 1.5-1.5 1.5"/><rect x="21.5" y="2" width="17" height="17" rx="1.6"/><g clip-path="url(#cT)"><ellipse cx="30" cy="8" rx="7" ry="3" fill="currentColor" fill-opacity=".5" stroke="none"/><g stroke-width=".6" opacity=".6"><path d="M24.64 6.07v4"/><path d="M27.04 5.28v4"/><path d="M30.00 5.00v4"/><path d="M32.96 5.28v4"/><path d="M35.36 6.07v4"/></g><ellipse cx="30" cy="12" rx="7" ry="3" fill="#fff" stroke-width=".8"/></g><path d="M23 8A7 3 0 0 0 37 8V12A7 3 0 0 1 23 12Z" fill="url(#gF)" stroke-width=".8"/><ellipse cx="30" cy="8" rx="7" ry="3" stroke-width=".8"/><g stroke-width=".6" opacity=".85"><path d="M23.71 9.32v4"/><path d="M25.50 10.30v4"/><path d="M28.31 10.91v4"/><path d="M31.69 10.91v4"/><path d="M34.50 10.30v4"/><path d="M36.29 9.32v4"/></g>',
      bandbra: '<defs><linearGradient id="gB" x1="0" x2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".9"/><stop offset=".45" stop-color="currentColor" stop-opacity=".3"/><stop offset="1" stop-color="currentColor" stop-opacity=".95"/></linearGradient><clipPath id="cB"><ellipse cx="30" cy="8" rx="7" ry="3"/></clipPath></defs><path d="M2 12C2 8 4 5.5 6 5M6 5C7.6 6.6 8.5 9 8.5 12M8.5 12C8.5 9 9.4 6.6 11 5M11 5C13 5.5 15 8 15 12M6 5V2M11 5V2" opacity=".45"/><rect x="2" y="12" width="13" height="3" fill="currentColor" fill-opacity=".2"/><g opacity=".8"><path d="M4.2 12.2v2.8"/><path d="M6.4 12.2v2.8"/><path d="M8.6 12.2v2.8"/><path d="M10.8 12.2v2.8"/><path d="M13 12.2v2.8"/></g><path d="M16.6 13.5h3.2M18.6 12l1.5 1.5-1.5 1.5"/><rect x="21.5" y="2" width="17" height="17" rx="1.6"/><g clip-path="url(#cB)"><ellipse cx="30" cy="8" rx="7" ry="3" fill="currentColor" fill-opacity=".5" stroke="none"/><g stroke-width=".6" opacity=".6"><path d="M24.64 6.07v4"/><path d="M27.04 5.28v4"/><path d="M30.00 5.00v4"/><path d="M32.96 5.28v4"/><path d="M35.36 6.07v4"/></g><ellipse cx="30" cy="12" rx="7" ry="3" fill="#fff" stroke-width=".8"/></g><path d="M23 8A7 3 0 0 0 37 8V12A7 3 0 0 1 23 12Z" fill="url(#gB)" stroke-width=".8"/><ellipse cx="30" cy="8" rx="7" ry="3" stroke-width=".8"/><g stroke-width=".6" opacity=".85"><path d="M23.71 9.32v4"/><path d="M25.50 10.30v4"/><path d="M28.31 10.91v4"/><path d="M31.69 10.91v4"/><path d="M34.50 10.30v4"/><path d="M36.29 9.32v4"/></g>',
      fold: '<path d="M4 6h16v5H4z"/><path d="M4 11c0 2.5 1.2 4 3 4h10c1.8 0 3-1.5 3-4" opacity=".6"/>',
      zip: '<path d="M12 3v18"/><path d="M10 6h4M10 9h4M10 12h4"/><rect x="9.5" y="14" width="5" height="6" rx="1"/>',
      cord: '<path d="M10.9 9C8 5 3 5.2 3.3 9c.3 3.6 5 3.4 7.6 1"/><path d="M13.1 9C16 5 21 5.2 20.7 9c-.3 3.6-5 3.4-7.6 1"/><rect x="10.6" y="7.8" width="2.8" height="3" rx="1.1" fill="currentColor" fill-opacity=".3"/><path d="M11.2 10.8C10.2 14 9 16.8 8 19M12.8 10.8c1 3.2 2.2 6 3.2 8.2"/><path d="M8 19.2l-.7 1.8M16 19.2l.7 1.8" stroke-width="2.4"/>',
      wash: '<path d="M3 7l2 12h14l2-12"/><path d="M3 7c1.5 1.5 3 1.5 4.5 0s3-1.5 4.5 0 3 1.5 4.5 0 3-1.5 4.5 0"/><text x="12" y="16.8" font-size="6.5" font-family="inherit" text-anchor="middle" fill="currentColor" stroke="none">30</text>',
      nodry: '<rect x="4" y="4" width="16" height="16" rx="1.5"/><circle cx="12" cy="12" r="5"/><path d="M3 3l18 18M21 3L3 21"/>',
      iron: '<path d="M3 18h17.5c0-5.5-3.5-9-9-9H8M8 9V6.5h9"/><circle cx="12" cy="14.5" r=".9" fill="currentColor" stroke="none"/>',
      noiron: '<path d="M3 18h17.5c0-5.5-3.5-9-9-9H8M8 9V6.5h9"/><path d="M4 4l16 16M20 4L4 20"/>',
      pad: '<ellipse cx="8.5" cy="12" rx="4.5" ry="5"/><ellipse cx="15.5" cy="12" rx="4.5" ry="5"/>',
      grip: '<path d="M4 8c4-3 12-3 16 0"/><path d="M5 11c4-2.5 10-2.5 14 0" stroke-dasharray="1.5 2"/>',
    };
    $("[data-care]", pp).innerHTML = item.care.map(([ic, t]) =>
      `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[ic]}</svg><span>${t}</span></li>`).join("");
    $("[data-comp]", pp).innerHTML = item.comp.map(([ic, part, val]) =>
      `<li><svg viewBox="${ic.startsWith("band") ? "0 0 40 22" : "0 0 24 24"}" fill="none" stroke="currentColor" stroke-width="${ic.startsWith("band") ? 1 : 1.4}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[ic]}</svg><span><b>${part}</b>${val}</span></li>`).join("");
    const gal = () => {
      const photos = item.photos && item.photos[c];
      $(".gal", pp).innerHTML = photos ? photos.map((s, i) => `<button><img src="${s}" alt="${item.name} in ${K.COLOURS[c].name}, photo ${i + 1}"></button>`).join("")
        : `<button style="position:relative">${placeholder(item, c)}</button>`;
      $(".gdots", pp).innerHTML = (photos || [1]).map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("");
      { const gEl = $(".gal", pp); gEl.style.scrollBehavior = "auto"; gEl.scrollLeft = 0; gEl.style.scrollBehavior = ""; }
      if (photos) $$(".gal button", pp).forEach((b, i) => b.addEventListener("click", () => openLb(photos, i)));
      $(".colname", pp).textContent = K.COLOURS[c].name;
      const m = photos && item.model && K.MODELS[item.model[c]];
      $(".model-note", pp).textContent = m ? `The model is ${m.height} cm tall and wears size ${m.size}.` : "";
      $(".big-sws", pp).innerHTML = item.colours.map((x) => `<button data-c="${x}" aria-label="${K.COLOURS[x].name}">${sw(x, x === c)}</button>`).join("");
      $$(".big-sws button", pp).forEach((b) => b.addEventListener("click", () => { c = b.dataset.c; history.replaceState(null, "", `?item=${item.id}&colour=${c}`); gal(); }));
    };
    gal();
    $(".gal", pp).addEventListener("scroll", (e) => { const g = e.target, i = Math.round(g.scrollLeft / g.clientWidth); $$(".gdots i", pp).forEach((d, j) => d.classList.toggle("on", i === j)); }, { passive: true });
    const note = $(".cta-note", pp), noteDef = note.textContent;
    $$(".sizes button", pp).forEach((b) => b.addEventListener("click", () => { $$(".sizes button", pp).forEach((x) => x.classList.remove("on")); b.classList.add("on"); $(".sizes", pp).classList.remove("err"); note.classList.remove("err"); note.textContent = noteDef; }));
    $("[data-add]", pp).addEventListener("click", () => {
      const s = $(".sizes button.on", pp);
      if (!s) { $(".sizes", pp).classList.add("err"); note.classList.add("err"); note.textContent = "Please choose a size."; return; }
      window.kissaAdd(item.id, c, s.textContent); open("#bag");
    });
    const sheet = $(".sheet");
    $("[data-size-guide]", pp).addEventListener("click", () => { sheet.classList.add("on"); scrim.classList.add("on"); });
    $$("[data-sheet-close]").forEach((b) => b.addEventListener("click", () => { sheet.classList.remove("on"); scrim.classList.remove("on"); }));
    scrim.addEventListener("click", () => sheet.classList.remove("on"));
    const more = $("[data-cards-more]");
    if (more) { more.innerHTML = K.ITEMS.filter((i) => i.line === item.line && i.id !== item.id).map((i) => cardHTML(i)).join(""); wireCards(more); }
  }

  /* bag (kept in this browser until launch) */
  const BAG = "kissa-bag";
  const getBag = () => { try { return JSON.parse(store.get(BAG)) || []; } catch (e) { return []; } };
  const saveBag = (b) => { store.set(BAG, JSON.stringify(b)); renderBag(); };
  window.kissaAdd = (id, colour, size) => {
    const b = getBag(), f = b.find((x) => x.id === id && x.colour === colour && x.size === size);
    if (f) f.qty += 1; else b.push({ id, colour, size, qty: 1 });
    saveBag(b);
  };
  function renderBag() {
    const b = getBag().filter((x) => K.ITEMS.some((i) => i.id === x.id));
    const n = b.reduce((t, x) => t + x.qty, 0);
    const total = b.reduce((t, x) => t + (K.ITEMS.find((i) => i.id === x.id).price || 0) * x.qty, 0);
    $$("[data-subtotal]").forEach((e) => (e.textContent = K.money(total)));
    $$(".bagn").forEach((e) => (e.textContent = n));
    const co = $("#checkout");
    if (co) {
      $(".co-grid", co).style.display = b.length ? "" : "none";
      $(".co-empty", co).style.display = b.length ? "none" : "";
      $(".co-items", co).innerHTML = b.map((x) => {
        const it = K.ITEMS.find((i) => i.id === x.id), ph = it.photos && it.photos[x.colour];
        const thumb = ph ? `<img src="${ph[0]}" alt="">` : `<span class="tsw" style="background:${K.COLOURS[x.colour].hex}"></span>`;
        return `<div class="ci"><div class="th">${thumb}</div><div><b>${it.name}</b>
          <span class="cmeta">${sw(x.colour, false)} ${K.COLOURS[x.colour].name}</span>
          <span class="cmeta">Size ${x.size} · Qty ${x.qty}</span></div><span class="cp">${K.money(it.price * x.qty)}</span></div>`;
      }).join("");
    }
    const list = $(".bag-list"), empty = $(".bag-empty"), foot = $(".bag-foot");
    if (!list) return;
    empty.style.display = b.length ? "none" : "";
    foot.style.display = b.length ? "" : "none";
    list.innerHTML = b.map((x, k) => {
      const it = K.ITEMS.find((i) => i.id === x.id), ph = it.photos && it.photos[x.colour];
      const thumb = ph ? `<img src="${ph[0]}" alt="">` : `<span class="tsw" style="background:${K.COLOURS[x.colour].hex}"></span>`;
      return `<div class="bi" data-k="${k}"><a class="th" href="../website/product.html?item=${it.id}&colour=${x.colour}">${thumb}</a>
        <div class="bt"><b>${it.name}</b><span class="bp">${K.money(it.price * x.qty)}</span>
        <div class="bsw">${it.colours.map((cc) => `<button data-col="${cc}" aria-label="${K.COLOURS[cc].name}" title="${K.COLOURS[cc].name}">${sw(cc, cc === x.colour)}</button>`).join("")}</div>
        <div class="bctl"><label class="bsize">Size <select aria-label="Size">${["XS", "S", "M", "L"].map((z) => `<option${z === x.size ? " selected" : ""}>${z}</option>`).join("")}</select></label>
        <div class="qty"><button data-q="-1" aria-label="One less">−</button><span>${x.qty}</span><button data-q="1" aria-label="One more">+</button></div></div></div>
        <button class="rm" aria-label="Remove ${it.name}">Remove</button></div>`;
    }).join("");
    $$(".bi", list).forEach((row) => {
      const k = +row.dataset.k;
      $$("[data-q]", row).forEach((q) => q.addEventListener("click", () => { const all = getBag(); all[k].qty += +q.dataset.q; if (all[k].qty < 1) all.splice(k, 1); saveBag(all); }));
      $(".rm", row).addEventListener("click", () => { const all = getBag(); all.splice(k, 1); saveBag(all); });
      const change = (key, val) => {
        const all = getBag(), cur = all[k]; cur[key] = val;
        const twin = all.findIndex((y, j) => j !== k && y.id === cur.id && y.colour === cur.colour && y.size === cur.size);
        if (twin > -1) { all[twin].qty += cur.qty; all.splice(k, 1); }
        saveBag(all);
      };
      $$("[data-col]", row).forEach((cb) => cb.addEventListener("click", () => change("colour", cb.dataset.col)));
      $("select", row).addEventListener("change", (e) => change("size", e.target.value));
    });
  }
  renderBag();
  addEventListener("storage", (e) => { if (e.key === BAG) renderBag(); });
})();

/* hero video end -> show Shop now */
(function(){var h=document.querySelector('[data-hero-video]');if(!h)return;var v=h.querySelector('video');
function end(){h.classList.add('ended')}
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){end();return}
v.addEventListener('ended',function(){setTimeout(end,300)});v.addEventListener('error',end,true);
/* scrolled away and back up: show the photo instead of the video */
function photo(){v.pause();h.classList.add('photo','ended');if(matchMedia('(min-width:600px)').matches){var e=function(){v.currentTime=Math.max(0,v.duration-0.05)};v.readyState>0?e():v.addEventListener('loadedmetadata',e,{once:true})}}
var K='kissa-hero-seen',left=false;try{if(sessionStorage.getItem(K)){photo();return}}catch(e){}
function seen(){try{sessionStorage.setItem(K,'1')}catch(e){}}
window.addEventListener('pagehide',seen);
if('IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting){left=true;seen()}else if(left){photo()}})},{threshold:0}).observe(h)}})();

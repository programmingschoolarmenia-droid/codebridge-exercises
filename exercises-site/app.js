(function () {
  const app = document.getElementById("app");
  const LEVELS = [["easy", "Հեշտ"], ["medium", "Միջին"], ["extra", "Հավելյալ"]];
  const SIZES = { js: [10, 12, 15], design: [2, 3, 4] };
  const DEFAULT_SIZE = { js: 12, design: 3 };
  const DESIGN_WIDTH = 1000; // every design is laid out at this width, then scaled to fit its card
  const widthOf = (e) => (e.target && e.target.startsWith("targets/react") ? 640 : DESIGN_WIDTH);
  const THEME_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="moon" d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/><g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></g></svg>';
  let cleanup = null;
  let routeId = 0;
  let selecting = false;
  let picked = [];

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rich = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  const allLessons = (c) => c.groups.flatMap((g) => g.lessons);
  const isReady = (key, id) => CB.ready.includes(`${key}-${id}`);
  const findLesson = (key, id) => { const c = CB.courses[key]; return c && isReady(key, id) && allLessons(c).find((x) => String(x.id) === id); };
  const heightOf = (e) => e.scrollH || (CB.heights && CB.heights[e.target]) || e.h || 360;
  const flatOrder = (d) => LEVELS.flatMap(([k, name]) => (d[k] || []).map((e, i) => ({ e, k, name, i })));
  const sizeKind = (key, d) => (key === "js" || (d && d.board === "js") ? "js" : "design");
  const COURSE_COLORS = { html: "--c:var(--blue);--c-ink:var(--blue-ink)", css: "--c:var(--orange);--c-ink:var(--orange-ink)", js: "--c:var(--ink);--c-ink:var(--ink)", react: "--c:var(--cyan);--c-ink:var(--cyan-ink)" };
  const courseShort = (k) => CB.courses[k].short || CB.courses[k].name;

  /* ---------- Mascots ---------- */
  const MASCOTS = ["flag", "graduate", "shield", "vortex", "grapes", "khachkar", "idea", "allpowerful", "server", "apricot", "jump", "dash", "start", "laptop", "crawl", "ararat", "pomegranate", "bishop", "levelup", "king", "rocket"];
  const PHRASES = ["Դու կարող ես 💪", "Մի հանձնվիր!", "Կոդը քո սուպեր ուժն է ⚡", "Սխալը նույնպես դաս է 😉", "Ապրե՛ս!", "Եկ մի հատ էլ!", "Ես էլ սկզբում չէի կարողանում 🤖", "Ctrl+S-ը մի մոռացիր!", "Bridgy-ն քեզ հավատում է!", "Մի քիչ էլ ու կստացվի 🚀", "Սուրճ չեմ խմում, էլեկտրականություն եմ խմում ⚡", "Իմ սիրելի թիվը 0 և 1 է 🤓"];
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const mascot = (name, cls, say) => `<button type="button" class="mascot ${cls}" data-say="${esc(say || "")}" aria-label="Bridgy"><img src="assets/mascots/${name || pick(MASCOTS)}.png" alt="" draggable="false"></button>`;

  function crumbs(items) {
    return `<nav class="crumbs">${items.map((i) => i[1] ? `<a href="${i[1]}">${esc(i[0])}</a>` : `<span>${esc(i[0])}</span>`).join('<span aria-hidden="true">/</span>')}</nav>`;
  }

  function loadLesson(course, id) {
    const key = course + "-" + id;
    if (CB.store[key]) return Promise.resolve(CB.store[key]);
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = `data/${key}.js`;
      s.onload = () => resolve(CB.store[key]);
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function home() {
    const keys = Object.keys(CB.courses), peek = pick(keys);
    app.innerHTML = `<div class="hello">${mascot("start", "m-hello", "Բարև! Ես Bridgy-ն եմ 🤖 Ընտրիր դասընթացը")}<p>Ընտրիր դասընթացը և սկսիր 🚀</p></div>
    <div class="courses">${keys.map((k) => { const c = CB.courses[k];
      return `<div class="course-wrap">${k === peek ? mascot(pick(["laptop", "crawl", "king", "idea", "grapes"]), "m-peek") : ""}<a class="course" style="${COURSE_COLORS[k]}" href="#/${k}"><b>${c.short || c.name}</b><small>${allLessons(c).length} դաս</small></a></div>`; }).join("")}</div>
    ${mascot("rocket", "m-fly", "Վժժժ! 🚀")}`;
    document.title = "CodeBridge — Վարժություններ";
  }

  function course(key) {
    const c = CB.courses[key];
    if (!c) return home();
    app.innerHTML = crumbs([["Գլխավոր", "#/"], [c.name]]) + `<h1 class="with-mascot">${c.name}${mascot(pick(["flag", "graduate", "allpowerful", "apricot", "grapes", "khachkar", "ararat"]), "m-title")}</h1>` + c.groups.map((g) =>
      (g.title ? `<h2 class="group">${esc(g.title)}</h2>` : "") + `<ul class="lessons">${g.lessons.map((l, i) => {
        const inner = `<span class="n">${l.n || i + 1}</span><span>${esc(l.title)}</span>`;
        return `<li>${isReady(key, l.id) ? `<a href="#/${key}/${l.id}">${inner}</a>` : `<div class="off">${inner}</div>`}</li>`;
      }).join("")}</ul>`).join("");
    document.title = c.name + " — CodeBridge";
  }

  /* Split a level into even groups that never exceed the chosen size. */
  function splitGroups(count, size) {
    const n = Math.ceil(count / size), out = [];
    let from = 0;
    for (let g = 0; g < n; g++) {
      const len = Math.ceil((count - from) / (n - g));
      out.push([from, from + len - 1]);
      from += len;
    }
    return out;
  }
  const rangeLabel = (a, b) => (a === b ? String(a + 1) : `${a + 1}–${b + 1}`);

  async function lesson(key, id) {
    const c = CB.courses[key], l = findLesson(key, id);
    if (!l) return course(key);
    const ticket = routeId;
    const d = await loadLesson(key, id);
    if (ticket !== routeId) return;
    const kind = sizeKind(key, d);
    const size = store.get("groupSize-" + kind, DEFAULT_SIZE[kind]);
    const showLink = (ids) => `#/${key}/${id}/show/${ids.join(",")}`;

    app.innerHTML = crumbs([["Գլխավոր", "#/"], [c.name, `#/${key}`], [l.title]]) +
      `<h1>${esc(l.title)}</h1>
      <div class="showbar">
        <span class="showbar-label">Միանգամից</span>
        <div class="seg" role="group">${SIZES[kind].map((s) => `<button type="button" data-size="${s}" aria-pressed="${s === size}">${s}</button>`).join("")}</div>
        <button class="btn pick-toggle" type="button" aria-pressed="${selecting}">${selecting ? "Չեղարկել" : "Ընտրել"}</button>
      </div>` +
      LEVELS.map(([k, name]) => {
        const list = d[k] || [];
        if (!list.length) return "";
        const groups = splitGroups(list.length, size);
        const chips = groups.map(([a, b]) => `<a class="chip-btn" href="${showLink(list.slice(a, b + 1).map((e) => e.id))}">${rangeLabel(a, b)}</a>`).join("") +
          (groups.length > 1 ? `<a class="chip-btn all" href="${showLink(list.map((e) => e.id))}">Բոլորը</a>` : "");
        return `<section class="level ${k}">
          <div class="level-head"><h2><i></i>${name} <small>${list.length}</small></h2><div class="chips">${chips}</div></div>
          <ol class="tiles">${list.map((e, i) =>
            `<li><a href="#/${key}/${id}/${e.id}" data-id="${e.id}" class="${picked.includes(e.id) ? "sel" : ""}"><b>${i + 1}</b><span>${esc(e.t)}</span></a></li>`).join("")}</ol>
        </section>`;
      }).join("") +
      (selecting ? `<div class="pick-bar"><span>${picked.length}</span><a class="btn primary ${picked.length ? "" : "off"}" href="${picked.length ? showLink(flatOrder(d).map((o) => o.e.id).filter((x) => picked.includes(x))) : "#"}">Ցուցադրել</a></div>` : "");

    app.querySelectorAll("[data-size]").forEach((b) => b.addEventListener("click", () => {
      store.set("groupSize-" + kind, Number(b.dataset.size));
      lesson(key, id);
    }));
    app.querySelector(".pick-toggle").addEventListener("click", () => {
      selecting = !selecting; picked = [];
      lesson(key, id);
    });
    if (selecting) {
      app.querySelectorAll(".tiles a").forEach((a) => a.addEventListener("click", (ev) => {
        ev.preventDefault();
        const x = a.dataset.id;
        picked = picked.includes(x) ? picked.filter((p) => p !== x) : [...picked, x];
        const y = window.scrollY;
        lesson(key, id).then(() => window.scrollTo(0, y));
      }));
    }
    app.insertAdjacentHTML("beforeend", mascot(pick(["crawl", "laptop", "server", "pomegranate", "bishop", "vortex"]), "m-side"));
    document.title = l.title + " — CodeBridge";
  }

  function examples(list) {
    return `<div class="io">${list.map((ex) => `<div>${ioLine(ex)}</div>`).join("")}</div>`;
  }
  function ioLine(ex) {
    const left = ex.set ? Object.entries(ex.set).map(([k, v]) => `${k} = ${JSON.stringify(v)}`) : (ex.in || []);
    const inPart = left.map((v) => `<code>${esc(v)}</code>`).join(" ");
    const out = ex.out.length ? ex.out.map(esc).join(" · ") : "—";
    return `${inPart ? inPart + '<span aria-hidden="true">→</span>' : ""}<span class="out">${out}</span>`;
  }

  function timerBlock(minutes) {
    return `<div class="timer" data-min="${minutes}"><output>${String(minutes).padStart(2, "0")}:00</output><button class="btn primary" type="button" data-act="go">Սկսել</button><button class="btn" type="button" data-act="reset">Զրոյացնել</button></div>`;
  }

  function wireTimer() {
    const box = app.querySelector(".timer");
    if (!box) return;
    const out = box.querySelector("output");
    const total = Number(box.dataset.min) * 60;
    const go = box.querySelector('[data-act="go"]');
    let left = total, handle = null;
    const show = () => {
      out.textContent = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;
      out.classList.toggle("done", left === 0);
    };
    const pause = () => { clearInterval(handle); handle = null; go.textContent = "Սկսել"; };
    go.onclick = () => {
      if (handle) return pause();
      if (left === 0) left = total;
      go.textContent = "Կանգնեցնել";
      handle = setInterval(() => { left--; show(); if (left <= 0) { pause(); celebrate("Ժամանակը վերջացավ! ⏰"); } }, 1000);
    };
    box.querySelector('[data-act="reset"]').onclick = () => { pause(); left = total; show(); };
    cleanup = pause;
  }

  async function exercise(key, id, exId) {
    const c = CB.courses[key], l = findLesson(key, id);
    if (!l) return course(key);
    const ticket = routeId;
    const d = await loadLesson(key, id);
    if (ticket !== routeId) return;
    const order = flatOrder(d);
    const at = order.findIndex((o) => o.e.id === exId);
    if (at < 0) return lesson(key, id);
    const { e, k, name, i } = order[at];
    const prev = order[at - 1], next = order[at + 1];
    const link = (o) => o ? `#/${key}/${id}/${o.e.id}` : "#";

    app.innerHTML = crumbs([["Գլխավոր", "#/"], [c.name, `#/${key}`], [l.title, `#/${key}/${id}`], [`${name} ${i + 1}`]]) +
      `<article class="ex ${k}">
        <div class="ex-head"><span class="chip">${name} ${i + 1}</span>${e.kind ? `<span class="chip">${esc(e.kind)}</span>` : ""}</div>
        <h1>${esc(e.t)}</h1>
        <p class="task">${rich(e.x)}</p>
        ${e.minutes ? timerBlock(e.minutes) : ""}
        ${e.tags ? `<ul class="tags">${e.tags.map((t) => `<li><code>${esc(t)}</code></li>`).join("")}</ul>` : ""}
        ${e.code ? `<pre class="code">${esc(e.code)}</pre>` : ""}
        ${e.ex ? examples(e.ex) : ""}
        ${e.target && key === "react" ? `<p class="frame-cap">Այսպես պետք է աշխատի 👇 <small>(կարող ես սեղմել)</small></p>` : ""}
        ${e.target ? `<iframe class="frame" title="${esc(e.t)}" src="${esc(e.target)}" style="height:${heightOf(e)}px"></iframe>
          <div class="frame-tools">${e.responsive ? `<div class="seg" role="group"><button type="button" data-frame="" aria-pressed="true">Համակարգիչ</button><button type="button" data-frame="390" aria-pressed="false">Հեռախոս</button></div>` : ""}<a class="btn" href="${esc(e.target)}" target="_blank" rel="noopener">Բացել առանձին</a>${(e.assets || []).map((a) =>
            `<a class="btn" href="assets/${esc(a)}" download="${esc(a)}">Ներբեռնել ${esc(a)}</a>`).join("")}</div>` : ""}
        <nav class="pager">
          <a class="btn" data-dir="prev" href="${link(prev)}" ${prev ? "" : 'aria-disabled="true" tabindex="-1"'}>← Նախորդ</a>
          <span class="pager-mid"><small>${at + 1} / ${order.length}</small><a class="btn add-more" href="#/mix/${key}.${id}.${e.id}?add">＋ Ավելացնել ևս մեկը</a></span>
          <a class="btn primary" data-dir="next" href="${link(next)}" ${next ? "" : 'aria-disabled="true" tabindex="-1"'}>Հաջորդ →</a>
        </nav>
      </article>`;
    const KIND_MASCOT = { "Գուշակիր արդյունքը": "idea", "Գտիր սխալը": "shield", "Մինի խաղ": "jump", "Արագության մրցույթ": "rocket", "Ազատ թեմա": "allpowerful", "Լրացրու բացերը": "bishop", "Հարց": "idea" };
    const last = !next;
    app.querySelector(".ex").insertAdjacentHTML("beforeend", last
      ? mascot("levelup", "m-cheer", "Դասը վերջացավ! Ապրե՛ս 🏆")
      : mascot(KIND_MASCOT[e.kind] || pick(["jump", "dash", "laptop", "crawl", "king", "pomegranate"]), "m-pager"));
    wireTimer();
    app.querySelectorAll("[data-frame]").forEach((b) => b.addEventListener("click", () => {
      const f = app.querySelector("iframe.frame");
      f.style.width = b.dataset.frame ? b.dataset.frame + "px" : "";
      app.querySelectorAll("[data-frame]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    }));
    document.title = e.t + " — CodeBridge";
  }

  /* ---------- Board: many exercises on one screen ---------- */

  function boardTitle(items) {
    const sameLevel = items.every((o) => o.k === items[0].k);
    const contiguous = sameLevel && items.every((o, n) => o.i === items[0].i + n);
    return contiguous ? `${items[0].name} ${rangeLabel(items[0].i, items[items.length - 1].i)}` : String(items.length);
  }

  /* Neighbouring block of the same length, staying inside one level. */
  function neighbour(order, items, dir) {
    const firstAt = order.indexOf(items[0]), lastAt = order.indexOf(items[items.length - 1]);
    const start = dir > 0 ? lastAt + 1 : firstAt - 1;
    if (!order[start]) return null;
    const level = order[start].k, out = [];
    for (let p = start; order[p] && order[p].k === level && out.length < items.length; p += dir) out.push(order[p]);
    return dir > 0 ? out : out.reverse();
  }

  function jsItem(o, showEx) {
    const e = o.e;
    return `<li class="item ${o.k}">
      <a class="num" href="${o.link}" title="${esc(e.t)}">${o.i + 1}</a>
      <div class="item-body">
        <strong>${esc(e.t)}</strong> <span>${rich(e.x)}</span>
        ${e.code ? `<pre class="mini-code">${esc(e.code)}</pre>` : ""}
        ${e.ex && showEx ? `<div class="mini-io">${e.ex.map((x) => `<span>${ioLine(x)}</span>`).join("")}</div>` : ""}
      </div>
    </li>`;
  }

  function designCard(o) {
    const e = o.e;
    return `<article class="design ${o.k}">
      <header class="design-head">
        <a class="num" href="${o.link}" title="${esc(e.t)}">${o.label || o.i + 1}</a>
        <div><strong>${esc(e.t)}</strong> <span class="design-task">${rich(e.x)}</span>
        ${e.tags ? `<div class="design-tags">${e.tags.map((t) => `<code>${esc(t)}</code>`).join("")}</div>` : ""}
        ${e.target && e.code ? `<pre class="mini-code">${esc(e.code)}</pre>` : ""}
        ${!e.target && e.ex ? `<div class="mini-io">${e.ex.map((x) => `<span>${ioLine(x)}</span>`).join("")}</div>` : ""}</div>
        ${o.remove ? `<button type="button" class="card-x" data-remove="${esc(o.ref)}" aria-label="Հանել">✕</button>` : ""}
      </header>
      ${e.target
        ? `<div class="design-view" data-h="${heightOf(e)}" data-w="${widthOf(e)}"><iframe title="${esc(e.t)}" src="${esc(e.target)}" ${e.scrollH ? "" : 'scrolling="no"'} style="width:${widthOf(e)}px;height:${heightOf(e)}px"></iframe></div>`
        : e.code ? `<div class="design-view" data-w="${DESIGN_WIDTH}"><pre class="code design-code" style="width:${DESIGN_WIDTH}px">${esc(e.code)}</pre></div>` : ""}
    </article>`;
  }

  /* JS board: try 1, 2 and 3 columns and keep whichever allows the biggest text with nothing cut off. */
  function fitList(list, room, bump) {
    const MAX = 34, MIN = 14;
    const narrow = window.innerWidth < 760;
    const columns = narrow ? [1] : window.innerWidth >= 1700 ? [1, 2, 3] : [1, 2];
    let best = null;
    for (const cols of columns) {
      list.style.columnCount = cols;
      let lo = MIN, hi = MAX, found = 0;
      while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        list.style.fontSize = mid + "px";
        if (list.scrollHeight <= room) { found = mid; lo = mid + 1; } else hi = mid - 1;
      }
      // Fewer columns read better, so another column must make the text clearly bigger.
      if (!best || found > best.fs + 1) best = { fs: found, cols };
    }
    // Too many tasks to fit even at the smallest size: use the most columns and let the page scroll.
    if (!best.fs) best = { fs: MIN, cols: columns[columns.length - 1] };
    list.style.columnCount = best.cols;
    list.style.fontSize = Math.max(MIN, Math.min(40, best.fs + bump)) + "px";
  }

  const naturalH = (card) => {
    const view = card.querySelector(".design-view");
    if (!view) return 0;
    return view.firstElementChild.tagName === "PRE" ? view.firstElementChild.offsetHeight : Number(view.dataset.h);
  };

  /* Design board: test every column count and keep the largest scale that shows every design whole. */
  function fitDesigns(grid, room) {
    const cards = [...grid.children], n = cards.length, gap = document.body.classList.contains("is-full") ? 4 : 12;
    const W = grid.clientWidth;
    const wOf = (card) => { const v = card.querySelector(".design-view"); return v ? Number(v.dataset.w) || DESIGN_WIDTH : 0; };
    const maxW = Math.max(1, ...cards.map(wOf));
    const growCap = document.body.classList.contains("is-full") ? 1.6 : 1;
    let best = null;
    for (let c = 1; c <= n; c++) {
      const cellW = (W - gap * (c - 1)) / c;
      const rows = [];
      grid.style.gridTemplateColumns = `repeat(${c}, minmax(0, 1fr))`;
      cards.forEach((card, i) => {
        const row = Math.floor(i / c);
        const natural = naturalH(card);
        const head = card.querySelector(".design-head").offsetHeight + 30;
        rows[row] = rows[row] || { head: 0, h: 0 };
        rows[row].head = Math.max(rows[row].head, head);
        rows[row].h = Math.max(rows[row].h, natural);
      });
      const heads = rows.reduce((s, r) => s + r.head, 0), tall = rows.reduce((s, r) => s + r.h, 0);
      const free = room - heads - gap * (rows.length - 1);
      const scale = Math.min(growCap, (cellW - 18) / maxW, free > 0 ? free / Math.max(tall, 1) : 0);
      if (!best || scale > best.scale + 0.001) best = { c, scale };
    }
    const phone = window.innerWidth < 760;
    const cols = phone ? 1 : best.c;
    const widest = Math.min(growCap, ((W - gap * (cols - 1)) / cols - 18) / maxW);
    // On a phone, or if a design would become unreadably small, keep it readable and let the page scroll.
    const finalScale = phone ? widest : Math.max(best.scale, Math.min(widest, 0.3));
    grid.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
    cards.forEach((card) => {
      const view = card.querySelector(".design-view");
      if (!view) return;
      const inner = view.firstElementChild, natural = naturalH(card);
      view.style.width = wOf(card) * finalScale + "px";
      view.style.height = natural * finalScale + "px";
      inner.style.transform = `scale(${finalScale})`;
    });
  }

  async function board(key, id, idList) {
    const c = CB.courses[key], l = findLesson(key, id);
    if (!l) return course(key);
    const ticket = routeId;
    const d = await loadLesson(key, id);
    if (ticket !== routeId) return;
    const order = flatOrder(d).map((o) => ({ ...o, link: `#/${key}/${id}/${o.e.id}` }));
    const wanted = idList.split(",");
    const items = order.filter((o) => wanted.includes(o.e.id));
    if (!items.length) return lesson(key, id);
    const prev = neighbour(order, items, -1), next = neighbour(order, items, 1);
    const groupLink = (g) => g ? `#/${key}/${id}/show/${g.map((o) => o.e.id).join(",")}` : "#";
    const off = (g) => g ? "" : 'aria-disabled="true" tabindex="-1"';
    const refs = items.map((o) => `${key}.${id}.${o.e.id}`).join(",");
    renderBoard({
      isJs: sizeKind(key, d) === "js", items,
      close: `#/${key}/${id}`, closeTitle: l.title, title: l.title, sub: boardTitle(items),
      nav: `<a class="btn" href="#/mix/${refs}?add" title="Ավելացնել ուրիշ դասից">＋</a>
          <a class="btn" data-dir="prev" href="${groupLink(prev)}" ${off(prev)}>←</a>
          <a class="btn primary" data-dir="next" href="${groupLink(next)}" ${off(next)}>Հաջորդ խումբ →</a>`
    });
  }

  /* ---------- Mix board: exercises from different courses and lessons ---------- */
  const parseRef = (r) => { const [k, l, e] = r.split("."); return { k, l, e }; };
  async function mix(list, wantAdd) {
    const ticket = routeId;
    const refs = list ? list.split(",").filter(Boolean) : [];
    const items = [];
    for (const ref of refs) {
      const { k, l, e } = parseRef(ref);
      if (!findLesson(k, l)) continue;
      const d = await loadLesson(k, l).catch(() => null);
      if (!d) continue;
      const o = flatOrder(d).find((x) => x.e.id === e);
      if (o) items.push({ ...o, ref, remove: refs.length > 1, link: `#/${k}/${l}/${e}`, course: k, label: `${courseShort(k)} ${CB.courses[k].groups.flatMap((g) => g.lessons).find((x) => String(x.id) === l).n || l}·${o.i + 1}` });
    }
    if (ticket !== routeId) return;
    if (!items.length) return home();
    const isJs = items.every((o) => o.course === "js" || !o.e.target && !o.e.code);
    renderBoard({
      isJs: false, mixed: true, items, wide: isJs,
      close: items[items.length - 1].link, closeTitle: "Փակել", title: "Խառը ցուցադրում", sub: String(items.length),
      nav: `<button class="btn primary" type="button" data-act="add">＋ Ավելացնել ևս մեկը</button>`
    });
    app.querySelectorAll("[data-remove]").forEach((b) => b.addEventListener("click", () => {
      location.hash = "#/mix/" + refs.filter((r) => r !== b.dataset.remove).join(",");
    }));
    const add = () => openPicker((ref) => { if (!refs.includes(ref)) location.hash = "#/mix/" + [...refs, ref].join(","); });
    app.querySelector('[data-act="add"]').addEventListener("click", add);
    if (wantAdd) { history.replaceState(null, "", "#/mix/" + refs.join(",")); add(); }
  }

  /* Picker: course → lesson → exercise */
  function openPicker(onPick) {
    const dlg = document.createElement("dialog");
    dlg.className = "picker";
    document.body.appendChild(dlg);
    let state = { k: store.get("pickCourse", "js"), l: null };
    const draw = async () => {
      const c = CB.courses[state.k];
      const lessons = allLessons(c).filter((x) => isReady(state.k, x.id));
      let list = "";
      if (state.l) {
        const d = await loadLesson(state.k, state.l);
        list = LEVELS.map(([lv, name]) => (d[lv] || []).length ? `<h4 class="${lv}"><i></i>${name}</h4><ol class="pick-ex ${lv}">${d[lv].map((e, i) =>
          `<li><button type="button" data-ex="${state.k}.${state.l}.${e.id}"><b>${i + 1}</b>${esc(e.t)}</button></li>`).join("")}</ol>` : "").join("");
      }
      dlg.innerHTML = `<div class="pick-head"><strong>Ընտրիր վարժությունը</strong><button class="btn" type="button" data-close aria-label="Փակել">✕</button></div>
        <div class="pick-courses">${Object.keys(CB.courses).map((k) => `<button type="button" data-k="${k}" style="${COURSE_COLORS[k]}" aria-pressed="${k === state.k}">${courseShort(k)}</button>`).join("")}</div>
        <div class="pick-body"><ul class="pick-lessons">${lessons.map((x) => `<li><button type="button" data-l="${x.id}" aria-pressed="${String(x.id) === String(state.l)}"><span>${x.n || x.id}</span>${esc(x.title)}</button></li>`).join("")}</ul>
        <div class="pick-list">${list || `<p class="pick-hint">${mascot("idea", "m-pick", "Ձախից ընտրիր դասը 👈")}Ձախից ընտրիր դասը</p>`}</div></div>`;
      dlg.querySelector("[data-close]").onclick = () => dlg.close();
      dlg.querySelectorAll("[data-k]").forEach((b) => b.onclick = () => { state = { k: b.dataset.k, l: null }; store.set("pickCourse", state.k); draw(); });
      dlg.querySelectorAll("[data-l]").forEach((b) => b.onclick = () => { state.l = b.dataset.l; draw(); });
      dlg.querySelectorAll("[data-ex]").forEach((b) => b.onclick = () => { dlg.close(); onPick(b.dataset.ex); });
    };
    dlg.addEventListener("close", () => dlg.remove());
    dlg.addEventListener("click", (ev) => { if (ev.target === dlg) dlg.close(); });
    draw();
    dlg.showModal();
  }

  function renderBoard(o) {
    const { isJs, items } = o;
    let showEx = store.get("boardExamples", true);
    let bump = store.get(isJs ? "boardBump" : "designBump", 0);
    document.body.classList.add("board-mode");
    app.innerHTML = `<div class="board">
      <div class="board-bar">
        <a class="btn board-close" href="${o.close}" title="${esc(o.closeTitle)}" aria-label="Փակել">✕</a>
        <div class="board-title"><strong>${esc(o.title)}</strong><span>${esc(o.sub)}</span></div>
        <div class="board-tools">
          ${isJs ? `<button class="btn" type="button" data-act="examples" aria-pressed="${showEx}">Օրինակներ</button>` : ""}
          <button class="btn" type="button" data-act="smaller" aria-label="Փոքրացնել">A−</button>
          <button class="btn" type="button" data-act="bigger" aria-label="Մեծացնել">A+</button>
          ${document.documentElement.requestFullscreen ? `<button class="btn" type="button" data-act="full">Լիէկրան</button>` : ""}
          <button class="theme" type="button" data-theme-toggle aria-label="Մուգ ռեժիմ" title="Մուգ ռեժիմ">${THEME_ICON}</button>
          ${o.nav}
        </div>
      </div>
      ${isJs
        ? `<ol class="board-list">${items.map((x) => jsItem(x, showEx)).join("")}</ol>`
        : `<div class="design-grid${o.wide ? " text-only" : ""}">${items.map(designCard).join("")}</div>`}
    </div>`;

    const body = app.querySelector(isJs ? ".board-list" : ".design-grid");
    const fit = () => {
      const room = window.innerHeight - body.getBoundingClientRect().top - window.scrollY - (document.body.classList.contains("is-full") ? 4 : 12);
      if (isJs) fitList(body, room, bump);
      else { body.style.setProperty("--head-fs", Math.max(12, (o.wide ? 26 : 16) + bump) + "px"); fitDesigns(body, room); }
    };
    fit();
    let queued = null;
    const refit = () => { cancelAnimationFrame(queued); queued = requestAnimationFrame(fit); };
    addEventListener("resize", refit);
    document.addEventListener("fullscreenchange", refit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);

    const act = (name, fn) => { const b = app.querySelector(`[data-act="${name}"]`); if (b) b.addEventListener("click", fn); };
    const save = () => store.set(isJs ? "boardBump" : "designBump", bump);
    act("bigger", () => { bump += 2; save(); fit(); });
    act("smaller", () => { bump -= 2; save(); fit(); });
    act("examples", (ev) => {
      showEx = !showEx;
      store.set("boardExamples", showEx);
      ev.currentTarget.setAttribute("aria-pressed", showEx);
      body.innerHTML = items.map((x) => jsItem(x, showEx)).join("");
      fit();
    });
    act("full", () => {
      if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen();
    });

    cleanup = () => {
      removeEventListener("resize", refit);
      document.removeEventListener("fullscreenchange", refit);
    };
    document.title = o.title + " — " + o.sub;
  }

  /* Full screen: hide everything that is not an exercise. */
  document.addEventListener("fullscreenchange", () => document.body.classList.toggle("is-full", !!document.fullscreenElement));

  function celebrate(msg) {
    const el = document.createElement("div");
    el.className = "celebrate";
    el.innerHTML = `<img src="assets/mascots/levelup.png" alt=""><span>${esc(msg)}</span>`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  /* Click a mascot: it jumps and says something. */
  document.addEventListener("click", (ev) => {
    const m = ev.target.closest(".mascot");
    if (!m) return;
    m.classList.remove("boing"); void m.offsetWidth; m.classList.add("boing");
    const old = m.querySelector(".bubble"); if (old) old.remove();
    const b = document.createElement("span");
    b.className = "bubble";
    b.textContent = m.dataset.say || pick(PHRASES);
    m.appendChild(b);
    setTimeout(() => b.remove(), 2600);
  });

  function route() {
    routeId++;
    if (cleanup) { cleanup(); cleanup = null; }
    document.body.classList.remove("board-mode");
    const [path, query] = location.hash.replace(/^#\/?/, "").split("?");
    const [key, id, exId, list] = path.split("/").filter(Boolean);
    if (key === "mix") { window.scrollTo(0, 0); return mix(id, query === "add"); }
    if (!(exId === undefined)) { selecting = false; picked = []; }
    window.scrollTo(0, 0);
    if (!key) return home();
    if (!id) return course(key);
    if (!exId) return lesson(key, id);
    if (exId === "show" && list) return board(key, id, list);
    return exercise(key, id, exId);
  }

  document.addEventListener("keydown", (ev) => {
    if (ev.altKey || ev.metaKey || ev.ctrlKey) return;
    const dir = ev.key === "ArrowLeft" ? "prev" : ev.key === "ArrowRight" ? "next" : null;
    if (!dir) return;
    const a = app.querySelector(`a[data-dir="${dir}"]:not([aria-disabled])`);
    if (a) location.hash = a.getAttribute("href");
  });

  document.addEventListener("click", (ev) => {
    if (!ev.target.closest("[data-theme-toggle]")) return;
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  addEventListener("hashchange", route);
  route();
})();

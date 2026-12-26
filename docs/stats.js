// Страница статистики: числа, столбцы по времени и по версиям, таблица.
{
  const box = document.getElementById("stats");
  const t = JSON.parse(document.getElementById("stats-text").textContent);
  const lang = box.dataset.lang;
  const SYS = ["windows", "macos", "ubuntu", "android"];
  const COLOR = { windows: "var(--win)", macos: "var(--mac)", ubuntu: "var(--ubu)", android: "var(--and)" };
  const num = (n) => n.toLocaleString(lang);
  const el = (tag, props = {}, ...kids) => {
    const e = document.createElement(tag);
    const { style, data, ...rest } = props;
    Object.assign(e, rest);
    if (style) Object.assign(e.style, style);
    e.append(...kids);
    return e;
  };
  const svg = (tag, attrs, ...kids) => {
    const e = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    e.append(...kids);
    return e;
  };
  const day = (s) => Date.parse(`${s}T00:00:00Z`);
  const iso = (n) => new Date(n).toISOString().slice(0, 10);
  const fmt = (o) => new Intl.DateTimeFormat(lang === "en" ? "en-GB" : lang, { timeZone: "UTC", ...o });
  const sum = (row) => SYS.reduce((n, s) => n + (row[s] ?? 0), 0);
  const kyiv = (time) => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Kyiv" }).format(time);

  const state = { period: 90, step: "day", system: "" };

  function seg(label, key, options) {
    const group = el("div", { className: "seg" });
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", label);
    for (const [value, text] of options) {
      const b = el("button", { type: "button", textContent: text });
      b.setAttribute("aria-pressed", String(state[key] === value));
      b.addEventListener("click", () => {
        state[key] = value;
        for (const x of group.children) x.setAttribute("aria-pressed", String(x === b));
        draw();
      });
      group.append(b);
    }
    return el("div", { className: "field" }, el("span", { textContent: label }), group);
  }

  let data;
  let view;
  let slots = [];

  /** Начало шага, в который попадает день: неделя начинается с понедельника. */
  function start(n) {
    const d = new Date(n);
    if (state.step === "week") return n - ((d.getUTCDay() + 6) % 7) * 864e5;
    if (state.step === "month") return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1);
    return n;
  }
  const next = (n) => {
    const d = new Date(n);
    return state.step === "month" ? Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1) : n + (state.step === "week" ? 7 : 1) * 864e5;
  };
  const name = (n) => (state.step === "month" ? fmt({ month: "long", year: "numeric" }).format(n) : state.step === "week" ? `${fmt({ day: "numeric", month: "short" }).format(n)} – ${fmt({ day: "numeric", month: "short", year: "numeric" }).format(n + 6 * 864e5)}` : fmt({ day: "numeric", month: "long", year: "numeric" }).format(n));

  function collect() {
    const last = day(data.demo ? data.updated.slice(0, 10) : kyiv(Date.now()));
    const first = state.period ? Math.max(day(data.since), last - (state.period - 1) * 864e5) : day(data.since);
    const by = new Map();
    const versions = {};
    const daily = {};
    for (let n = start(first); n <= last; n = next(n)) by.set(n, {});
    for (const [d, list] of Object.entries(data.days)) {
      const n = day(d);
      if (n < first || n > last) continue;
      const row = by.get(start(n));
      for (const [v, systems] of Object.entries(list))
        for (const s of SYS) {
          const c = systems[s];
          if (!c || (state.system && s !== state.system)) continue;
          row[s] = (row[s] ?? 0) + c;
          (versions[v] ??= {})[s] = (versions[v][s] ?? 0) + c;
          daily[d] = (daily[d] ?? 0) + c;
        }
    }
    slots = [...by].map(([n, row]) => ({ n, row, total: sum(row) }));
    return { versions, daily, total: slots.reduce((n, x) => n + x.total, 0), today: iso(last) };
  }

  const nice = (max) => {
    const p = 10 ** Math.floor(Math.log10(max / 4 || 1));
    return Math.max(1, [1, 2, 5, 10].map((k) => k * p).find((x) => x * 4 >= max));
  };

  function tipAt(host, x, title, row, total) {
    let tip = host.querySelector(".tip");
    if (!tip) host.append((tip = el("div", { className: "tip" })));
    tip.replaceChildren(el("div", {}, el("b", { textContent: num(total) }), el("span", { textContent: title })), ...(state.system ? [] : SYS.filter((s) => row[s]).map((s) => el("div", {}, el("span", {}, el("i", { style: { background: COLOR[s] } }), t.systems[s]), el("b", { textContent: num(row[s]) })))));
    const w = tip.offsetWidth;
    tip.style.left = `${Math.max(0, Math.min(host.clientWidth - w, x - w / 2))}px`;
    tip.style.bottom = `${host.clientHeight - 6}px`;
  }

  function columns(host) {
    const W = host.clientWidth;
    if (!W) return;
    const H = Math.min(340, Math.max(220, W * 0.4));
    const [L, B, T] = [44, 28, 8];
    const tick = nice(Math.max(1, ...slots.map((s) => s.total)));
    const top = tick * Math.max(1, Math.ceil(Math.max(...slots.map((s) => s.total)) / tick));
    const y = (v) => T + (H - T - B) * (1 - v / top);
    const band = (W - L) / slots.length;
    const w = Math.min(24, Math.max(1, band - Math.min(2, band * 0.3)));
    const g = svg("svg", { height: H, viewBox: `0 0 ${W} ${H}`, role: "group", "aria-label": t.byTime });
    for (let v = 0; v <= top; v += tick) g.append(svg("line", { x1: L, x2: W, y1: y(v), y2: y(v), stroke: "var(--line)", "stroke-width": 1 }), svg("text", { x: L - 8, y: y(v) + 4, "text-anchor": "end" }, num(v)));
    const label = fmt(state.step === "month" ? { month: "short", year: W > 700 ? "numeric" : undefined } : { day: "numeric", month: "short" });
    const every = Math.max(1, Math.ceil(slots.length / Math.max(2, Math.floor((W - L) / 90))));
    slots.forEach((s, i) => {
      const mid = L + band * (i + 0.5);
      const bar = svg("g", { tabindex: 0, role: "img", "aria-label": `${name(s.n)}: ${num(s.total)}` }, svg("rect", { class: "hit", x: L + band * i, y: T, width: band, height: H - T - B }));
      const parts = SYS.filter((x) => s.row[x]);
      let at = 0;
      parts.forEach((x, k) => {
        const [y0, y1] = [y(at), y((at += s.row[x]))];
        const lastOne = k === parts.length - 1;
        // Просвет в два пикселя отделяет соседние части, скругляется только верх.
        const bottom = k ? y0 - Math.min(2, (y0 - y1) / 2) : y0;
        const r = lastOne ? Math.min(4, w / 2, bottom - y1) : 0;
        const x0 = mid - w / 2;
        bar.append(svg("path", { fill: COLOR[x], d: `M${x0},${bottom}V${y1 + r}q0,${-r} ${r},${-r}H${x0 + w - r}q${r},0 ${r},${r}V${bottom}Z` }));
      });
      for (const ev of ["pointerenter", "focus"]) bar.addEventListener(ev, () => tipAt(host, mid, name(s.n), s.row, s.total));
      for (const ev of ["pointerleave", "blur"]) bar.addEventListener(ev, () => host.querySelector(".tip")?.remove());
      g.append(bar);
      if (i % every === 0 && mid < W - 20) g.append(svg("text", { x: mid, y: H - 8, "text-anchor": i ? "middle" : "start", ...(i ? {} : { dx: -Math.min(band / 2, 20) }) }, label.format(s.n)));
    });
    host.replaceChildren(g);
  }

  function versionsList(all) {
    const list = Object.entries(all).map(([v, row]) => ({ v, row, total: sum(row) })).sort((a, b) => b.v.localeCompare(a.v, "en", { numeric: true }));
    const max = Math.max(...list.map((x) => x.total));
    const row = ({ v, row: r, total }) => el("li", { title: SYS.filter((s) => r[s]).map((s) => `${t.systems[s]}: ${num(r[s])}`).join(", ") }, el("a", { textContent: v, href: `../releases/${/index\.html$/.test(location.pathname) ? "index.html" : ""}#v${v}` }), el("span", { className: "track" }, ...SYS.filter((s) => r[s]).map((s) => el("i", { style: { background: COLOR[s], width: `${(r[s] / max) * 100}%` } }))), el("span", { textContent: num(total) }));
    const out = [el("ul", { className: "rows" }, ...list.slice(0, 12).map(row))];
    if (list.length > 12) out.push(el("details", {}, el("summary", { textContent: `${t.versions}: ${list.length - 12}` }), el("ul", { className: "rows" }, ...list.slice(12).map(row))));
    return out;
  }

  function table() {
    const shown = state.system ? [state.system] : SYS;
    const cell = (tag, text, n) => el(tag, { textContent: text, className: n ? "n" : "" });
    return el("details", {}, el("summary", { textContent: t.table }), el("div", { className: "scroll" }, el("table", {}, el("thead", {}, el("tr", {}, cell("th", t.date), ...shown.map((s) => cell("th", t.systems[s], 1)), ...(state.system ? [] : [cell("th", t.total, 1)]))), el("tbody", {}, ...slots.filter((s) => s.total).reverse().map((s) => el("tr", {}, cell("td", name(s.n)), ...shown.map((x) => cell("td", num(s.row[x] ?? 0), 1)), ...(state.system ? [] : [cell("td", num(s.total), 1)])))))));
  }

  const sizes = new ResizeObserver(() => {
    const host = view?.querySelector(".chart");
    if (host && host.dataset.w !== String(host.clientWidth)) {
      host.dataset.w = host.clientWidth;
      columns(host);
    }
  });

  function draw() {
    const { versions, daily, total, today } = collect();
    const ever = Object.values(data.files).reduce((n, f) => n + (state.system && f.system !== state.system ? 0 : f.count), 0);
    const best = Object.entries(daily).sort((a, b) => b[1] - a[1])[0];
    const tile = (a, b) => el("div", {}, el("dt", { textContent: a }), el("dd", { textContent: b }));
    const parts = [el("dl", { className: "tiles" }, tile(t.total, num(ever)), tile(t.range, num(total)), tile(t.today, num(daily[today] ?? 0)), ...(best ? [tile(`${t.best}, ${fmt({ day: "numeric", month: "short" }).format(day(best[0]))}`, num(best[1]))] : []))];
    if (total) {
      const chart = el("div", { className: "chart" });
      parts.push(el("h2", { textContent: t.byTime }), ...(state.system ? [] : [el("ul", { className: "legend" }, ...SYS.map((s) => el("li", {}, el("i", { style: { background: COLOR[s] } }), t.systems[s])))]), chart, table(), el("h2", { textContent: t.byVersion }), ...versionsList(versions));
      view.replaceChildren(...parts);
      chart.dataset.w = chart.clientWidth;
      columns(chart);
      sizes.disconnect();
      sizes.observe(chart);
    } else view.replaceChildren(...parts, el("p", { textContent: ever || Object.keys(data.days).length ? t.none : t.start }));
  }

  fetch(`${document.body.dataset.root}data/downloads.json`, { cache: "no-cache" })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((d) => {
      data = d;
      const since = document.getElementById("since");
      since.textContent = fmt({ day: "numeric", month: "long", year: "numeric" }).format(day(d.since));
      view = el("div");
      box.replaceChildren(
        ...(d.demo ? [el("p", { className: "demo", textContent: t.demo })] : []),
        el("div", { className: "filter" },
          seg(t.period, "period", [[30, t.d30], [90, t.d90], [365, t.d365], [0, t.all]]),
          seg(t.step, "step", [["day", t.day], ["week", t.week], ["month", t.month]]),
          seg(t.system, "system", [["", t.everywhere], ...SYS.map((s) => [s, t.systems[s]])])),
        view,
        el("p", { className: "small", textContent: `${t.updated}: ${new Date(d.updated).toLocaleString(lang === "en" ? "en-GB" : lang, { dateStyle: "long", timeStyle: "short" })}` }),
      );
      draw();
    })
    .catch(() => box.replaceChildren(el("p", { textContent: t.fail })));
}

// Мелочи, без которых страница тоже читается: система посетителя, свежие сборки, выбор устройств, история версий.
{
  const root = document.body.dataset.root;
  const $ = (id) => document.getElementById(id);
  const lang = document.documentElement.lang;
  for (const a of document.querySelectorAll(".langs a"))
    a.addEventListener("click", () => {
      try { localStorage.setItem("lang", a.lang); } catch {}
    });

  // Меню на телефоне закрывается касанием мимо него и клавишей Esc.
  const sections = document.querySelector(".sections");
  if (sections) {
    addEventListener("click", (e) => { if (sections.open && !sections.contains(e.target)) sections.open = false; });
    addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || !sections.open) return;
      sections.open = false;
      sections.querySelector("summary").focus();
    });
  }

  const get = (name) => fetch(`${root}data/${name}.json`, { cache: "no-cache" }).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));

  // Кнопки «Скачать» ведут на самую свежую сборку, даже если страница собрана раньше неё.
  const ua = navigator.userAgent;
  const mine = /Android/.test(ua) ? "android" : /iPhone|iPad/.test(ua) ? null : /Windows/.test(ua) ? "windows" : /Macintosh/.test(ua) ? (navigator.maxTouchPoints > 1 ? null : "macos") : /Linux/.test(ua) ? "ubuntu" : null;
  const names = { windows: "Windows", macos: "Mac", ubuntu: "Linux", android: "Android" };
  const main = $("mine");
  if (main && mine) {
    main.textContent = `${main.dataset.for} ${names[mine]}`;
    main.href = main.href.replace(/(download\/)(index\.html)?$/, (_, a, b) => `${a}${mine}/${b ?? ""}`);
  }
  const buttons = document.querySelectorAll("[data-get]");
  const notes = document.querySelectorAll("[data-from]");
  if (buttons.length || notes.length)
    get("latest").then((all) => {
      // Пометка «пока только для…» уходит, когда версия вышла для всех систем.
      const family = { Windows: ["windows"], Mac: ["macos"], Linux: ["ubuntu", "linux"], Android: ["android"] };
      for (const p of notes) {
        const has = (id) => all[id] && all[id].version.localeCompare(p.dataset.from, "en", { numeric: true }) >= 0;
        const names = p.dataset.only ? [p.dataset.only] : Object.keys(family);
        const ready = names.filter((name) => family[name].some(has));
        if (ready.length === names.length) p.remove();
        else if (ready.length) p.textContent = `${p.dataset.text} ${ready.join(", ")}`;
      }
      for (const b of buttons) {
        const f = all[b.dataset.get];
        if (!f || !/^https:\/\//.test(f.url)) continue;
        const size = `${f.version}, ${Math.round(f.size / 1048576)}`;
        if (b.localName === "a") {
          b.href = f.url;
          const small = b.querySelector("small");
          small.textContent = small.textContent.replace(/^[\d.]+, \d+/, size);
        } else {
          // Когда страницу собирали, сборки для этой системы ещё не было.
          const a = document.createElement("a");
          a.className = "get";
          a.href = f.url;
          a.append(b.dataset.text, Object.assign(document.createElement("small"), { textContent: `${size} ${b.dataset.mb}` }));
          b.replaceWith(a);
        }
        const sum = document.querySelector(`[data-sum="${b.dataset.get}"] code`);
        if (sum && f.sha256) sum.textContent = f.sha256;
      }
    }).catch(() => {});

  for (const b of document.querySelectorAll(".copy"))
    b.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(b.parentElement.querySelector("code").textContent);
      } catch {
        return getSelection().selectAllChildren(b.parentElement.querySelector("code"));
      }
      const was = b.textContent;
      b.textContent = b.dataset.done;
      setTimeout(() => (b.textContent = was), 1500);
    });

  const form = $("exchange");
  if (form) {
    const { devices, ways } = JSON.parse($("exchange-data").textContent);
    const show = () => {
      const [a, b] = ["from", "to"].map((n) => devices.find((d) => d.id === form.elements[n].value));
      const phone = (a.id === "android") !== (b.id === "android");
      const list = a.own && b.own ? ["mates", "give", ...(phone ? ["usb"] : [])] : a.own || b.own ? ["give"] : ["none"];
      $("ways").replaceChildren(...list.map((w) => {
        const li = document.createElement("li");
        li.append(Object.assign(document.createElement("h3"), { textContent: ways[w][0] }), Object.assign(document.createElement("p"), { textContent: ways[w][1] }));
        return li;
      }));
    };
    form.addEventListener("change", show);
    show();
  }

  const history = $("history");
  if (history) {
    let type = "";
    const rows = [...document.querySelectorAll(".release")];
    const apply = () => {
      const q = $("find").value.trim().toLowerCase();
      let any = false;
      for (const r of rows) {
        const named = q && r.querySelector("h2").textContent.includes(q);
        let shown = false;
        for (const li of r.querySelectorAll("li")) {
          const ok = (!type || li.dataset.type === type) && (!q || named || li.textContent.toLowerCase().includes(q));
          li.hidden = !ok;
          shown ||= ok;
        }
        r.hidden = !shown;
        any ||= shown;
      }
      $("nothing").hidden = any;
    };
    history.addEventListener("submit", (e) => e.preventDefault());
    history.addEventListener("input", apply);
    history.addEventListener("click", (e) => {
      const b = e.target.closest("[data-type]");
      if (!b) return;
      type = b.dataset.type;
      for (const x of history.querySelectorAll("[data-type]")) x.setAttribute("aria-pressed", String(x === b));
      apply();
    });
    // Сколько раз скачали каждую версию.
    const words = { ru: ["скачивание", "скачивания", "скачиваний"], uk: ["завантаження", "завантаження", "завантажень"], en: ["download", "downloads", "downloads"] }[lang];
    const rule = new Intl.PluralRules(lang);
    get("downloads").then((d) => {
      if (d.demo) return;
      const sum = {};
      for (const f of Object.values(d.files)) sum[f.version] = (sum[f.version] ?? 0) + f.count;
      for (const el of document.querySelectorAll("[data-count]")) {
        const n = sum[el.dataset.count];
        if (n) el.textContent = `${n.toLocaleString(lang)} ${words[{ one: 0, few: 1 }[rule.select(n)] ?? 2]}`;
      }
    }).catch(() => {});
  }
}

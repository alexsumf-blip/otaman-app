// Снимает счётчики скачиваний с GitHub: node site/stats/collect.mjs <папка с данными>
// Работает в открытом репозитории otaman-app (см. site/public/site.yml), поэтому обходится без других файлов сайта.
//
// GitHub отдаёт только общее число скачиваний файла, без дат. Поэтому скрипт запускается несколько раз
// в сутки, сравнивает число с прошлым и записывает разницу в тот день, когда её заметил.
// Файл, который удалили из релиза, остаётся в статистике с последним известным числом.
//
// downloads.json: данные для страницы статистики. latest.json: свежая сборка для каждой системы,
// его читают кнопки «Скачать» и может читать проверка обновлений в самой программе.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const REPO = process.env.GITHUB_REPOSITORY ?? "alexsumf-blip/otaman-app";
const NAME = /^Otaman-(\d+\.\d+\.\d+)-(windows|macos|ubuntu|linux|android)-[\w-]+\.(?:exe|dmg|deb|AppImage|apk)$/;
const newer = (a, b) => {
  const [x, y] = [a, b].map((v) => v.split(".").map(Number));
  return (x[0] - y[0] || x[1] - y[1] || x[2] - y[2]) > 0;
};

/** День по Киеву: статистика считается по местным суткам, а не по UTC. */
export const dayOf = (time) => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Kyiv" }).format(new Date(time));

export const empty = () => ({ updated: null, since: null, files: {}, days: {} });

/** Добавляет к прошлым данным новый снимок счётчиков. */
export function merge(old, assets, now) {
  const data = structuredClone(old);
  const day = dayOf(now);
  data.since ??= day;
  for (const a of assets) {
    const m = NAME.exec(a.name);
    if (!m) continue;
    const [, version] = m;
    // AppImage качают вместо .deb, поэтому в статистике Linux один.
    const system = m[2] === "linux" ? "ubuntu" : m[2];
    const known = data.files[a.id];
    // Файл появился после прошлого снимка, значит, все его скачивания свежие.
    // Старый файл при самом первом запуске: когда его скачивали, уже не узнать, в дни он не попадает.
    const from = known ? known.count : old.updated && a.created_at > old.updated ? 0 : a.download_count;
    const delta = Math.max(0, a.download_count - from);
    data.files[a.id] = { name: a.name, version, system, count: Math.max(a.download_count, known?.count ?? 0) };
    if (!delta) continue;
    const row = ((data.days[day] ??= {})[version] ??= {});
    row[system] = (row[system] ?? 0) + delta;
  }
  data.updated = new Date(now).toISOString();
  return data;
}

/** Самая новая сборка для каждой системы. Если версия одна, выигрывает универсальная. */
export function newest(assets) {
  const out = {};
  for (const a of assets) {
    const m = NAME.exec(a.name);
    if (!m) continue;
    const [, version, system] = m;
    const had = out[system];
    if (had && !newer(version, had.version) && !(version === had.version && a.name.includes("universal"))) continue;
    out[system] = { version, name: a.name, url: a.browser_download_url, size: a.size, sha256: a.digest?.replace("sha256:", "") ?? null, date: a.created_at.slice(0, 10) };
  }
  return out;
}

async function assets() {
  const token = process.env.GITHUB_TOKEN;
  const all = [];
  for (let page = 1; ; page++) {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=100&page=${page}`, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "otaman-site", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    });
    if (!res.ok) throw new Error(`GitHub ответил ${res.status}`);
    const list = await res.json();
    all.push(...list.filter((r) => !r.draft).flatMap((r) => r.assets));
    if (list.length < 100) return all;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dir = process.argv[2] ?? join(import.meta.dirname, "../data");
  const file = join(dir, "downloads.json");
  let old = empty();
  try {
    old = JSON.parse(readFileSync(file, "utf8"));
  } catch (e) {
    // Испорченный файл не затираем пустым: пропала бы вся история.
    if (e.code !== "ENOENT") throw e;
  }
  const list = await assets();
  mkdirSync(dir, { recursive: true });
  writeFileSync(file, `${JSON.stringify(merge(old, list, Date.now()), null, 1)}\n`);
  writeFileSync(join(dir, "latest.json"), `${JSON.stringify(newest(list), null, 1)}\n`);
  console.log(`Файлов в релизах: ${list.length}`);
}

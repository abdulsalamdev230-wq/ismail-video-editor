#!/usr/bin/env node
/**
 * MIG EDITS ── Google Drive → Portfolio auto-sync (zero dependencies)
 *
 * Scans the PUBLIC Google Drive folder and regenerates js/data.js +
 * public/js/data.js so every new upload appears on the website
 * automatically — title from the file name, category & description auto.
 *
 * ✦ Custom title/description overrides live in scripts/drive-descriptions.json
 *   (key = Drive file ID). Anything not overridden gets a sensible default.
 * ✦ Skills-demo video slot: set "skillVideo": true on any file entry
 *   (or simply name the file anything containing "skill"), and it is
 *   featured in the About / CapCut skills section automatically.
 *
 * Folder must be shared as "Anyone with the link can view".
 *
 * Run locally:   node scripts/sync-drive.mjs
 * Runs hourly on GitHub Actions (see .github/workflows/sync-drive.yml).
 */

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE  = dirname(fileURLToPath(import.meta.url));
const ROOT  = join(HERE, "..");
const FOLDER_ID = process.env.GDRIVE_FOLDER_ID || "1oC0Ih5R1qi8OY0crkls0eAiAGBcBHoJ4";
const DESC_FILE = join(HERE, "drive-descriptions.json");

/* ── 1. Scan the folder page ─────────────────────────────────── */

async function fetchFolderItems(folderId) {
  const url = `https://drive.google.com/drive/folders/${folderId}`;
  const res = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) portfolio-sync/1.0" },
  });
  if (!res.ok) throw new Error(`Drive folder HTTP ${res.status}`);
  const html = await res.text();

  // Each item tile: aria-label="<name> Video [Shared]" ... ssk='5:<token>:<FILE_ID>-0-16'
  // Keyed by file id, not name — two videos may share the same file name.
  const seen = new Map();
  const re = /aria-label="([^"]+?) Video(?: Shared)?"/g;
  let m;
  while ((m = re.exec(html))) {
    const after = html.slice(m.index, m.index + 500);
    const id = (after.match(/ssk='5:[^:]+:([-\w]+?)-0-\d+'/) || [])[1];
    if (id) { if (!seen.has(id)) seen.set(id, m[1]); }
    else console.warn(`  ! no file id resolved for "${decodeEntities(m[1])}"`);
  }
  return [...seen].map(([driveId, rawName]) => ({
    driveId,
    fileName: decodeEntities(rawName),
  }));
}

function decodeEntities(s) {
  return s
    .replace(/\\u0026/g, "&")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\r?\n/g, " ")
    .trim();
}

/* ── 2. Title / category / description ───────────────────────── */

function titleFromFileName(name) {
  return decodeURIComponent(
    String(name)
      .replace(/\.mp4$/i, "")
      .replace(/[_]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
}

function categoryFromName(name) {
  const n = name.toLowerCase();
  if (/drama/.test(n))                          return "drama";
  if (/\bai\b/.test(n))                         return "ai";
  if (/animat|motion|graphic/.test(n))          return "motion";
  if (/\breel\b|short-form|short\b/.test(n))    return "reels";
  if (/youtube|vlog|documentary/.test(n))       return "youtube";
  if (/grade|grading/.test(n))                  return "grading";
  if (/sofa|pillow|tonic|t-shirt|shirt|srene|cinematic|film|room tour/.test(n)) return "cinematic";
  return "ads";
}

/* Drive's own /thumbnail endpoint costs an extra redirect hop (~150ms)
   and the images are ~40% bigger than needed. lh3 serves the same
   thumbnail straight from Google's image CDN, so cards paint much
   faster. Width is capped to what the grid actually needs. */
const thumbUrl = (id, w = 480) => `https://lh3.googleusercontent.com/d/${id}=w${w}`;

function loadOverrides() {
  if (!existsSync(DESC_FILE)) return {};
  try { return JSON.parse(readFileSync(DESC_FILE, "utf8")); } catch { return {}; }
}

function saveOverrides(ov) {
  const sorted = {};
  for (const k of Object.keys(ov).sort()) sorted[k] = ov[k];
  writeFileSync(DESC_FILE, JSON.stringify(sorted, null, 2) + "\n", "utf8");
}

/* ── 3. Generate the final data.js ───────────────────────────── */

function chooseSkillVideo(items, overrides) {
  // 1) explicit "skillVideo": true flag  2) file name containing "skill"
  const flagged = items.find(i => (overrides[i.driveId] || {}).skillVideo);
  const named   = items.find(i => /skill/i.test(i.fileName));
  return flagged || named || null;
}

let skillVideoId = "";

function skillVideoConst(items, overrides) {
  const chosen = chooseSkillVideo(items, overrides);
  if (!chosen) return "const SKILL_VIDEO = null;";
  const ov = overrides[chosen.driveId] || {};
  skillVideoId = chosen.driveId;
  return `const SKILL_VIDEO = {
  title: ${JSON.stringify(ov.title || titleFromFileName(chosen.fileName) || "CapCut Skills Demo")},
  description: ${JSON.stringify(ov.description || "A demo of my editing skills — cuts, motion and grade.")},
  thumbnail: "${thumbUrl(chosen.driveId, 640)}",
  mp4: "https://drive.google.com/uc?export=download&id=${chosen.driveId}",
};`;
}

function buildProjects(items, overrides) {
  // "hidden": true in drive-descriptions.json keeps a video off the site
  return items.filter(({ driveId }) => !(overrides[driveId] || {}).hidden).map(({ driveId, fileName }) => {
    const ov = overrides[driveId] || {};
    const title = ov.title || titleFromFileName(fileName);
    return {
      id: title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || driveId,
      title,
      category: ov.category || categoryFromName(title),
      description: ov.description ||
        "Fresh upload straight from my Drive folder — auto-synced to this portfolio.",
      thumbnail: thumbUrl(driveId, 480),
      mp4: `https://drive.google.com/uc?export=download&id=${driveId}`,
    };
  });
}

const showreelFallback = (items) => {
  const wanted = "1nCeusNztcXw1BTb-2wYA6flzuvN_zO9z"; // current showreel file
  const found = items.find(i => i.driveId === wanted) || items[0];
  return found ? found.driveId : "";
};

function dataJs(projects, items, overrides) {
  const arr =
    "[\n" + projects.map(p =>
      "  {\n" +
      `    id: ${JSON.stringify(p.id)},\n` +
      `    title: ${JSON.stringify(p.title)},\n` +
      `    category: ${JSON.stringify(p.category)},\n` +
      `    description: ${JSON.stringify(p.description)},\n` +
      `    thumbnail: ${JSON.stringify(p.thumbnail)},\n` +
      `    mp4: ${JSON.stringify(p.mp4)},\n` +
      "  },"
    ).join("\n") + "\n];";

  const sr = showreelId;
  const sv = skillVideoConst(items, overrides);
  return `/* ═══════════════════════════════════════════════════════════════
   MIG EDITS — MUHAMMAD ISMAIL
   Professional Video Editor & CapCut Specialist
   ─────────────────────────────────────────────────────────────
   ⚡ AUTO-GENERATED file — synced from the public Google Drive
      folder every hour by .github/workflows/sync-drive.yml.
      Do NOT hand-edit PROJECTS: they will be overwritten.
      ✦ Custom titles / categories / descriptions for any video:
        edit  scripts/drive-descriptions.json  (key = Drive file ID)
        then it survives every sync.

   ── CATEGORIES ────────────────────────────────────────────────
   "cinematic"  → Cinematic Editing
   "reels"      → Reels & Shorts
   "youtube"    → YouTube Videos
   "ads"        → Social Media Ads
   "grading"    → Color Grading
   "motion"     → Motion Graphics
   "ai"         → AI Videos
   "drama"      → Drama Ads
   ═════════════════════════════════════════════════════════════ */

const PROFILE = {
  image: "https://lh3.googleusercontent.com/d/1dr3erFGify2n_ADylAHa0d03nxxjuRno=w900",
  signature: "Muhammad Ismail",
  studio: "MIG EDITS",
  role: "Professional Video Editor & CapCut Specialist",
};

/* ── 1. FEATURED SHOWCASE (film posters under the hero) ───── */
const SHOWCASES = [
  {
    title: "The Reason",
    subtitle: "A hair-care story",
    description:
      "A relatable hook, a warm golden-hour grade and captions timed to every beat — built to hold attention from the first second to the offer.",
    format: "9:16 Vertical",
    style: "3D Animated",
    year: "2026",
    poster: "https://lh3.googleusercontent.com/d/1G6BPFeA8NkjnQvxCxsIEginqNvbAHPLn=w900",
    mp4: "https://drive.google.com/uc?export=download&id=1G6BPFeA8NkjnQvxCxsIEginqNvbAHPLn",
  },
  {
    title: "The Last Feast",
    subtitle: "Cleantra · a gut-health tale",
    description:
      "A gothic castle, a monster's banquet and a story that lands the product with humour — moody candle-lit grade, crisp timing and cinematic sound.",
    format: "9:16 Vertical",
    style: "3D Animated",
    year: "2026",
    poster: "https://lh3.googleusercontent.com/d/1vr1ywwNkyXPuWDDhqndF-7LgV5PMmJUr=w900",
    mp4: "https://drive.google.com/uc?export=download&id=1vr1ywwNkyXPuWDDhqndF-7LgV5PMmJUr",
  },
];

/* ── 1b. CAPCUT SKILLS DEMO (shows in the About / Skills area) ──
   Change which video is featured: set "skillVideo": true in
   scripts/drive-descriptions.json on the file you want.        */
${sv}

/* ── 2. VIDEO PROJECTS (auto-synced) ────────────────────────── */
const PROJECTS = ${arr};

/* ── 3. SERVICES ────────────────────────────────────────────── */
const SERVICES = [
  { icon: "reel",    title: "Reels & Shorts Editing",        text: "Fast, trendy vertical edits engineered for the first three seconds." },
  { icon: "tube",    title: "YouTube Video Editing",         text: "Retention-first long-form edits — hooks, b-roll, patterns and rhythm." },
  { icon: "film",    title: "Cinematic Video Editing",       text: "Story-driven sequencing with graded frames and emotional pacing." },
  { icon: "ads",     title: "Social Media Advertisements",   text: "Scroll-stopping ad cuts that carry brand and message in seconds." },
  { icon: "promo",   title: "Product Promotional Videos",    text: "Product-forward commercial edits with sleek motion and polish." },
  { icon: "color",   title: "Color Grading",                 text: "Balanced, filmic grades — consistent tone across whole sequences." },
  { icon: "motion",  title: "Motion Graphics",               text: "Animated titles, transitions and clean graphic moments." },
  { icon: "wedding", title: "Wedding & Event Editing",       text: "Emotional event films with music-driven cuts and highlights." },
  { icon: "travel",  title: "Travel Videos",                 text: "Energetic travel stories — maps, moments and momentum." },
  { icon: "caption", title: "Captions & Subtitles",          text: "Clean, rhythmic animated captions synced word by word." },
];

/* ── 4. CapCut SKILLS ───────────────────────────────────────── */
const SKILLS = [
  "Video Editing",
  "Cinematic Transitions",
  "Color Grading",
  "Motion Graphics",
  "Sound Design",
  "Storytelling",
];
`;
}

/* ── 4. Main ─────────────────────────────────────────────────── */

let showreelId = "";

const overrides = loadOverrides();
console.log(`Scanning Drive folder ${FOLDER_ID} …`);
const items = await fetchFolderItems(FOLDER_ID);
console.log(`Found ${items.length} videos in the folder.`);

/* Extra Drive folders scanned too (folder id → default category).
   Hide a single video with "hidden": true in drive-descriptions.json. */
const EXTRA_FOLDERS = {
  "1JEa8O26RAvCP2e1nPn0uW3TUe3giKeme": "drama", // Studio Dermal Drama
  "1X5lLZttIcKlaoa8WXD9F6hkOumzljvjf": "drama", // Studio Dermal Drama / Apilene
  "1rcBVAilAVic_bZKcQpU-5kSWRWe0LUW3": "ai",    // ENJOYSPRING / Pixar-Style Ad
};
/* Single Drive files added by hand (file id → file name) */
const EXTRA_FILES = {
  "14Nm3wAfF4X4sQdI5DF2L7paSIxCZpkxb": "Beer Belly 3D Animated Ad",
};
for (const [driveId, fileName] of Object.entries(EXTRA_FILES).reverse()) {
  if (!items.some(i => i.driveId === driveId)) items.unshift({ driveId, fileName });
}

for (const [folderId, cat] of Object.entries(EXTRA_FOLDERS)) {
  try {
    const extra = await fetchFolderItems(folderId);
    console.log(`Found ${extra.length} videos in folder ${folderId}.`);
    for (const it of extra.reverse()) {
      if (items.some(i => i.driveId === it.driveId)) continue;
      items.unshift(it);                       // newest folders first on the site
      overrides[it.driveId] = { category: cat, ...(overrides[it.driveId] || {}) };
    }
  } catch (e) { console.warn(`  ! folder ${folderId} skipped: ${e.message}`); }
}


for (const { driveId } of items) if (!overrides[driveId]) overrides[driveId] = {};
saveOverrides(overrides);

const projects = buildProjects(items, overrides);
showreelId = showreelFallback(items);

const out = dataJs(projects, items, overrides);
writeFileSync(join(ROOT, "js", "data.js"), out, "utf8");
writeFileSync(join(ROOT, "public", "js", "data.js"), out, "utf8");
console.log(`✅ js/data.js & public/js/data.js updated — ${projects.length} projects.`);
items.slice(0, 3).forEach(i => console.log("   •", titleFromFileName(i.fileName) || i.fileName));
if (showreelId) console.log(`   Showreel file: ${showreelId}`);

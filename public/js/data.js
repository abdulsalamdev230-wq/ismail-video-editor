/* ═══════════════════════════════════════════════════════════════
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
const SKILL_VIDEO = {
  title: "Motion Graphics Showcase",
  description: "Motion-graphics style edit with animated energy from start to finish.",
  thumbnail: "https://lh3.googleusercontent.com/d/1lknfYgwPXlHYyHldIDYTcpKMizvjpg0c=w640",
  mp4: "https://drive.google.com/uc?export=download&id=1lknfYgwPXlHYyHldIDYTcpKMizvjpg0c",
};

/* ── 2. VIDEO PROJECTS (auto-synced) ────────────────────────── */
const PROJECTS = [
  {
    id: "enjoyspring-3d-animated-story-ad",
    title: "EnjoySpring — 3D Animated Story Ad",
    category: "ai",
    description: "Pixar-style 3D animated ad — character-driven story with an emotional hook.",
    thumbnail: "https://lh3.googleusercontent.com/d/18VzlC1-cdksGYkivcuJf2LmXoh50YBFt=w480",
    mp4: "https://drive.google.com/uc?export=download&id=18VzlC1-cdksGYkivcuJf2LmXoh50YBFt",
  },
  {
    id: "apilene-pharmacy-drama-ad",
    title: "Apilene — Pharmacy Drama Ad",
    category: "drama",
    description: "Pharmacy-set drama ad built around a relatable everyday moment.",
    thumbnail: "https://lh3.googleusercontent.com/d/1pGXFMYZj-3Iepb9HgHNyGsEpRvOAXapb=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1pGXFMYZj-3Iepb9HgHNyGsEpRvOAXapb",
  },
  {
    id: "studio-dermal-eye-tightener-testimonial",
    title: "Studio Dermal — Eye Tightener Testimonial",
    category: "drama",
    description: "Studio-lit testimonial with calm pacing that lets the result speak.",
    thumbnail: "https://lh3.googleusercontent.com/d/19hU71kTmoiLijvDdUw60rPU0xqLU9Y4P=w480",
    mp4: "https://drive.google.com/uc?export=download&id=19hU71kTmoiLijvDdUw60rPU0xqLU9Y4P",
  },
  {
    id: "studio-dermal-eye-tightener-drama-ep-1",
    title: "Studio Dermal — Eye Tightener Drama, Ep. 1",
    category: "drama",
    description: "Story-led skincare drama — a real-life moment that builds to the product reveal.",
    thumbnail: "https://lh3.googleusercontent.com/d/10v2SUWO5nGbpqx4Xf9QbPvFdzsRUYRHR=w480",
    mp4: "https://drive.google.com/uc?export=download&id=10v2SUWO5nGbpqx4Xf9QbPvFdzsRUYRHR",
  },
  {
    id: "studio-dermal-eye-tightener-drama-ep-2",
    title: "Studio Dermal — Eye Tightener Drama, Ep. 2",
    category: "drama",
    description: "Duty-free makeover scene with a natural hook and an on-camera before/after.",
    thumbnail: "https://lh3.googleusercontent.com/d/1iMuoKASPExb8WyqZblRjHtOGCk4xhe8Y=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1iMuoKASPExb8WyqZblRjHtOGCk4xhe8Y",
  },
  {
    id: "beer-belly-3d-animated-health-ad",
    title: "Beer Belly — 3D Animated Health Ad",
    category: "ai",
    description: "3D animated health ad with a bold visual hook and clear, punchy captions.",
    thumbnail: "https://lh3.googleusercontent.com/d/14Nm3wAfF4X4sQdI5DF2L7paSIxCZpkxb=w480",
    mp4: "https://drive.google.com/uc?export=download&id=14Nm3wAfF4X4sQdI5DF2L7paSIxCZpkxb",
  },
  {
    id: "2",
    title: "2",
    category: "ads",
    description: "Fresh upload straight from my Drive folder — auto-synced to this portfolio.",
    thumbnail: "https://lh3.googleusercontent.com/d/1iIxiaTQxPa_XurS_j8HeNv6W-PRjC0YF=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1iIxiaTQxPa_XurS_j8HeNv6W-PRjC0YF",
  },
  {
    id: "4",
    title: "4",
    category: "ads",
    description: "Fresh upload straight from my Drive folder — auto-synced to this portfolio.",
    thumbnail: "https://lh3.googleusercontent.com/d/1cRlhmZ-MMYUGJUuZt1Z9or0Og5WwW0w4=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1cRlhmZ-MMYUGJUuZt1Z9or0Og5WwW0w4",
  },
  {
    id: "11-mp4",
    title: "11-mp4",
    category: "ads",
    description: "Fresh upload straight from my Drive folder — auto-synced to this portfolio.",
    thumbnail: "https://lh3.googleusercontent.com/d/1i6BMRqUhqN803-lwA1gqbrkqWsCOmL4_=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1i6BMRqUhqN803-lwA1gqbrkqWsCOmL4_",
  },
  {
    id: "12",
    title: "12",
    category: "ads",
    description: "Fresh upload straight from my Drive folder — auto-synced to this portfolio.",
    thumbnail: "https://lh3.googleusercontent.com/d/1Vu02aGoHLFsHXibIu2ouTGZqf_fISvqK=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1Vu02aGoHLFsHXibIu2ouTGZqf_fISvqK",
  },
  {
    id: "14",
    title: "14",
    category: "ads",
    description: "Fresh upload straight from my Drive folder — auto-synced to this portfolio.",
    thumbnail: "https://lh3.googleusercontent.com/d/1wyDj4q9jolM0e5T1DeHN9BKUFjHwDK3C=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1wyDj4q9jolM0e5T1DeHN9BKUFjHwDK3C",
  },
  {
    id: "motion-graphics-showcase",
    title: "Motion Graphics Showcase",
    category: "motion",
    description: "Motion-graphics style edit with animated energy from start to finish.",
    thumbnail: "https://lh3.googleusercontent.com/d/1lknfYgwPXlHYyHldIDYTcpKMizvjpg0c=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1lknfYgwPXlHYyHldIDYTcpKMizvjpg0c",
  },
  {
    id: "auto-detailing-commercial-cut-i",
    title: "Auto Detailing — Commercial, Cut I",
    category: "ads",
    description: "High-gloss automotive service ad with punchy service callouts.",
    thumbnail: "https://lh3.googleusercontent.com/d/1Q45ym55o94obSiNHnTpHHPGA11YDi3F2=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1Q45ym55o94obSiNHnTpHHPGA11YDi3F2",
  },
  {
    id: "auto-detailing-commercial-cut-ii",
    title: "Auto Detailing — Commercial, Cut II",
    category: "ads",
    description: "Alternate cut of the car wash ad with a different pacing arc.",
    thumbnail: "https://lh3.googleusercontent.com/d/1BYMzZmjagMEGVvJvgaynnlmDtzcSRKSD=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1BYMzZmjagMEGVvJvgaynnlmDtzcSRKSD",
  },
  {
    id: "corvael-premium-product-commercial",
    title: "Corvael — Premium Product Commercial",
    category: "ads",
    description: "Sleek commercial edit — premium look, snappy transitions.",
    thumbnail: "https://lh3.googleusercontent.com/d/1_mPqd8Nap_WcgxniaEF6UHF3Fu1RFI4a=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1_mPqd8Nap_WcgxniaEF6UHF3Fu1RFI4a",
  },
  {
    id: "deep-collagen-ai-skincare-commercial",
    title: "Deep Collagen — AI Skincare Commercial",
    category: "ai",
    description: "AI-assisted skincare ad with a smooth, texture-led edit.",
    thumbnail: "https://lh3.googleusercontent.com/d/1SqiKN-UFtKMNVUF6_e1BGGLAiLfiKbWC=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1SqiKN-UFtKMNVUF6_e1BGGLAiLfiKbWC",
  },
  {
    id: "body-transformation-direct-response-ad",
    title: "Body Transformation — Direct-Response Ad",
    category: "ads",
    description: "Direct-response style ad with a clear before/after arc.",
    thumbnail: "https://lh3.googleusercontent.com/d/1T0-QhgMMKhTJWj3B7vrsvqcafzjDXw1m=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1T0-QhgMMKhTJWj3B7vrsvqcafzjDXw1m",
  },
  {
    id: "kaliqo-ai-campaign-film",
    title: "Kaliqo — AI Campaign Film",
    category: "ai",
    description: "Neon-lit AI campaign ad made for algorithmic feeds.",
    thumbnail: "https://lh3.googleusercontent.com/d/1nCeusNztcXw1BTb-2wYA6flzuvN_zO9z=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1nCeusNztcXw1BTb-2wYA6flzuvN_zO9z",
  },
  {
    id: "mana-gummies-product-commercial",
    title: "Mana Gummies — Product Commercial",
    category: "ads",
    description: "Colorful gummies promo with playful transitions and a sweet finish.",
    thumbnail: "https://lh3.googleusercontent.com/d/1UlJQXdH78fAC3G4tosu1WvERq1uTs3Y4=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1UlJQXdH78fAC3G4tosu1WvERq1uTs3Y4",
  },
  {
    id: "oregano-ai-commercial-cut-i",
    title: "Oregano — AI Commercial, Cut I",
    category: "ai",
    description: "Food-forward AI ad with appetite-driven pacing.",
    thumbnail: "https://lh3.googleusercontent.com/d/1qHKuipWG08jDgfXfq3AH07HwPY1XVoTa=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1qHKuipWG08jDgfXfq3AH07HwPY1XVoTa",
  },
  {
    id: "oregano-ai-commercial-cut-ii",
    title: "Oregano — AI Commercial, Cut II",
    category: "ai",
    description: "Second delivery of the oregano campaign — new rhythm, tighter cut.",
    thumbnail: "https://lh3.googleusercontent.com/d/15pV203op-r68xWoKcI3ago4d-yko1gw7=w480",
    mp4: "https://drive.google.com/uc?export=download&id=15pV203op-r68xWoKcI3ago4d-yko1gw7",
  },
  {
    id: "gut-health-wellness-explainer-ad",
    title: "Gut Health — Wellness Explainer Ad",
    category: "ads",
    description: "Wellness explainer ad with clean on-screen information hierarchy.",
    thumbnail: "https://lh3.googleusercontent.com/d/1D7PRUusrHm9EB35WSzgYak_yUuV-LiaE=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1D7PRUusrHm9EB35WSzgYak_yUuV-LiaE",
  },
  {
    id: "ryze-ai-brand-commercial",
    title: "Ryze — AI Brand Commercial",
    category: "ai",
    description: "Bold AI-assisted promo with a hypnotic, cinematic rhythm.",
    thumbnail: "https://lh3.googleusercontent.com/d/1DiZBPvMOv9NgbIcYSmDfcjkH5qXuVjsa=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1DiZBPvMOv9NgbIcYSmDfcjkH5qXuVjsa",
  },
  {
    id: "script-01-narrative-cinematic-film",
    title: "Script 01 — Narrative Cinematic Film",
    category: "cinematic",
    description: "Scripted cinematic test edit — graded frames and emotional pacing.",
    thumbnail: "https://lh3.googleusercontent.com/d/1taUhOqrMxd8CNfjM8dagVdvBdbRDEp6N=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1taUhOqrMxd8CNfjM8dagVdvBdbRDEp6N",
  },
  {
    id: "srene-ai-visual-film",
    title: "SRENE — AI Visual Film",
    category: "ai",
    description: "AI-assisted visual with a hypnotic, cinematic rhythm.",
    thumbnail: "https://lh3.googleusercontent.com/d/1dS6vYLUI-nI09A6hADNt_Fv4Y7PK4zcs=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1dS6vYLUI-nI09A6hADNt_Fv4Y7PK4zcs",
  },
  {
    id: "lime-clove-tonic-cinematic-product-film",
    title: "Lime & Clove Tonic — Cinematic Product Film",
    category: "cinematic",
    description: "A bold, texture-led cinematic edit with a flavorful arc.",
    thumbnail: "https://lh3.googleusercontent.com/d/1jDz_10J83SejZpcPZP50nraZ0ASKPbpF=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1jDz_10J83SejZpcPZP50nraZ0ASKPbpF",
  },
  {
    id: "vorrax-home-appliance-commercial",
    title: "Vorrax — Home Appliance Commercial",
    category: "ads",
    description: "Power-forward appliance ad with sharp product beats.",
    thumbnail: "https://lh3.googleusercontent.com/d/1Mz4pQopWkzh3aTHRlCO49yH5q9ibHEvR=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1Mz4pQopWkzh3aTHRlCO49yH5q9ibHEvR",
  },
];;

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

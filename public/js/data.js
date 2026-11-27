/* ═══════════════════════════════════════════════════════════════
   ISMAIL VISUALS — MUHAMMAD ISMAIL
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
   ═════════════════════════════════════════════════════════════ */

const PROFILE = {
  image: "images/profile.jpg",
  signature: "Muhammad Ismail",
  studio: "ISMAIL VISUALS",
  role: "Professional Video Editor & CapCut Specialist",
};

/* ── 1. FEATURED SHOWREEL ───────────────────────────────────── */
const SHOWREEL = {
  title: "2026 — The Showreel",
  description:
    "One screen. Every skill. A fast-cut journey through my editing — pacing, transitions, colour and sound working as one.",
  thumbnail: "https://lh3.googleusercontent.com/d/1nCeusNztcXw1BTb-2wYA6flzuvN_zO9z=w960",
  mp4: "https://drive.google.com/uc?export=download&id=1nCeusNztcXw1BTb-2wYA6flzuvN_zO9z",
};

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
    id: "levi-ai-brand-film",
    title: "LEVI — AI Brand Film",
    category: "ai",
    description: "AI-generated brand film with cinematic lighting and a confident, premium pace.",
    thumbnail: "https://lh3.googleusercontent.com/d/1Mlk5Z0W7B3fUIgCgMcvwYFWpGvfxVFuX=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1Mlk5Z0W7B3fUIgCgMcvwYFWpGvfxVFuX",
  },
  {
    id: "luna-ai-commercial",
    title: "LUNA — AI Commercial",
    category: "ai",
    description: "Dreamlike AI commercial with soft, moonlit tones and smooth transitions.",
    thumbnail: "https://lh3.googleusercontent.com/d/1_y8yCeexQZdeOFrJxcFf4B6wvAflyDGl=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1_y8yCeexQZdeOFrJxcFf4B6wvAflyDGl",
  },
  {
    id: "metteo-ai-campaign-film",
    title: "METTEO — AI Campaign Film",
    category: "ai",
    description: "Bold AI campaign piece cut for impact — strong hook, sharp rhythm, clean finish.",
    thumbnail: "https://lh3.googleusercontent.com/d/1qQC78xWw8z9X6FEm7Xnk-MwW4BpOFh0O=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1qQC78xWw8z9X6FEm7Xnk-MwW4BpOFh0O",
  },
  {
    id: "ads-sample-brand-reel",
    title: "Brand Reel — Advertising Showcase",
    category: "ads",
    description: "A sample ad reel showing brand-forward cuts and pacing.",
    thumbnail: "https://lh3.googleusercontent.com/d/1ZpivQ-Gl1RK4V_Ft0bPv69EUI4dRn600=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1ZpivQ-Gl1RK4V_Ft0bPv69EUI4dRn600",
  },
  {
    id: "animation-showcase",
    title: "Motion Graphics Showcase",
    category: "motion",
    description: "Motion-graphics style edit with animated energy from start to finish.",
    thumbnail: "https://lh3.googleusercontent.com/d/1lknfYgwPXlHYyHldIDYTcpKMizvjpg0c=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1lknfYgwPXlHYyHldIDYTcpKMizvjpg0c",
  },
  {
    id: "blend-smart-product-ad",
    title: "BlendSmart — Product Commercial",
    category: "ads",
    description: "Product-forward ad cut with a clean hook and crisp finish.",
    thumbnail: "https://lh3.googleusercontent.com/d/1EwKIcCVA-2OJ9oOAEJ-4dxf_2k48WMv2=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1EwKIcCVA-2OJ9oOAEJ-4dxf_2k48WMv2",
  },
  {
    id: "c-socks-product-ad",
    title: "C.Socks — Apparel Commercial",
    category: "ads",
    description: "Playful apparel promo built around quick, rhythmic product shots.",
    thumbnail: "https://lh3.googleusercontent.com/d/1TiB1u3xVnwrs8slDsJ7AUpXZ7mWrz_15=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1TiB1u3xVnwrs8slDsJ7AUpXZ7mWrz_15",
  },
  {
    id: "car-wash-ad-version-1",
    title: "Auto Detailing — Commercial, Cut I",
    category: "ads",
    description: "High-gloss automotive service ad with punchy service callouts.",
    thumbnail: "https://lh3.googleusercontent.com/d/1Q45ym55o94obSiNHnTpHHPGA11YDi3F2=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1Q45ym55o94obSiNHnTpHHPGA11YDi3F2",
  },
  {
    id: "car-wash-ad-version-2",
    title: "Auto Detailing — Commercial, Cut II",
    category: "ads",
    description: "Alternate cut of the car wash ad with a different pacing arc.",
    thumbnail: "https://lh3.googleusercontent.com/d/1BYMzZmjagMEGVvJvgaynnlmDtzcSRKSD=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1BYMzZmjagMEGVvJvgaynnlmDtzcSRKSD",
  },
  {
    id: "corvael-product-ad",
    title: "Corvael — Premium Product Commercial",
    category: "ads",
    description: "Sleek commercial edit — premium look, snappy transitions.",
    thumbnail: "https://lh3.googleusercontent.com/d/1_mPqd8Nap_WcgxniaEF6UHF3Fu1RFI4a=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1_mPqd8Nap_WcgxniaEF6UHF3Fu1RFI4a",
  },
  {
    id: "creatine-fitness-video-ad",
    title: "Creatine — Performance Fitness Ad",
    category: "ads",
    description: "Energetic supplement promo tuned for short-form feeds.",
    thumbnail: "https://lh3.googleusercontent.com/d/1L4aAx1zaIrR6PTNPNgEOHJXmVddEcGQP=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1L4aAx1zaIrR6PTNPNgEOHJXmVddEcGQP",
  },
  {
    id: "deep-collagen-ai-video-ad",
    title: "Deep Collagen — AI Skincare Commercial",
    category: "ai",
    description: "AI-assisted skincare ad with a smooth, texture-led edit.",
    thumbnail: "https://lh3.googleusercontent.com/d/1SqiKN-UFtKMNVUF6_e1BGGLAiLfiKbWC=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1SqiKN-UFtKMNVUF6_e1BGGLAiLfiKbWC",
  },
  {
    id: "female-weight-loss-belly-ad",
    title: "Body Transformation — Direct-Response Ad",
    category: "ads",
    description: "Direct-response style ad with a clear before/after arc.",
    thumbnail: "https://lh3.googleusercontent.com/d/1T0-QhgMMKhTJWj3B7vrsvqcafzjDXw1m=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1T0-QhgMMKhTJWj3B7vrsvqcafzjDXw1m",
  },
  {
    id: "french-ad-cut",
    title: "French Edit — Short-Form Commercial",
    category: "ads",
    description: "Stylish short-form cut with an international feel.",
    thumbnail: "https://lh3.googleusercontent.com/d/1tZvrkR6JJqFc6C-u43pRKtX0LuFP9Ojj=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1tZvrkR6JJqFc6C-u43pRKtX0LuFP9Ojj",
  },
  {
    id: "kaliqo-ai-video-ad",
    title: "Kaliqo — AI Campaign Film",
    category: "ai",
    description: "Neon-lit AI campaign ad made for algorithmic feeds.",
    thumbnail: "https://lh3.googleusercontent.com/d/1nCeusNztcXw1BTb-2wYA6flzuvN_zO9z=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1nCeusNztcXw1BTb-2wYA6flzuvN_zO9z",
  },
  {
    id: "mana-gummies-product-ad",
    title: "Mana Gummies — Product Commercial",
    category: "ads",
    description: "Colorful gummies promo with playful transitions and a sweet finish.",
    thumbnail: "https://lh3.googleusercontent.com/d/1UlJQXdH78fAC3G4tosu1WvERq1uTs3Y4=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1UlJQXdH78fAC3G4tosu1WvERq1uTs3Y4",
  },
  {
    id: "oregano-ai-video-ad",
    title: "Oregano — AI Commercial, Cut I",
    category: "ai",
    description: "Food-forward AI ad with appetite-driven pacing.",
    thumbnail: "https://lh3.googleusercontent.com/d/1qHKuipWG08jDgfXfq3AH07HwPY1XVoTa=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1qHKuipWG08jDgfXfq3AH07HwPY1XVoTa",
  },
  {
    id: "oregano-ai-video-ad-cut-2",
    title: "Oregano — AI Commercial, Cut II",
    category: "ai",
    description: "Second delivery of the oregano campaign — new rhythm, tighter cut.",
    thumbnail: "https://lh3.googleusercontent.com/d/15pV203op-r68xWoKcI3ago4d-yko1gw7=w480",
    mp4: "https://drive.google.com/uc?export=download&id=15pV203op-r68xWoKcI3ago4d-yko1gw7",
  },
  {
    id: "parasite-gut-lining-ad",
    title: "Gut Health — Wellness Explainer Ad",
    category: "ads",
    description: "Wellness explainer ad with clean on-screen information hierarchy.",
    thumbnail: "https://lh3.googleusercontent.com/d/1D7PRUusrHm9EB35WSzgYak_yUuV-LiaE=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1D7PRUusrHm9EB35WSzgYak_yUuV-LiaE",
  },
  {
    id: "ryze-ai-video-ad",
    title: "Ryze — AI Brand Commercial",
    category: "ai",
    description: "Bold AI-assisted promo with a hypnotic, cinematic rhythm.",
    thumbnail: "https://lh3.googleusercontent.com/d/1DiZBPvMOv9NgbIcYSmDfcjkH5qXuVjsa=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1DiZBPvMOv9NgbIcYSmDfcjkH5qXuVjsa",
  },
  {
    id: "script-01-cinematic-test",
    title: "Script 01 — Narrative Cinematic Film",
    category: "cinematic",
    description: "Scripted cinematic test edit — graded frames and emotional pacing.",
    thumbnail: "https://lh3.googleusercontent.com/d/1taUhOqrMxd8CNfjM8dagVdvBdbRDEp6N=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1taUhOqrMxd8CNfjM8dagVdvBdbRDEp6N",
  },
  {
    id: "shilajit-product-ad",
    title: "Shilajit — Wellness Product Ad",
    category: "ads",
    description: "Earthy, texture-led supplement ad built for social feeds.",
    thumbnail: "https://lh3.googleusercontent.com/d/1h1X4fOkgskb88T4JbV3obmvT8-au8naN=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1h1X4fOkgskb88T4JbV3obmvT8-au8naN",
  },
  {
    id: "sima-towel-product-ad",
    title: "Sima — Textile Product Commercial",
    category: "ads",
    description: "Soft-goods promo showing the fabric quality up close.",
    thumbnail: "https://lh3.googleusercontent.com/d/1AztTrIyz9ScgQ7UhU5_R2wdR6dx_qHK3=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1AztTrIyz9ScgQ7UhU5_R2wdR6dx_qHK3",
  },
  {
    id: "srene-ai-video",
    title: "SRENE — AI Visual Film",
    category: "ai",
    description: "AI-assisted visual with a hypnotic, cinematic rhythm.",
    thumbnail: "https://lh3.googleusercontent.com/d/1dS6vYLUI-nI09A6hADNt_Fv4Y7PK4zcs=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1dS6vYLUI-nI09A6hADNt_Fv4Y7PK4zcs",
  },
  {
    id: "t-shirt-product-cinematic",
    title: "Essential Tee — Apparel Film",
    category: "cinematic",
    description: "A clean, product-forward cinematic look for apparel.",
    thumbnail: "https://lh3.googleusercontent.com/d/1S3WDoac-jEoDwY59RT5uG8_ZESg_COGL=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1S3WDoac-jEoDwY59RT5uG8_ZESg_COGL",
  },
  {
    id: "the-ancient-lime-clove-tonic",
    title: "Lime & Clove Tonic — Cinematic Product Film",
    category: "cinematic",
    description: "A bold, texture-led cinematic edit with a flavorful arc.",
    thumbnail: "https://lh3.googleusercontent.com/d/1jDz_10J83SejZpcPZP50nraZ0ASKPbpF=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1jDz_10J83SejZpcPZP50nraZ0ASKPbpF",
  },
  {
    id: "vayora-pillow-elevate-the-moment",
    title: "Vayora — Sleep Product Film",
    category: "cinematic",
    description: "Product cinematography that makes comfort feel premium.",
    thumbnail: "https://lh3.googleusercontent.com/d/1XA_ITqpbQHQpOopnlN-_IesD6n58a8zM=w480",
    mp4: "https://drive.google.com/uc?export=download&id=1XA_ITqpbQHQpOopnlN-_IesD6n58a8zM",
  },
  {
    id: "ventora-modular-sofa-cinematic-room-tour",
    title: "Ventora — Modular Living Film",
    category: "cinematic",
    description: "Product styling, clean pacing and moody lighting for an e-commerce showcase.",
    thumbnail: "https://lh3.googleusercontent.com/d/10XVKqP1Jf06lab3e6IfPZRJTeXuVCi0W=w480",
    mp4: "https://drive.google.com/uc?export=download&id=10XVKqP1Jf06lab3e6IfPZRJTeXuVCi0W",
  },
  {
    id: "vorrax-vacuum-product-ad",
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

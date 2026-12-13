/* ==========================================================================
   RESET IN WORDS — 25-STYLE CAROUSEL GENERATOR (10 LIGHT, 10 DARK, 5 GRADIENT)
   ========================================================================== */

const BRAND = {
  name: "RESET IN WORDS",
  handle: "@resetinwords",
  exportPrefix: "resetinwords-slide",
  storageScript: "resetinwords_carousel_script_v3",
  storageStyle: "resetinwords_carousel_style_v3",
  width: 1080,
  height: 1350,
};

const EXAMPLE_SCRIPT = `R.E.S.E.T. — what it actually means
Reset your mind, in words.

R — Restore your energy before you spend it.
Burnout begins when you give from an empty reserve. Quiet replenishment is how you begin the day whole.

E — Energy is a resource, not a mood. Protect it.
Treat your attention like a finite budget and spend your capacity on what matters.

S — Stillness is not laziness. It's recovery.
Your nervous system cannot heal in constant noise. Unhurried quiet is where clarity returns.

E — Empower yourself with one honest page a day.
Five unedited minutes on paper turns scattered noise into grounded clarity.

T — Transform happens quietly, in small daily resets.
Lasting personal growth is built in the quiet habits you return to every day.

CTA: Save this. Follow @resetinwords for a daily reset.`;

/* ==========================================================================
   25 CURATED STYLES (10 LIGHT · 10 DARK · 5 GRADIENT)
   ========================================================================== */

const STYLES = {
  /* -------------------- 10 LIGHT MODE STYLES -------------------- */
  sageBotanical: {
    id: "sageBotanical",
    name: "Sage Botanical",
    category: "light",
    layout: "arch",
    desc: "Soft arch · Mindful",
    swatches: ["#E9EFE6", "#223329", "#B87D62"],
    bg: "#E9EFE6",
    bgAlt: "#F2F6F0",
    card: "#F8FAF6",
    text: "#223329",
    textSoft: "rgba(34, 51, 41, 0.74)",
    accent1: "#637A67",
    accent2: "#B87D62",
    line: "rgba(34, 51, 41, 0.15)",
    tagBg: "rgba(99, 122, 103, 0.14)",
    orb: "rgba(99, 122, 103, 0.08)",
    watermark: "rgba(99, 122, 103, 0.14)",
    ruled: "rgba(34, 51, 41, 0.06)",
    pillBg: "#223329",
    pillText: "#F8FAF6",
    icons: ["breathe", "leaf", "droplet", "wave", "olive"],
  },
  ivoryEditorial: {
    id: "ivoryEditorial",
    name: "Ivory Editorial",
    category: "light",
    layout: "editorial",
    desc: "Magazine · Classic",
    swatches: ["#F4EFE6", "#3E2F28", "#8E9672"],
    bg: "#F4EFE6",
    bgAlt: "#FBF8F2",
    card: "#FBF8F2",
    text: "#3E2F28",
    textSoft: "rgba(62, 47, 40, 0.74)",
    accent1: "#8E9672",
    accent2: "#C49B78",
    line: "rgba(62, 47, 40, 0.16)",
    tagBg: "rgba(142, 150, 114, 0.16)",
    orb: "rgba(196, 155, 120, 0.08)",
    watermark: "rgba(196, 155, 120, 0.16)",
    ruled: "rgba(62, 47, 40, 0.06)",
    pillBg: "#3E2F28",
    pillText: "#F4EFE6",
    icons: ["horizon", "olive", "hourglass", "notebook", "sun"],
  },
  warmTerracotta: {
    id: "warmTerracotta",
    name: "Warm Terracotta",
    category: "light",
    layout: "arch",
    desc: "Earthy arch · Warm",
    swatches: ["#F5EDE6", "#3D2720", "#B86B52"],
    bg: "#F5EDE6",
    bgAlt: "#FAF4EE",
    card: "#FCF9F5",
    text: "#3D2720",
    textSoft: "rgba(61, 39, 32, 0.74)",
    accent1: "#B86B52",
    accent2: "#C49464",
    line: "rgba(61, 39, 32, 0.15)",
    tagBg: "rgba(184, 107, 82, 0.14)",
    orb: "rgba(184, 107, 82, 0.08)",
    watermark: "rgba(184, 107, 82, 0.14)",
    ruled: "rgba(61, 39, 32, 0.06)",
    pillBg: "#3D2720",
    pillText: "#FCF9F5",
    icons: ["sun", "horizon", "olive", "hourglass", "leaf"],
  },
  oatLinen: {
    id: "oatLinen",
    name: "Oat & Linen",
    category: "light",
    layout: "framed",
    desc: "Soft card · Minimal",
    swatches: ["#EFECE6", "#2A2826", "#9E8468"],
    bg: "#EFECE6",
    bgAlt: "#F7F5F0",
    card: "#FAF8F5",
    text: "#2A2826",
    textSoft: "rgba(42, 40, 38, 0.72)",
    accent1: "#857C70",
    accent2: "#9E8468",
    line: "rgba(42, 40, 38, 0.14)",
    tagBg: "rgba(158, 132, 104, 0.15)",
    orb: "rgba(158, 132, 104, 0.07)",
    watermark: "rgba(158, 132, 104, 0.14)",
    ruled: "rgba(42, 40, 38, 0.06)",
    pillBg: "#2A2826",
    pillText: "#FAF8F5",
    icons: ["notebook", "pen", "hourglass", "candle", "horizon"],
  },
  duskLavender: {
    id: "duskLavender",
    name: "Dusk Lavender",
    category: "light",
    layout: "arch",
    desc: "Calm arch · Sleep",
    swatches: ["#EFEDF5", "#2B2538", "#7B6F99"],
    bg: "#EFEDF5",
    bgAlt: "#F6F4FA",
    card: "#FAF9FD",
    text: "#2B2538",
    textSoft: "rgba(43, 37, 56, 0.74)",
    accent1: "#7B6F99",
    accent2: "#B38494",
    line: "rgba(43, 37, 56, 0.15)",
    tagBg: "rgba(123, 111, 153, 0.14)",
    orb: "rgba(123, 111, 153, 0.08)",
    watermark: "rgba(123, 111, 153, 0.14)",
    ruled: "rgba(43, 37, 56, 0.06)",
    pillBg: "#2B2538",
    pillText: "#FAF9FD",
    icons: ["breathe", "moon", "sparkle", "wave", "droplet"],
  },
  coastalMist: {
    id: "coastalMist",
    name: "Coastal Mist",
    category: "light",
    layout: "framed",
    desc: "Clean card · Clarity",
    swatches: ["#EBF1F2", "#1F2F38", "#5F828A"],
    bg: "#EBF1F2",
    bgAlt: "#F3F8F8",
    card: "#F8FBFB",
    text: "#1F2F38",
    textSoft: "rgba(31, 47, 56, 0.74)",
    accent1: "#5F828A",
    accent2: "#BA9B7C",
    line: "rgba(31, 47, 56, 0.15)",
    tagBg: "rgba(95, 130, 138, 0.14)",
    orb: "rgba(95, 130, 138, 0.08)",
    watermark: "rgba(95, 130, 138, 0.14)",
    ruled: "rgba(31, 47, 56, 0.06)",
    pillBg: "#1F2F38",
    pillText: "#F8FBFB",
    icons: ["wave", "droplet", "compass", "horizon", "breathe"],
  },
  blushClay: {
    id: "blushClay",
    name: "Blush Clay",
    category: "light",
    layout: "editorial",
    desc: "Editorial · Gentle",
    swatches: ["#F6EEEC", "#3F2B2A", "#B27B78"],
    bg: "#F6EEEC",
    bgAlt: "#FBF5F4",
    card: "#FCF8F7",
    text: "#3F2B2A",
    textSoft: "rgba(63, 43, 42, 0.74)",
    accent1: "#B27B78",
    accent2: "#C59B82",
    line: "rgba(63, 43, 42, 0.15)",
    tagBg: "rgba(178, 123, 120, 0.14)",
    orb: "rgba(178, 123, 120, 0.08)",
    watermark: "rgba(178, 123, 120, 0.14)",
    ruled: "rgba(63, 43, 42, 0.06)",
    pillBg: "#3F2B2A",
    pillText: "#FCF8F7",
    icons: ["olive", "leaf", "sparkle", "candle", "sun"],
  },
  sunlitSand: {
    id: "sunlitSand",
    name: "Sunlit Sand",
    category: "light",
    layout: "journal",
    desc: "Ruled · Morning notes",
    swatches: ["#F6F0E4", "#3B3126", "#B88B4A"],
    bg: "#F6F0E4",
    bgAlt: "#FBF7EE",
    card: "#FCF9F2",
    text: "#3B3126",
    textSoft: "rgba(59, 49, 38, 0.74)",
    accent1: "#8C916C",
    accent2: "#B88B4A",
    line: "rgba(59, 49, 38, 0.15)",
    tagBg: "rgba(184, 139, 74, 0.14)",
    orb: "rgba(184, 139, 74, 0.08)",
    watermark: "rgba(184, 139, 74, 0.14)",
    ruled: "rgba(59, 49, 38, 0.06)",
    pillBg: "#3B3126",
    pillText: "#FCF9F2",
    icons: ["sun", "pen", "notebook", "horizon", "hourglass"],
  },
  matchaCream: {
    id: "matchaCream",
    name: "Matcha Cream",
    category: "light",
    layout: "framed",
    desc: "Soft card · Energy",
    swatches: ["#EEF2E6", "#253322", "#78905E"],
    bg: "#EEF2E6",
    bgAlt: "#F6F8F1",
    card: "#FAFBF7",
    text: "#253322",
    textSoft: "rgba(37, 51, 34, 0.74)",
    accent1: "#78905E",
    accent2: "#B8986E",
    line: "rgba(37, 51, 34, 0.15)",
    tagBg: "rgba(120, 144, 94, 0.14)",
    orb: "rgba(120, 144, 94, 0.08)",
    watermark: "rgba(120, 144, 94, 0.14)",
    ruled: "rgba(37, 51, 34, 0.06)",
    pillBg: "#253322",
    pillText: "#FAFBF7",
    icons: ["leaf", "droplet", "sun", "breathe", "olive"],
  },
  paperJournal: {
    id: "paperJournal",
    name: "Paper Journal",
    category: "light",
    layout: "journal",
    desc: "Ruled paper · Honest",
    swatches: ["#F9F6F0", "#262320", "#B08B5E"],
    bg: "#F9F6F0",
    bgAlt: "#F3EFE7",
    card: "#FCFBF7",
    text: "#262320",
    textSoft: "rgba(38, 35, 32, 0.72)",
    accent1: "#6E7478",
    accent2: "#B08B5E",
    line: "rgba(38, 35, 32, 0.14)",
    tagBg: "rgba(176, 139, 94, 0.14)",
    orb: "rgba(176, 139, 94, 0.07)",
    watermark: "rgba(176, 139, 94, 0.14)",
    ruled: "rgba(38, 35, 32, 0.06)",
    pillBg: "#262320",
    pillText: "#FCFBF7",
    icons: ["pen", "notebook", "compass", "hourglass", "sparkle"],
  },

  /* -------------------- 10 DARK MODE STYLES -------------------- */
  botanicalNight: {
    id: "botanicalNight",
    name: "Botanical Night",
    category: "dark",
    layout: "arch",
    desc: "Dark Sage arch · Calm",
    swatches: ["#131D17", "#E8EFE6", "#C98E72"],
    bg: "#131D17",
    bgAlt: "#18241D",
    card: "#1C2A22",
    text: "#E8EFE6",
    textSoft: "rgba(232, 239, 230, 0.74)",
    accent1: "#95B09A",
    accent2: "#C98E72",
    line: "rgba(232, 239, 230, 0.15)",
    tagBg: "rgba(149, 176, 154, 0.16)",
    orb: "rgba(149, 176, 154, 0.08)",
    watermark: "rgba(149, 176, 154, 0.12)",
    ruled: "rgba(232, 239, 230, 0.05)",
    pillBg: "#C98E72",
    pillText: "#131D17",
    icons: ["leaf", "breathe", "moon", "wave", "olive"],
  },
  midnightJournal: {
    id: "midnightJournal",
    name: "Midnight Journal",
    category: "dark",
    layout: "journal",
    desc: "Dark ruled · Evening",
    swatches: ["#181615", "#F2ECE1", "#C9A97E"],
    bg: "#181615",
    bgAlt: "#1E1B19",
    card: "#23201E",
    text: "#F2ECE1",
    textSoft: "rgba(242, 236, 225, 0.74)",
    accent1: "#94A68D",
    accent2: "#C9A97E",
    line: "rgba(242, 236, 225, 0.15)",
    tagBg: "rgba(201, 169, 126, 0.16)",
    orb: "rgba(201, 169, 126, 0.07)",
    watermark: "rgba(201, 169, 126, 0.12)",
    ruled: "rgba(242, 236, 225, 0.05)",
    pillBg: "#C9A97E",
    pillText: "#181615",
    icons: ["moon", "pen", "sparkle", "candle", "notebook"],
  },
  espressoNoir: {
    id: "espressoNoir",
    name: "Espresso Noir",
    category: "dark",
    layout: "editorial",
    desc: "Dark editorial · Rich",
    swatches: ["#1A1412", "#F3EAE0", "#C49B78"],
    bg: "#1A1412",
    bgAlt: "#211916",
    card: "#251C19",
    text: "#F3EAE0",
    textSoft: "rgba(243, 234, 224, 0.74)",
    accent1: "#A3A886",
    accent2: "#C49B78",
    line: "rgba(243, 234, 224, 0.15)",
    tagBg: "rgba(196, 155, 120, 0.16)",
    orb: "rgba(196, 155, 120, 0.07)",
    watermark: "rgba(196, 155, 120, 0.12)",
    ruled: "rgba(243, 234, 224, 0.05)",
    pillBg: "#C49B78",
    pillText: "#1A1412",
    icons: ["candle", "pen", "hourglass", "olive", "horizon"],
  },
  deepOcean: {
    id: "deepOcean",
    name: "Deep Ocean",
    category: "dark",
    layout: "framed",
    desc: "Dark card · Stillness",
    swatches: ["#111B24", "#EBF1F5", "#7DA8B0"],
    bg: "#111B24",
    bgAlt: "#15222E",
    card: "#192836",
    text: "#EBF1F5",
    textSoft: "rgba(235, 241, 245, 0.74)",
    accent1: "#7DA8B0",
    accent2: "#C8A882",
    line: "rgba(235, 241, 245, 0.15)",
    tagBg: "rgba(125, 168, 176, 0.16)",
    orb: "rgba(125, 168, 176, 0.08)",
    watermark: "rgba(125, 168, 176, 0.12)",
    ruled: "rgba(235, 241, 245, 0.05)",
    pillBg: "#7DA8B0",
    pillText: "#111B24",
    icons: ["wave", "droplet", "compass", "moon", "breathe"],
  },
  plumVelvet: {
    id: "plumVelvet",
    name: "Plum Velvet",
    category: "dark",
    layout: "arch",
    desc: "Dark arch · Restful",
    swatches: ["#1B1521", "#F2EDF5", "#A994C2"],
    bg: "#1B1521",
    bgAlt: "#221A2A",
    card: "#271E30",
    text: "#F2EDF5",
    textSoft: "rgba(242, 237, 245, 0.74)",
    accent1: "#A994C2",
    accent2: "#CFA0A8",
    line: "rgba(242, 237, 245, 0.15)",
    tagBg: "rgba(169, 148, 194, 0.16)",
    orb: "rgba(169, 148, 194, 0.08)",
    watermark: "rgba(169, 148, 194, 0.12)",
    ruled: "rgba(242, 237, 245, 0.05)",
    pillBg: "#CFA0A8",
    pillText: "#1B1521",
    icons: ["moon", "sparkle", "breathe", "candle", "wave"],
  },
  obsidianGold: {
    id: "obsidianGold",
    name: "Obsidian Gold",
    category: "dark",
    layout: "editorial",
    desc: "Editorial · Luxe",
    swatches: ["#121212", "#F4F1EA", "#C9A86A"],
    bg: "#121212",
    bgAlt: "#191919",
    card: "#1E1E1E",
    text: "#F4F1EA",
    textSoft: "rgba(244, 241, 234, 0.72)",
    accent1: "#C9A86A",
    accent2: "#A88B57",
    line: "rgba(244, 241, 234, 0.14)",
    tagBg: "rgba(201, 168, 106, 0.16)",
    orb: "rgba(201, 168, 106, 0.07)",
    watermark: "rgba(201, 168, 106, 0.12)",
    ruled: "rgba(244, 241, 234, 0.05)",
    pillBg: "#C9A86A",
    pillText: "#121212",
    icons: ["sparkle", "compass", "hourglass", "pen", "sun"],
  },
  charcoalSage: {
    id: "charcoalSage",
    name: "Charcoal Sage",
    category: "dark",
    layout: "framed",
    desc: "Clean card · Balanced",
    swatches: ["#1B1E1D", "#EEF2EE", "#8FA893"],
    bg: "#1B1E1D",
    bgAlt: "#212524",
    card: "#252A28",
    text: "#EEF2EE",
    textSoft: "rgba(238, 242, 238, 0.74)",
    accent1: "#8FA893",
    accent2: "#B5A996",
    line: "rgba(238, 242, 238, 0.14)",
    tagBg: "rgba(143, 168, 147, 0.16)",
    orb: "rgba(143, 168, 147, 0.08)",
    watermark: "rgba(143, 168, 147, 0.12)",
    ruled: "rgba(238, 242, 238, 0.05)",
    pillBg: "#8FA893",
    pillText: "#1B1E1D",
    icons: ["leaf", "notebook", "breathe", "hourglass", "olive"],
  },
  emberClay: {
    id: "emberClay",
    name: "Ember Clay",
    category: "dark",
    layout: "journal",
    desc: "Ruled · Warm night",
    swatches: ["#1F1715", "#F5ECE6", "#CE8268"],
    bg: "#1F1715",
    bgAlt: "#261C1A",
    card: "#2B201D",
    text: "#F5ECE6",
    textSoft: "rgba(245, 236, 230, 0.74)",
    accent1: "#CE8268",
    accent2: "#D4A373",
    line: "rgba(245, 236, 230, 0.15)",
    tagBg: "rgba(206, 130, 104, 0.16)",
    orb: "rgba(206, 130, 104, 0.08)",
    watermark: "rgba(206, 130, 104, 0.12)",
    ruled: "rgba(245, 236, 230, 0.05)",
    pillBg: "#CE8268",
    pillText: "#1F1715",
    icons: ["candle", "horizon", "pen", "sun", "olive"],
  },
  nordicSlate: {
    id: "nordicSlate",
    name: "Nordic Slate",
    category: "dark",
    layout: "framed",
    desc: "Dark card · Focus",
    swatches: ["#161B20", "#EDF2F6", "#859EB0"],
    bg: "#161B20",
    bgAlt: "#1C2329",
    card: "#202830",
    text: "#EDF2F6",
    textSoft: "rgba(237, 242, 246, 0.74)",
    accent1: "#859EB0",
    accent2: "#C2A689",
    line: "rgba(237, 242, 246, 0.15)",
    tagBg: "rgba(133, 158, 176, 0.16)",
    orb: "rgba(133, 158, 176, 0.08)",
    watermark: "rgba(133, 158, 176, 0.12)",
    ruled: "rgba(237, 242, 246, 0.05)",
    pillBg: "#EDF2F6",
    pillText: "#161B20",
    icons: ["compass", "orbit", "notebook", "wave", "droplet"],
  },
  forestEclipse: {
    id: "forestEclipse",
    name: "Forest Eclipse",
    category: "dark",
    layout: "arch",
    desc: "Deep pine arch",
    swatches: ["#0E1A16", "#EAF3EE", "#7FB098"],
    bg: "#0E1A16",
    bgAlt: "#13221D",
    card: "#172923",
    text: "#EAF3EE",
    textSoft: "rgba(234, 243, 238, 0.74)",
    accent1: "#7FB098",
    accent2: "#CBB07A",
    line: "rgba(234, 243, 238, 0.15)",
    tagBg: "rgba(127, 176, 152, 0.16)",
    orb: "rgba(127, 176, 152, 0.08)",
    watermark: "rgba(127, 176, 152, 0.12)",
    ruled: "rgba(234, 243, 238, 0.05)",
    pillBg: "#7FB098",
    pillText: "#0E1A16",
    icons: ["leaf", "olive", "breathe", "moon", "droplet"],
  },

  /* -------------------- 5 GRADIENT MODE STYLES -------------------- */
  gradientAurora: {
    id: "gradientAurora",
    name: "Midnight Aurora",
    category: "gradient",
    layout: "glass",
    desc: "Indigo · Glass card",
    swatches: ["#121733", "#4B447A", "#C8B6FF"],
    gradient: "linear-gradient(155deg, #0E1329 0%, #242654 52%, #131730 100%)",
    bg: "#121733",
    bgAlt: "#121733",
    card: "rgba(255, 255, 255, 0.08)",
    text: "#F7F5FC",
    textSoft: "rgba(247, 245, 252, 0.80)",
    accent1: "#C8B6FF",
    accent2: "#E2C6FF",
    line: "rgba(247, 245, 252, 0.22)",
    tagBg: "rgba(200, 182, 255, 0.16)",
    orb: "rgba(200, 182, 255, 0.12)",
    watermark: "rgba(200, 182, 255, 0.12)",
    ruled: "rgba(247, 245, 252, 0.06)",
    pillBg: "#F7F5FC",
    pillText: "#121733",
    icons: ["orbit", "sparkle", "moon", "compass", "wave"],
  },
  goldenHour: {
    id: "goldenHour",
    name: "Golden Hour",
    category: "gradient",
    layout: "glass",
    desc: "Amber glow · Warm",
    swatches: ["#2C1618", "#6B382E", "#E8BA88"],
    gradient: "linear-gradient(155deg, #2B1517 0%, #5B2E26 52%, #231214 100%)",
    bg: "#2B1517",
    bgAlt: "#2B1517",
    card: "rgba(255, 245, 235, 0.08)",
    text: "#FDF6EE",
    textSoft: "rgba(253, 246, 238, 0.80)",
    accent1: "#E8BA88",
    accent2: "#E09E8B",
    line: "rgba(253, 246, 238, 0.22)",
    tagBg: "rgba(232, 186, 136, 0.18)",
    orb: "rgba(232, 186, 136, 0.12)",
    watermark: "rgba(232, 186, 136, 0.12)",
    ruled: "rgba(253, 246, 238, 0.06)",
    pillBg: "#E8BA88",
    pillText: "#2B1517",
    icons: ["sun", "horizon", "candle", "olive", "sparkle"],
  },
  forestGlow: {
    id: "forestGlow",
    name: "Forest Glow",
    category: "gradient",
    layout: "glass",
    desc: "Emerald mist · Calm",
    swatches: ["#0C1C18", "#1F4237", "#9AD1B5"],
    gradient: "linear-gradient(155deg, #0C1C18 0%, #1C3E34 52%, #0F201E 100%)",
    bg: "#0C1C18",
    bgAlt: "#0C1C18",
    card: "rgba(235, 250, 242, 0.08)",
    text: "#EFF7F3",
    textSoft: "rgba(239, 247, 243, 0.80)",
    accent1: "#9AD1B5",
    accent2: "#D4B98A",
    line: "rgba(239, 247, 243, 0.20)",
    tagBg: "rgba(154, 209, 181, 0.16)",
    orb: "rgba(154, 209, 181, 0.11)",
    watermark: "rgba(154, 209, 181, 0.12)",
    ruled: "rgba(239, 247, 243, 0.06)",
    pillBg: "#9AD1B5",
    pillText: "#0C1C18",
    icons: ["leaf", "breathe", "droplet", "olive", "wave"],
  },
  sunsetDusk: {
    id: "sunsetDusk",
    name: "Sunset Dusk",
    category: "gradient",
    layout: "glass",
    desc: "Soft pastel · Airy",
    swatches: ["#F7EAE3", "#EFE2DC", "#B0726E"],
    gradient: "linear-gradient(155deg, #F8ECE5 0%, #EFE2DE 50%, #E7E4F0 100%)",
    bg: "#F8ECE5",
    bgAlt: "#F8ECE5",
    card: "rgba(255, 255, 255, 0.62)",
    text: "#35262B",
    textSoft: "rgba(53, 38, 43, 0.74)",
    accent1: "#B0726E",
    accent2: "#7C7294",
    line: "rgba(53, 38, 43, 0.16)",
    tagBg: "rgba(176, 114, 110, 0.14)",
    orb: "rgba(176, 114, 110, 0.10)",
    watermark: "rgba(176, 114, 110, 0.12)",
    ruled: "rgba(53, 38, 43, 0.06)",
    pillBg: "#35262B",
    pillText: "#FDF8F5",
    icons: ["horizon", "breathe", "sparkle", "sun", "leaf"],
  },
  oceanCalm: {
    id: "oceanCalm",
    name: "Ocean Calm",
    category: "gradient",
    layout: "glass",
    desc: "Deep sapphire · Clear",
    swatches: ["#0D192B", "#1E3C60", "#96C2DB"],
    gradient: "linear-gradient(155deg, #0D192B 0%, #1C3859 52%, #102033 100%)",
    bg: "#0D192B",
    bgAlt: "#0D192B",
    card: "rgba(240, 248, 255, 0.08)",
    text: "#F0F6FA",
    textSoft: "rgba(240, 246, 250, 0.80)",
    accent1: "#96C2DB",
    accent2: "#D8BC94",
    line: "rgba(240, 246, 250, 0.20)",
    tagBg: "rgba(150, 194, 219, 0.16)",
    orb: "rgba(150, 194, 219, 0.12)",
    watermark: "rgba(150, 194, 219, 0.12)",
    ruled: "rgba(240, 246, 250, 0.06)",
    pillBg: "#F0F6FA",
    pillText: "#0D192B",
    icons: ["wave", "droplet", "compass", "orbit", "moon"],
  },
};

/* ==========================================================================
   MINIMAL LINE-ART SVG LIBRARY (DYNAMICALLY STYLED TO MATCH ACTIVE THEME)
   ========================================================================== */

const SVG_SHAPES = {
  breathe: [
    { d: "M32 8 A24 24 0 1 0 32 56 A24 24 0 1 0 32 8 Z", c: "accent2", w: 1.6 },
    { d: "M32 16 A16 16 0 1 0 32 48 A16 16 0 1 0 32 16 Z", c: "accent1", w: 2 },
    { d: "M32 24 A8 8 0 1 0 32 40 A8 8 0 1 0 32 24 Z", c: "text", w: 2 },
  ],
  leaf: [
    { d: "M16 48 C16 24 30 14 50 14 C50 34 40 48 16 48 Z", c: "accent1", w: 2.1 },
    { d: "M14 50 L42 22", c: "text", w: 1.8 },
    { d: "M28 36 V26 M34 30 H44", c: "accent2", w: 1.6 },
  ],
  droplet: [
    { d: "M32 10 C42 25 48 33 48 41 A16 16 0 0 1 16 41 C16 33 22 25 32 10 Z", c: "accent1", w: 2.1 },
    { d: "M25 42 A7 7 0 0 0 32 48", c: "accent2", w: 1.8 },
  ],
  wave: [
    { d: "M8 24 Q20 14 32 24 T56 24", c: "accent1", w: 2.1 },
    { d: "M8 34 Q20 24 32 34 T56 34", c: "text", w: 2 },
    { d: "M8 44 Q20 34 32 44 T56 44", c: "accent2", w: 1.8 },
  ],
  horizon: [
    { d: "M6 42 H58", c: "text", w: 2 },
    { d: "M18 42 A14 14 0 0 1 46 42", c: "accent2", w: 2.1 },
    { d: "M32 14 V20 M16 22 L20 26 M48 22 L44 26", c: "accent1", w: 2 },
    { d: "M18 50 H46", c: "accent2", w: 1.6 },
  ],
  sun: [
    { d: "M32 21 A11 11 0 1 0 32 43 A11 11 0 1 0 32 21 Z", c: "accent2", w: 2.1 },
    { d: "M32 8 V14 M32 50 V56 M8 32 H14 M50 32 H56", c: "text", w: 1.9 },
    { d: "M15 15 L19 19 M45 45 L49 49 M49 15 L45 19 M19 45 L15 49", c: "accent1", w: 1.8 },
  ],
  olive: [
    { d: "M32 54 V12", c: "text", w: 2 },
    { d: "M32 42 C20 42 14 35 14 25 C24 25 30 31 32 42 Z", c: "accent1", w: 2 },
    { d: "M32 34 C44 34 50 27 50 17 C40 17 34 23 32 34 Z", c: "accent2", w: 2 },
  ],
  hourglass: [
    { d: "M18 10 H46 M18 54 H46", c: "text", w: 2.1 },
    { d: "M22 10 C22 24 32 28 32 32 C32 36 22 40 22 54", c: "text", w: 1.9 },
    { d: "M42 10 C42 24 32 28 32 32 C32 36 42 40 42 54", c: "text", w: 1.9 },
    { d: "M26 48 H38", c: "accent2", w: 2.1 },
  ],
  notebook: [
    { d: "M14 12 H50 V52 H14 Z", c: "text", w: 2 },
    { d: "M22 12 V52", c: "accent2", w: 1.8 },
    { d: "M28 24 H44 M28 32 H44 M28 40 H39", c: "accent1", w: 1.8 },
  ],
  moon: [
    { d: "M42 14 A19 19 0 1 0 50 44 A14 14 0 1 1 42 14 Z", c: "accent2", w: 2.1 },
    { d: "M46 18 V24 M43 21 H49", c: "accent1", w: 1.8 },
  ],
  pen: [
    { d: "M14 50 L22 24 L42 14 L50 22 L40 42 Z", c: "text", w: 2 },
    { d: "M14 50 L30 34", c: "accent2", w: 2 },
    { d: "M12 56 H52", c: "accent1", w: 1.8 },
  ],
  sparkle: [
    { d: "M32 8 C32 22 36 28 54 32 C36 36 32 42 32 56 C32 42 28 36 10 32 C28 28 32 22 32 8 Z", c: "accent2", w: 2 },
    { d: "M50 12 V18 M47 15 H53", c: "accent1", w: 1.8 },
  ],
  candle: [
    { d: "M24 28 H40 V54 H24 Z", c: "text", w: 2 },
    { d: "M32 10 C37 17 37 22 32 24 C27 22 27 17 32 10 Z", c: "accent2", w: 2 },
    { d: "M16 54 H48", c: "accent1", w: 1.8 },
  ],
  orbit: [
    { d: "M32 14 A18 18 0 1 0 32 50 A18 18 0 1 0 32 14 Z", c: "accent1", w: 1.8 },
    { d: "M10 38 C16 24 48 18 54 26 C58 32 42 46 14 42", c: "accent2", w: 2 },
    { d: "M32 28 A4 4 0 1 0 32 36 A4 4 0 1 0 32 28 Z", c: "text", w: 2 },
  ],
  compass: [
    { d: "M32 10 A22 22 0 1 0 32 54 A22 22 0 1 0 32 10 Z", c: "accent1", w: 1.8 },
    { d: "M32 18 L38 32 L32 46 L26 32 Z", c: "accent2", w: 2 },
    { d: "M32 28 A4 4 0 1 0 32 36 A4 4 0 1 0 32 28 Z", c: "text", w: 2 },
  ],
};

function renderSvgIcon(name, style, size = 96) {
  const shapes = SVG_SHAPES[name] || SVG_SHAPES.breathe;
  const paths = shapes
    .map(
      (p) =>
        `<path d="${p.d}" stroke="${style[p.c] || style.text}" stroke-width="${p.w}" stroke-linecap="round" stroke-linejoin="round" fill="none" />`
    )
    .join("");
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">${paths}</svg>`;
}

function renderActionSvg(type, style) {
  const c = style.text;
  const a = style.accent1;
  if (type === "save") {
    return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 4H18V20L12 15.5L6 20V4Z" stroke="${c}" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
  }
  if (type === "share") {
    return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 3L10 14M21 3L14 21L10 14L3 10L21 3Z" stroke="${c}" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
  }
  return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="8" r="4" stroke="${c}" stroke-width="1.8"/><path d="M3 20C3 16.5 6.1 14 10 14C13.9 14 17 16.5 17 20" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/><path d="M19 8V14M16 11H22" stroke="${a}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
}

/* ==========================================================================
   SCRIPT PARSER
   ========================================================================== */

function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function highlightFirstWord(text, accentClass) {
  const safe = escapeHtml(text.trim());
  const parts = safe.split(/\s+/);
  if (parts.length <= 1) return `<span class="${accentClass}">${safe}</span>`;
  return `<span class="${accentClass}">${parts[0]}</span> ${parts.slice(1).join(" ")}`;
}

function parseScriptToSlides(rawText) {
  const cleaned = rawText.replace(/\r\n/g, "\n").trim();
  if (!cleaned) return [];

  let blocks = cleaned.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  if (blocks.length === 1) {
    blocks = cleaned.split("\n").map((l) => l.trim()).filter(Boolean);
  }

  return blocks.map((block, index) => {
    const lines = block
      .split("\n")
      .map((l) => l.trim().replace(/^(\d+[\.\)]\s*|Slide\s*\d+\s*[:\-–—]\s*)/i, ""))
      .filter(Boolean);

    const firstLine = lines[0] || "";
    const restText = lines.slice(1).join(" ");
    const isFirst = index === 0;
    const isLast = index === blocks.length - 1 && blocks.length > 1;
    const isAltBg = index % 2 === 1;

    if (isFirst) {
      const cleanTitleLine = firstLine.replace(/^(Title\s*slide|Title)\s*[:\-–—]\s*/i, "");
      const [mainTitle, ...subParts] = cleanTitleLine.split(/\s+[—–-]\s+/);
      return {
        type: "cover",
        isAltBg,
        navTitle: `Cover · ${mainTitle.slice(0, 22)}`,
        title: mainTitle,
        subtitle: subParts.join(" — "),
        tagline: restText.replace(/^Tagline\s*[:\-–—]\s*/i, ""),
      };
    }

    const looksLikeCta =
      /^CTA\s*[:\-–—]/i.test(firstLine) ||
      (isLast && /(follow|save this|share|@resetinwords)/i.test(block));

    if (looksLikeCta) {
      const ctaClean = firstLine.replace(/^CTA\s*[:\-–—]\s*/i, "");
      return {
        type: "cta",
        isAltBg,
        navTitle: `${padNumber(index + 1)} · Closing CTA`,
        headline: restText ? ctaClean : "Reset your mind, in words.",
        ctaText: restText || ctaClean,
      };
    }

    const letterMatch = firstLine.match(/^([A-Z])\s*[—–-]\s*(.+)$/);
    const badge = letterMatch ? letterMatch[1] : padNumber(index);
    const headlineRaw = letterMatch ? letterMatch[2] : firstLine;
    const accentClass = index % 2 === 1 ? "accent-1" : "accent-2";

    return {
      type: "body",
      isAltBg,
      navTitle: `${padNumber(index + 1)} · ${headlineRaw.slice(0, 22)}`,
      badge,
      eyebrow: `STEP ${padNumber(index)}`,
      headlineHtml: highlightFirstWord(headlineRaw, accentClass),
      body: restText,
    };
  });
}

/* ==========================================================================
   STATE, DOM & SLIDE HTML BUILDER
   ========================================================================== */

let slides = [];
let currentSlideIndex = 0;
let activeStyleId = "sageBotanical";
let activeFilter = "all";
let isExporting = false;

const els = {
  filterTabs: document.getElementById("filter-tabs"),
  styleSelector: document.getElementById("style-selector"),
  activeStyleLabel: document.getElementById("active-style-label"),
  scriptInput: document.getElementById("script-input"),
  btnGenerate: document.getElementById("btn-generate"),
  btnLoadExample: document.getElementById("btn-load-example"),
  btnClear: document.getElementById("btn-clear"),
  previewViewport: document.getElementById("preview-viewport"),
  previewFrameShell: document.getElementById("preview-frame-shell"),
  previewMount: document.getElementById("preview-mount"),
  exportStage: document.getElementById("export-stage"),
  thumbnailStrip: document.getElementById("thumbnail-strip"),
  slideBadge: document.getElementById("current-slide-badge"),
  slideTitle: document.getElementById("current-slide-title"),
  exportStatus: document.getElementById("export-status"),
  btnPrev: document.getElementById("btn-prev"),
  btnNext: document.getElementById("btn-next"),
  btnReset: document.getElementById("btn-reset"),
  btnExportCurrent: document.getElementById("btn-export-current"),
  btnExportZip: document.getElementById("btn-export-zip"),
};

function padNumber(n) {
  return String(n).padStart(2, "0");
}

function getStyleVarsInline(style) {
  return [
    `--s-bg:${style.bg}`,
    `--s-bg-alt:${style.bgAlt}`,
    `--s-gradient:${style.gradient || style.bg}`,
    `--s-card:${style.card}`,
    `--s-text:${style.text}`,
    `--s-text-soft:${style.textSoft}`,
    `--s-accent1:${style.accent1}`,
    `--s-accent2:${style.accent2}`,
    `--s-line:${style.line}`,
    `--s-tag-bg:${style.tagBg}`,
    `--s-orb:${style.orb}`,
    `--s-watermark:${style.watermark}`,
    `--s-ruled:${style.ruled}`,
    `--s-pill-bg:${style.pillBg}`,
    `--s-pill-text:${style.pillText}`,
  ].join(";");
}

function buildSlideHTML(slide, index, total) {
  const style = STYLES[activeStyleId];
  const pageLabel = `${padNumber(index + 1)} / ${padNumber(total)}`;
  const isLast = index === total - 1;
  const iconName = style.icons[index % style.icons.length];

  const classes = ["slide"];
  if (style.category === "gradient") {
    classes.push("slide--gradient");
  } else if (slide.isAltBg) {
    classes.push("slide--alt");
  }
  if (style.layout === "journal") {
    classes.push("slide--journal");
  }

  const orbDecor =
    style.layout === "arch" || style.category === "gradient"
      ? `<div class="slide-orb slide-orb--top"></div><div class="slide-orb slide-orb--bottom"></div>`
      : "";

  const headerHTML = `
    <div class="slide-header">
      <span class="brand-wordmark">${BRAND.name}</span>
      <span class="slide-page-num">${pageLabel}</span>
    </div>`;

  const footerHTML = `
    <div class="slide-footer">
      <span class="footer-handle">${BRAND.handle}</span>
      ${
        isLast
          ? `<span class="footer-tag">DAILY RESET</span>`
          : `<span class="footer-swipe">${index === 0 ? "Swipe" : "Next"} <span>&#8594;</span></span>`
      }
    </div>`;

  let bodyHTML = "";

  if (slide.type === "cover") {
    const coverMod =
      style.layout === "arch"
        ? "cover-wrap--arch"
        : style.layout === "glass"
        ? "cover-wrap--glass"
        : style.layout === "framed"
        ? "cover-wrap--framed"
        : "";
    const titleClass =
      style.layout === "arch" || style.layout === "glass"
        ? "cover-title cover-title--sans"
        : "cover-title";

    bodyHTML = `
      <div class="cover-wrap ${coverMod}">
        <div style="margin-bottom:26px;">${renderSvgIcon(iconName, style, 108)}</div>
        <span class="pill-tag">MINDFUL LIVING</span>
        <h1 class="${titleClass}">${escapeHtml(slide.title)}</h1>
        ${slide.subtitle ? `<p class="cover-subtitle">${escapeHtml(slide.subtitle)}</p>` : ""}
        ${slide.tagline ? `<p class="cover-tagline">“${escapeHtml(slide.tagline)}”</p>` : ""}
      </div>`;
  } else if (slide.type === "cta") {
    bodyHTML = `
      <div class="closing-card">
        <div>${renderSvgIcon(iconName, style, 104)}</div>
        <span class="eyebrow" style="margin-top:24px;">YOUR DAILY PRACTICE</span>
        <h2 class="closing-headline">${escapeHtml(slide.headline)}</h2>
        <p class="closing-cta-text">${escapeHtml(slide.ctaText)}</p>
        <div class="closing-pill">${BRAND.handle}</div>
        <div class="closing-actions">
          <div class="closing-action">${renderActionSvg("save", style)}<span>Save</span></div>
          <div class="closing-action">${renderActionSvg("share", style)}<span>Share</span></div>
          <div class="closing-action">${renderActionSvg("follow", style)}<span>Follow</span></div>
        </div>
      </div>`;
  } else {
    // Middle content slide — dispatches to active style's distinct layout
    if (style.layout === "arch") {
      bodyHTML = `
        <div class="body-arch">
          <div class="arch-panel">
            <div>${renderSvgIcon(iconName, style, 104)}</div>
            <span class="pill-tag">${slide.eyebrow}</span>
            <h2 class="arch-headline">${slide.headlineHtml}</h2>
            ${slide.body ? `<span class="hairline-short"></span><p class="body-copy">${escapeHtml(slide.body)}</p>` : ""}
          </div>
        </div>`;
    } else if (style.layout === "editorial") {
      bodyHTML = `
        <div class="body-editorial">
          <div class="watermark-mark">${escapeHtml(slide.badge)}</div>
          <div class="editorial-top">
            <span class="eyebrow">${slide.eyebrow}</span>
            <div>${renderSvgIcon(iconName, style, 94)}</div>
          </div>
          <h2 class="editorial-headline">${slide.headlineHtml}</h2>
          ${slide.body ? `<div class="editorial-rule-box"><p class="body-copy">${escapeHtml(slide.body)}</p></div>` : ""}
        </div>`;
    } else if (style.layout === "journal") {
      bodyHTML = `
        <div class="body-journal">
          <div>${renderSvgIcon(iconName, style, 102)}</div>
          <div class="journal-divider"></div>
          <span class="eyebrow eyebrow--a2">${slide.eyebrow}</span>
          <h2 class="journal-headline">${slide.headlineHtml}</h2>
          ${slide.body ? `<p class="body-copy journal-copy">${escapeHtml(slide.body)}</p>` : ""}
        </div>`;
    } else if (style.layout === "framed") {
      bodyHTML = `
        <div class="body-framed">
          <div class="framed-card">
            <div class="framed-top">
              <span class="pill-tag">${slide.eyebrow}</span>
              <div>${renderSvgIcon(iconName, style, 88)}</div>
            </div>
            <div class="framed-divider"></div>
            <h2 class="framed-headline">${slide.headlineHtml}</h2>
            ${slide.body ? `<p class="body-copy">${escapeHtml(slide.body)}</p>` : ""}
          </div>
        </div>`;
    } else {
      // Glass / Gradient layout
      bodyHTML = `
        <div class="body-glass">
          <div class="glass-card">
            <div>${renderSvgIcon(iconName, style, 102)}</div>
            <span class="pill-tag">${slide.eyebrow}</span>
            <h2 class="glass-headline">${slide.headlineHtml}</h2>
            ${slide.body ? `<span class="hairline-short"></span><p class="body-copy">${escapeHtml(slide.body)}</p>` : ""}
          </div>
        </div>`;
    }
  }

  return `
    <article class="${classes.join(" ")}" style="${getStyleVarsInline(style)}">
      ${orbDecor}
      ${headerHTML}
      ${bodyHTML}
      ${footerHTML}
    </article>`;
}

/* ==========================================================================
   STYLE SELECTOR, PREVIEW & THUMBNAILS
   ========================================================================== */

function renderStyleSelector() {
  const list = Object.values(STYLES).filter(
    (s) => activeFilter === "all" || s.category === activeFilter
  );

  els.styleSelector.innerHTML = list
    .map(
      (s) => `
      <button type="button" class="style-card ${
        s.id === activeStyleId ? "is-selected" : ""
      }" data-style-id="${s.id}">
        <div class="style-card-top">
          <div class="style-swatches">
            ${s.swatches.map((hex) => `<span class="swatch" style="background:${hex}"></span>`).join("")}
          </div>
          <span class="mode-badge">${s.category}</span>
        </div>
        <span class="style-card-name">${s.name}</span>
        <span class="style-card-desc">${s.desc}</span>
      </button>`
    )
    .join("");

  els.styleSelector.querySelectorAll(".style-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeStyleId = btn.dataset.styleId;
      localStorage.setItem(BRAND.storageStyle, activeStyleId);
      els.activeStyleLabel.textContent = STYLES[activeStyleId].name;
      renderStyleSelector();
      renderThumbnailStrip();
      renderActiveSlide();
      els.exportStatus.textContent = `Style: ${STYLES[activeStyleId].name}`;
    });
  });
}

function updatePreviewScale() {
  const rect = els.previewViewport.getBoundingClientRect();
  const scale = Math.min(
    Math.max(220, rect.width - 16) / BRAND.width,
    Math.max(280, rect.height - 16) / BRAND.height
  );

  els.previewFrameShell.style.width = `${Math.round(BRAND.width * scale)}px`;
  els.previewFrameShell.style.height = `${Math.round(BRAND.height * scale)}px`;
  els.previewMount.style.transform = `scale(${scale})`;
}

function renderActiveSlide() {
  if (!slides.length) {
    els.previewMount.innerHTML = "";
    els.slideBadge.textContent = "00 / 00";
    els.slideTitle.textContent = "Paste a script to generate";
    els.btnPrev.disabled = true;
    els.btnNext.disabled = true;
    return;
  }

  const total = slides.length;
  const slide = slides[currentSlideIndex];

  els.previewMount.innerHTML = buildSlideHTML(slide, currentSlideIndex, total);
  els.slideBadge.textContent = `${padNumber(currentSlideIndex + 1)} / ${padNumber(total)}`;
  els.slideTitle.textContent = slide.navTitle;
  els.btnPrev.disabled = currentSlideIndex === 0;
  els.btnNext.disabled = currentSlideIndex === total - 1;

  els.thumbnailStrip.querySelectorAll(".thumb-btn").forEach((btn, idx) => {
    btn.classList.toggle("is-active", idx === currentSlideIndex);
  });

  updatePreviewScale();
}

function renderThumbnailStrip() {
  if (!slides.length) {
    els.thumbnailStrip.innerHTML = "";
    return;
  }

  const total = slides.length;
  const thumbScale = 72 / BRAND.width;

  els.thumbnailStrip.innerHTML = slides
    .map(
      (slide, idx) => `
      <button type="button" class="thumb-btn ${idx === currentSlideIndex ? "is-active" : ""}" data-thumb-index="${idx}">
        <div class="thumb-canvas-scaler" style="transform: scale(${thumbScale});">
          ${buildSlideHTML(slide, idx, total)}
        </div>
        <span class="thumb-index">${padNumber(idx + 1)}</span>
      </button>`
    )
    .join("");

  els.thumbnailStrip.querySelectorAll(".thumb-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentSlideIndex = Number(btn.dataset.thumbIndex);
      renderActiveSlide();
    });
  });
}

function generateFromScriptBox() {
  const raw = els.scriptInput.value;
  localStorage.setItem(BRAND.storageScript, raw);
  slides = parseScriptToSlides(raw);
  currentSlideIndex = 0;
  renderThumbnailStrip();
  renderActiveSlide();
  els.exportStatus.textContent = slides.length
    ? `Generated ${slides.length} slides · ${STYLES[activeStyleId].name}`
    : "Paste a script to generate slides";
}

/* ==========================================================================
   EXACT 1080 × 1350 PNG & ZIP EXPORT
   ========================================================================== */

function setExportDisabled(disabled) {
  isExporting = disabled;
  els.btnExportCurrent.disabled = disabled;
  els.btnExportZip.disabled = disabled;
  els.btnReset.disabled = disabled;
  els.btnGenerate.disabled = disabled;
}

async function waitForAssetsAndPaint() {
  if (document.fonts && document.fonts.ready) await document.fonts.ready;
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
}

async function renderSlideToBlob(slideIndex) {
  els.exportStage.innerHTML = buildSlideHTML(slides[slideIndex], slideIndex, slides.length);
  const slideEl = els.exportStage.querySelector(".slide");
  await waitForAssetsAndPaint();

  const canvas = await window.html2canvas(slideEl, {
    width: BRAND.width,
    height: BRAND.height,
    windowWidth: BRAND.width,
    windowHeight: BRAND.height,
    scale: 1,
    useCORS: true,
    allowTaint: false,
    backgroundColor: null,
    scrollX: 0,
    scrollY: 0,
    logging: false,
  });

  els.exportStage.innerHTML = "";
  return new Promise((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("PNG export failed"))), "image/png", 1.0);
  });
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

async function handleExportCurrent() {
  if (isExporting || !slides.length) return;
  try {
    setExportDisabled(true);
    const num = padNumber(currentSlideIndex + 1);
    const filename = `${BRAND.exportPrefix}-${activeStyleId}-${num}.png`;
    els.exportStatus.textContent = `Rendering slide ${num} at 1080 × 1350…`;
    const blob = await renderSlideToBlob(currentSlideIndex);
    triggerDownload(blob, filename);
    els.exportStatus.textContent = `Exported ${filename}`;
  } catch (err) {
    console.error(err);
    els.exportStatus.textContent = "Export failed. Check console.";
  } finally {
    setExportDisabled(false);
  }
}

async function handleExportZip() {
  if (isExporting || !slides.length) return;
  try {
    setExportDisabled(true);
    const zip = new window.JSZip();
    for (let i = 0; i < slides.length; i += 1) {
      const num = padNumber(i + 1);
      els.exportStatus.textContent = `Rendering slide ${num} of ${padNumber(slides.length)}…`;
      const blob = await renderSlideToBlob(i);
      zip.file(`${BRAND.exportPrefix}-${num}.png`, blob);
    }
    els.exportStatus.textContent = "Packaging ZIP…";
    const zipBlob = await zip.generateAsync({ type: "blob" });
    triggerDownload(zipBlob, `resetinwords-${activeStyleId}-carousel.zip`);
    els.exportStatus.textContent = `Exported all ${slides.length} slides as ZIP`;
  } catch (err) {
    console.error(err);
    els.exportStatus.textContent = "ZIP export failed. Check console.";
  } finally {
    setExportDisabled(false);
  }
}

/* ==========================================================================
   INIT
   ========================================================================== */

function bindEvents() {
  els.filterTabs.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeFilter = tab.dataset.filter;
      els.filterTabs.querySelectorAll(".filter-tab").forEach((t) =>
        t.classList.toggle("is-active", t === tab)
      );
      renderStyleSelector();
    });
  });

  els.btnGenerate.addEventListener("click", generateFromScriptBox);

  els.btnLoadExample.addEventListener("click", () => {
    els.scriptInput.value = EXAMPLE_SCRIPT;
    generateFromScriptBox();
  });

  els.btnClear.addEventListener("click", () => {
    els.scriptInput.value = "";
    generateFromScriptBox();
    els.scriptInput.focus();
  });

  els.btnPrev.addEventListener("click", () => {
    if (currentSlideIndex > 0) {
      currentSlideIndex -= 1;
      renderActiveSlide();
    }
  });

  els.btnNext.addEventListener("click", () => {
    if (currentSlideIndex < slides.length - 1) {
      currentSlideIndex += 1;
      renderActiveSlide();
    }
  });

  els.btnReset.addEventListener("click", () => {
    currentSlideIndex = 0;
    renderActiveSlide();
  });

  els.btnExportCurrent.addEventListener("click", handleExportCurrent);
  els.btnExportZip.addEventListener("click", handleExportZip);

  new ResizeObserver(() => updatePreviewScale()).observe(els.previewViewport);
}

async function init() {
  const savedStyle = localStorage.getItem(BRAND.storageStyle);
  if (savedStyle && STYLES[savedStyle]) activeStyleId = savedStyle;
  els.activeStyleLabel.textContent = STYLES[activeStyleId].name;

  bindEvents();
  renderStyleSelector();

  const savedScript = localStorage.getItem(BRAND.storageScript);
  els.scriptInput.value = savedScript || EXAMPLE_SCRIPT;
  generateFromScriptBox();

  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
    updatePreviewScale();
  }
}

document.addEventListener("DOMContentLoaded", init);
export const NIGHT_ONE_BLOCKS = [
  {
    id: "ny_fire_eyewitness",
    category: "Primary Source",
    allegiance: "neutral",
    veracity: "verified",
    omissionPenalty: {
      veracityDelta: -8,
      allegianceDelta: 0,
      heatDelta: 0,
      note: "Omitting verified eyewitness testimony weakens public trust (-8 Veracity).",
    },
    scholarMeta: {
      sourceType: "Primary Source (Eyewitness Account)",
      citation: "Primary Source Placeholder — Eyewitness Letter on the Great Fire of New York (Sept. 1776).",
      secondaryTieIn:
        "Illustrates how factual reporting during wartime competed against faster, emotionally charged partisan narratives.",
      designRationale:
        "Takes 6 grid cells (2×3) in full form, forcing players to sacrifice front-page real estate to preserve high Veracity.",
    },
    variants: {
      unvarnished: {
        label: "Full Testimony",
        headline: "THE WIND CLAIMED TRINITY",
        excerpt: "“The gale shifted south-east; no hand could halt the sparks leaping from Whitehall Slip.”",
        width: 2,
        height: 3,
        veracityDelta: +15,
        allegianceDelta: 0,
        heatDelta: +5,
      },
      softened: {
        label: "Brief Notice",
        headline: "FIRE NEAR WHITEHALL",
        excerpt: "“Several blocks of timber houses were lost last evening to high harbor winds.”",
        width: 2,
        height: 2,
        veracityDelta: +5,
        allegianceDelta: 0,
        heatDelta: 0,
      },
    },
  },
  {
    id: "redcoat_rumor_01",
    category: "Tavern Dispatch",
    allegiance: "patriot",
    veracity: "rumor",
    omissionPenalty: {
      veracityDelta: +4,
      allegianceDelta: 0,
      heatDelta: 0,
      note: "Spiking an unverified tavern rumor earns quiet credibility (+4 Veracity).",
    },
    scholarMeta: {
      sourceType: "Secondary Article Concept (Propaganda & Rumor)",
      citation: "Secondary Article Placeholder — Revolutionary Print Culture & Public Mobilization.",
      secondaryTieIn:
        "Models how unverified rumors spread through taverns and print accelerated Patriot solidarity even when accuracy was uncertain.",
      designRationale:
        "Grants a fast +20 Patriot swing at the cost of -15 Veracity and +25 Heat, testing whether players trade truth for mobilization.",
    },
    variants: {
      unvarnished: {
        label: "Fiery Accusation",
        headline: "GARRISON LOOTS THE ASHES!",
        excerpt: "“Men at Fraunces swear regulars barred citizens from buckets while emptying cellars.”",
        width: 2,
        height: 2,
        veracityDelta: -15,
        allegianceDelta: +20,
        heatDelta: +25,
      },
      softened: {
        label: "Guarded Whisper",
        headline: "ORDER QUESTIONED IN WARDS",
        excerpt: "“Residents express unease at the slow arrival of garrison patrols during the blaze.”",
        width: 2,
        height: 1,
        veracityDelta: -5,
        allegianceDelta: +8,
        heatDelta: +8,
      },
    },
  },
  {
    id: "howe_arson_decree",
    category: "Crown Order",
    allegiance: "loyalist",
    veracity: "official",
    omissionPenalty: {
      veracityDelta: 0,
      allegianceDelta: +6,
      heatDelta: +18,
      note: "Ignoring Gen. Howe's mandatory proclamation draws patrol suspicion (+18 Heat).",
    },
    scholarMeta: {
      sourceType: "Primary Source (British Martial Proclamation)",
      citation: "Howe, William. Proclamations to the Inhabitants of New York (Autumn 1776).",
      secondaryTieIn:
        "Demonstrates how occupied-city printers faced coercive censorship, shaping compliance and covert resistance.",
      designRationale:
        "Its wide 4×1 banner footprint encourages players to either surrender the top lead slot or bury it in Row 6 for 0.5× impact.",
    },
    variants: {
      unvarnished: {
        label: "Royal Proclamation",
        headline: "REBEL INCENDIARIES BLAMED",
        excerpt: "“By Order of Gen. Howe: All loyal subjects must report rebel agents seen with sulfur.”",
        width: 4,
        height: 1,
        veracityDelta: -10,
        allegianceDelta: -20,
        heatDelta: -15,
      },
      softened: {
        label: "Trimmed Edict",
        headline: "GARRISON CURFEW NOTICE",
        excerpt: "“Commanding officers remind citizens that all lanterns must be doused by nine.”",
        width: 2,
        height: 1,
        veracityDelta: 0,
        allegianceDelta: -8,
        heatDelta: -5,
      },
    },
  },
];
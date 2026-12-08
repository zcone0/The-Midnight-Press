export const NIGHT_ONE_BLOCKS = [
  {
    id: "ny_fire_eyewitness",
    category: "Primary Source",
    allegiance: "neutral", // "patriot" | "loyalist" | "neutral"
    veracity: "verified",  // "verified" | "rumor" | "official"
    variants: {
      unvarnished: {
        label: "Full Testimony",
        headline: "THE WIND CLAIMED TRINITY",
        excerpt: "“The gale shifted south-east; no hand could halt the sparks leaping from Whitehall Slip.”",
        width: 2,  // Takes 2 columns on the 4x6 grid
        height: 3, // Takes 3 rows on the 4x6 grid
        veracityDelta: +15,
        allegianceDelta: 0, // Neutral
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
    variants: {
      unvarnished: {
        label: "Fiery Accusation",
        headline: "GARRISON LOOTS THE ASHES!",
        excerpt: "“Men at Fraunces swear regulars barred citizens from buckets while emptying cellars.”",
        width: 2,
        height: 2,
        veracityDelta: -15,
        allegianceDelta: +20, // Strong Patriot lean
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
    variants: {
      unvarnished: {
        label: "Royal Proclamation",
        headline: "REBEL INCENDIARIES BLAMED",
        excerpt: "“By Order of Gen. Howe: All loyal subjects must report rebel agents seen with sulfur.”",
        width: 4, // Full-width banner (4x1)
        height: 1,
        veracityDelta: -10,
        allegianceDelta: -20, // Strong Loyalist lean
        heatDelta: -15,       // Lowers suspicion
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
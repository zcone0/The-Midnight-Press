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
      note: "Omitting eyewitness accounts of the fire weakens public trust (-8 Veracity).",
    },
    scholarMeta: {
      sourceType: "Primary Source (1776 New York Fire Accounts)",
      citation:
        "Force, Peter, ed. American Archives: Fifth Series, vol. 2 (1851), pp. 462–463; David Grim's account of the 1776 New York Fire.",
      secondaryTieIn:
        "Reflects how eyewitnesses documented wind direction, broken fire pumps, and chaos near Whitehall Slip while competing factions rushed to assign political blame.",
      designRationale:
        "Occupies 6 cells (2×3) in full form, forcing players to give up valuable broadsheet space to preserve high Veracity.",
    },
    variants: {
      unvarnished: {
        label: "Full Eyewitness Report",
        headline: "GALE DRIVES FLAMES PAST TRINITY",
        excerpt:
          "Starting near Whitehall Slip after midnight, high harbor winds carried sparks north as broken pumps slowed every bucket line.",
        width: 2,
        height: 3,
        veracityDelta: +15,
        allegianceDelta: 0,
        heatDelta: +5,
      },
      softened: {
        label: "Brief Notice",
        headline: "FIRE NEAR WHITEHALL SLIP",
        excerpt:
          "Timber dwellings along Broadway and the west wards suffered severe damage before morning winds eased.",
        width: 2,
        height: 2,
        veracityDelta: +6,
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
      note: "Holding back an unverified waterfront rumor quietly boosts credibility (+4 Veracity).",
    },
    scholarMeta: {
      sourceType: "Secondary Article Concept (Revolutionary Rumor & Networks)",
      citation:
        "Adelman, Joseph M. \"'A Constitutional Conveyance of Intelligence, Public and Private': The Post Office, the Business of Printing, and the American Revolution.\" Enterprise & Society, vol. 11, no. 4, Dec. 2010, pp. 709–752.",
      secondaryTieIn:
        "Illustrates how colonial printers navigated oral tavern rumors and partisan intelligence networks while weighing political influence against commercial survival.",
      designRationale:
        "Delivers a fast +20 Patriot swing at the cost of -15 Veracity and +24 Heat, testing whether players trade accuracy for outrage.",
    },
    variants: {
      unvarnished: {
        label: "Fiery Accusation",
        headline: "GARRISON LOOTS THE BURNING WARDS!",
        excerpt:
          "Patrons near the docks swear armed patrols blocked residents from saving goods while emptying unburned cellars.",
        width: 2,
        height: 3,
        veracityDelta: -15,
        allegianceDelta: +20,
        heatDelta: +24,
      },
      softened: {
        label: "Guarded Whisper",
        headline: "DISORDER REPORTED IN FIRE WARDS",
        excerpt:
          "Merchants voice unease over scattered plundering during the confusion along the lower streets.",
        width: 2,
        height: 2,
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
      note: "Omitting General Howe's official fire notice draws garrison suspicion (+18 Heat).",
    },
    scholarMeta: {
      sourceType: "Primary Source (British Garrison Correspondence)",
      citation:
        "Howe, William. Dispatch to Lord George Germain, York-Island, 23 Sept. 1776, in Peter Force, ed., American Archives: Fifth Series, vol. 2 (1851), pp. 462–463.",
      secondaryTieIn:
        "Demonstrates how British authorities immediately blamed revolutionary saboteurs to tighten military control over occupied Manhattan.",
      designRationale:
        "Its 4×1 banner footprint encourages players to either surrender the top lead row or bury it at the bottom for 0.5× weight.",
    },
    variants: {
      unvarnished: {
        label: "Royal Proclamation",
        headline: "REBEL INCENDIARIES BLAMED FOR BLAZE",
        excerpt:
          "By Garrison Order: Citizens must immediately report any suspected rebel agents found near the ruins after dark.",
        width: 4,
        height: 1,
        veracityDelta: -10,
        allegianceDelta: -20,
        heatDelta: -16,
      },
      softened: {
        label: "Trimmed Notice",
        headline: "GARRISON CURFEW & WATCH ORDER",
        excerpt:
          "Commanding officers remind householders that evening patrols will question anyone abroad past curfew.",
        width: 2,
        height: 1,
        veracityDelta: 0,
        allegianceDelta: -8,
        heatDelta: -6,
      },
    },
  },
  {
    id: "tryon_ruin_tally",
    category: "Primary Source",
    allegiance: "loyalist",
    veracity: "verified",
    omissionPenalty: {
      veracityDelta: -6,
      allegianceDelta: +4,
      heatDelta: +4,
      note: "Skipping the verified housing tally hides the civilian toll on displaced families (-6 Veracity).",
    },
    scholarMeta: {
      sourceType: "Primary Source (Governor's & Civic Relief Reports)",
      citation:
        "Tryon, William. Dispatch to Lord George Germain, New York, 24 Sept. 1776, in Peter Force, ed., American Archives: Fifth Series, vol. 2 (1851), pp. 493–494.",
      secondaryTieIn:
        "Captures how nearly a sixth to a quarter of New York's buildings burned, leaving hundreds of loyalist and neutral families destitute while straining British occupation quarters.",
      designRationale:
        "Pairs high Veracity with a mild Loyalist lean, showing players that factual reporting does not always align neatly with one faction.",
    },
    variants: {
      unvarnished: {
        label: "Full Damage Ledger",
        headline: "FIVE HUNDRED HOMES REDUCED TO ASH",
        excerpt:
          "Ward counts confirm nearly a fifth of the city lies ruined, leaving hundreds of families pleading for garrison shelter.",
        width: 2,
        height: 3,
        veracityDelta: +14,
        allegianceDelta: -10,
        heatDelta: -6,
      },
      softened: {
        label: "Relief Appeal",
        headline: "VESTRY COLLECTS BLANKETS FOR POOR",
        excerpt:
          "Church wardens request spare coats and bread for families burned out near Broad Street.",
        width: 2,
        height: 2,
        veracityDelta: +6,
        allegianceDelta: -4,
        heatDelta: -2,
      },
    },
  },
];
export function resolveEnding(stats, editionHistory) {
  const buriedCount = editionHistory.filter((ed) => ed.buriedCrownOrder).length;

  if (stats.heat >= 100) {
    return {
      id: "raid_martyrdom",
      badge: "Press Seized — Martial Raid",
      title: "The Smashed Chase",
      epilogue:
        "Before dawn, redcoat boots splintered the cellar door on Hanover Square. Your wooden press was thrown into the East River—yet crumpled copies of your final broadsheet passed hand-to-hand from Manhattan to New Jersey all winter.",
      historicalNote:
        "Like real Revolutionary printers whose shops were raided by opposing factions, your ink outlived the physical press.",
    };
  }

  if (buriedCount >= 2 && stats.allegiance >= 10) {
    return {
      id: "footnote_smuggler",
      badge: "Covert Resistance Ending",
      title: "The Footnote Smuggler",
      epilogue:
        "Every royal inspector checked your broadsheet and found His Majesty's decrees printed in black and white—neatly tucked into the bottom margin while rebellious truth commanded the top fold. Your cellar survived the entire occupation.",
      historicalNote:
        "Demonstrates how layout hierarchy and spatial placement let printers signal dissent under strict censorship.",
    };
  }

  if (stats.allegiance >= 25 && stats.veracity < 50) {
    return {
      id: "patriot_firebrand",
      badge: "Patriot Propaganda Ending",
      title: "The Whispering Firebrand",
      epilogue:
        "Your broadsheets set Manhattan's taverns ablaze with fury and rumor. Even when eyewitnesses questioned your facts, your headlines unified fearful colonists—proving outrage traveled faster than verification.",
      historicalNote:
        "Reflects how partisan rumors and emotional framing mobilized Revolutionary unity even at the expense of strict accuracy.",
    };
  }

  if (stats.allegiance >= 25 && stats.veracity >= 50) {
    return {
      id: "revolutionary_chronicler",
      badge: "Patriot Truth Ending",
      title: "The Revolutionary Chronicler",
      epilogue:
        "Refusing cheap rumors, you anchored the Patriot cause in verifiable testimony and sober casualty ledgers. Readers trusted your midnight imprint precisely because you dared to print hard truths alongside hope.",
      historicalNote:
        "Argues that credibility and documented primary testimony built durable civic legitimacy for independence.",
    };
  }

  if (stats.allegiance <= -25) {
    return {
      id: "crown_apologist",
      badge: "Loyalist Press Ending",
      title: "The King’s Shadow",
      epilogue:
        "By elevating General Howe's proclamations above the fold, your press secured steady paper rations and military protection—becoming an anchor of Loyalist New York, though old neighbors crossed the street when you passed.",
      historicalNote:
        "Mirrors Loyalist editors like James Rivington, who balanced commercial survival, royal patronage, and bitter local backlash.",
    };
  }

  return {
    id: "impartial_press",
    badge: "Balanced Press Ending",
    title: "The Impartial Press",
    epilogue:
      "You printed Loyalist petitions beside Patriot testimony and refused to hide inconvenient facts. Neither the King's Marshal nor the Sons of Liberty called you a friend—yet historians a century later relied on your pages most of all.",
    historicalNote:
      "Illustrates the precarious position of printers who championed an open press during a polarized civil war.",
  };
}
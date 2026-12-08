export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

// Determines editorial prominence based on where the clipping sits vertically
export function getZoneInfo(row) {
  if (row <= 1) return { factor: 1.5, label: "Lead Story (1.5×)" };
  if (row <= 3) return { factor: 1.0, label: "Mid-Page (1.0×)" };
  return { factor: 0.5, label: "Buried (0.5×)" };
}

export function calculateEditionImpact(allBlocks, placedBlocks, variantsMap) {
  let veracityDelta = 0;
  let allegianceDelta = 0;
  let heatDelta = 0;
  let buriedCrownOrder = false;

  const placedIds = new Set();
  const placementLog = [];

  // 1. Score every clipping placed on the 4x6 broadsheet
  for (const item of placedBlocks) {
    placedIds.add(item.id);
    const variant = item.block.variants[variantsMap[item.id]];
    const zone = getZoneInfo(item.row);

    const vGain = Math.round(variant.veracityDelta * zone.factor);
    const aGain = Math.round(variant.allegianceDelta * zone.factor);
    const hGain = Math.round(variant.heatDelta * zone.factor);

    veracityDelta += vGain;
    allegianceDelta += aGain;
    heatDelta += hGain;

    if (item.block.category === "Crown Order" && item.row >= 4) {
      buriedCrownOrder = true;
    }

    placementLog.push({
      id: item.id,
      headline: variant.headline,
      zoneLabel: zone.label,
    });
  }

  // 2. Apply omission penalties/bonuses for clippings left unprinted in the tray
  const omissionNotes = [];
  for (const block of allBlocks) {
    if (!placedIds.has(block.id) && block.omissionPenalty) {
      veracityDelta += block.omissionPenalty.veracityDelta;
      allegianceDelta += block.omissionPenalty.allegianceDelta;
      heatDelta += block.omissionPenalty.heatDelta;
      omissionNotes.push(block.omissionPenalty.note);
    }
  }

  return {
    veracityDelta,
    allegianceDelta,
    heatDelta,
    buriedCrownOrder,
    placementLog,
    omissionNotes,
  };
}

export function projectStats(baseStats, impact) {
  return {
    veracity: clamp(baseStats.veracity + impact.veracityDelta, 0, 100),
    allegiance: clamp(baseStats.allegiance + impact.allegianceDelta, -100, 100),
    heat: clamp(baseStats.heat + impact.heatDelta, 0, 100),
  };
}

// Emergent nickname earned solely through the player's editorial decisions
export function derivePrinterTrait(stats, buriedCrownOrder) {
  if (stats.heat >= 85) {
    return {
      title: "The Marked Cellar",
      summary: "Redcoat patrols are circling Hanover Square. One loud issue could bring the raid.",
    };
  }
  if (buriedCrownOrder && stats.allegiance >= 10) {
    return {
      title: "The Footnote Smuggler",
      summary: "Obeys royal decrees on paper while burying them beneath quiet colonial dissent.",
    };
  }
  if (stats.allegiance >= 20 && stats.veracity < 45) {
    return {
      title: "The Whispering Firebrand",
      summary: "Fuels rebellion with fiery rumors—potent in the taverns, loose with the facts.",
    };
  }
  if (stats.allegiance >= 20 && stats.veracity >= 45) {
    return {
      title: "The Revolutionary Chronicler",
      summary: "Builds the Patriot cause on documented testimony that holds up in daylight.",
    };
  }
  if (stats.allegiance <= -20) {
    return {
      title: "The King's Shadow",
      summary: "Wins garrison protection by amplifying Crown decrees across occupied Manhattan.",
    };
  }
  if (stats.veracity >= 60) {
    return {
      title: "The Impartial Press",
      summary: "Guards factual accuracy above faction—respected by readers, trusted by neither army.",
    };
  }
  return {
    title: "The Nameless Typesetter",
    summary: "An unaligned cellar press whose reputation will be forged by tonight's front page.",
  };
}
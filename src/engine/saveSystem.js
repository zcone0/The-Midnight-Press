const SAVE_KEY = "midnight_press_ny1776_save_v1";

export function saveGame(state) {
  try {
    // Store only lightweight coordinates for placed blocks (not full text objects)
    const payload = {
      screen: state.screen,
      nightIndex: state.nightIndex,
      baseStats: state.baseStats,
      variantsMap: state.variantsMap,
      placedSlim: state.placedBlocks.map(({ id, col, row, width, height }) => ({
        id,
        col,
        row,
        width,
        height,
      })),
      editionHistory: state.editionHistory,
      lastReport: state.lastReport,
      savedAt: Date.now(),
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
  } catch (err) {
    console.warn("Could not save to localStorage:", err);
  }
}

export function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (err) {
    console.warn("Corrupted or unavailable save data:", err);
    return null;
  }
}

export function clearSave() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch (err) {
    console.warn("Could not clear save:", err);
  }
}

export function hasSavedGame() {
  return loadGame() !== null;
}
export const GRID_COLS = 5;
export const GRID_ROWS = 6;

export function canPlaceBlock(placedBlocks, candidate, ignoreId = null) {
  const { col, row, width, height } = candidate;

  // 1. Keep inside the 5x6 paper boundaries
  if (col < 0 || row < 0 || col + width > GRID_COLS || row + height > GRID_ROWS) {
    return false;
  }

  // 2. Check bounding-box overlap against all other placed clippings
  for (const item of placedBlocks) {
    if (item.id === ignoreId) continue;

    const overlapsHorizontally = col < item.col + item.width && col + width > item.col;
    const overlapsVertically = row < item.row + item.height && row + height > item.row;

    if (overlapsHorizontally && overlapsVertically) {
      return false;
    }
  }

  return true;
}
import { GRID_COLS, GRID_ROWS } from "../engine/PressGrid";
import LeadTypeBlock from "./LeadTypeBlock";

export default function BroadsheetStage({
  night,
  gridRef,
  placedBlocks,
  variantsMap,
  hoverPreview,
  onToggleVariant,
  onDragStart,
  onDragMove,
  onDragEnd,
  onInspectBlock,
}) {
  // Build the 30 background grid cells (rows 0..5, cols 0..4)
  const cells = [];
  for (let row = 0; row < GRID_ROWS; row++) {
    for (let col = 0; col < GRID_COLS; col++) {
      let previewClass = "";
      if (
        hoverPreview &&
        col >= hoverPreview.col &&
        col < hoverPreview.col + hoverPreview.width &&
        row >= hoverPreview.row &&
        row < hoverPreview.row + hoverPreview.height
      ) {
        previewClass = hoverPreview.isValid ? "preview-valid" : "preview-invalid";
      }

      cells.push(
        <div
          key={`${row}-${col}`}
          className={`paper-cell ${row === 1 ? "is-fold-line" : ""} ${previewClass}`}
          style={{ gridColumn: col + 1, gridRow: row + 1 }}
        />
      );
    }
  }

  return (
    <section className="paper-stage" aria-label="Printing Broadsheet">
      <div className="broadsheet-paper">
        <header className="paper-masthead">
          <h1 className="paper-masthead__title">THE NEW-YORK MIDNIGHT GAZETTE</h1>
          <div className="paper-masthead__dateline">
            <span>{night.issueLabel}</span>
            <span>{night.dateline}</span>
            <span>Midnight Press Proof</span>
          </div>
        </header>

        {/* 5x6 target drop grid */}
        <div ref={gridRef} className="paper-grid">
          {cells}

          {/* Snapped paper clippings positioned via CSS Grid coordinates */}
          {placedBlocks.map((item) => (
            <div
              key={item.block.id}
              className="placed-block-wrapper"
              style={{
                gridColumn: `${item.col + 1} / span ${item.width}`,
                gridRow: `${item.row + 1} / span ${item.height}`,
              }}
            >
              <LeadTypeBlock
                block={item.block}
                variantKey={variantsMap[item.block.id]}
                onToggleVariant={onToggleVariant}
                onDragStart={onDragStart}
                onDragMove={onDragMove}
                onDragEnd={onDragEnd}
                onInspectBlock={onInspectBlock}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
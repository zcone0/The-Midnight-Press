import { useLayoutEffect, useRef, useState } from "react";

export default function LeadTypeBlock({
  block,
  variantKey,
  onToggleVariant,
  onDragStart,
  onDragMove,
  onDragEnd,
  onInspectBlock,
}) {
  const cardRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  // Stores live drag math without triggering React re-renders on every pixel
  const dragState = useRef({
    active: false,
    startX: 0,
    startY: 0,
    lastX: 0,
  });

  const active = block.variants[variantKey];

  useLayoutEffect(() => {
    const el = cardRef.current;
    const content = el?.querySelector(".lead-block__content");
    if (!el || !content) return undefined;

    let disposed = false;
    const fitText = () => {
      if (disposed) return;

      const fits = (scale) => {
        el.style.setProperty("--text-scale", scale.toFixed(3));
        return content.scrollHeight <= content.clientHeight;
      };

      let low = 0.4;
      let high = 1.4;
      if (fits(high)) return;
      if (!fits(low)) return;

      for (let i = 0; i < 10; i += 1) {
        const mid = (low + high) / 2;
        if (fits(mid)) {
          low = mid;
        } else {
          high = mid;
        }
      }

      fits(low);
    };

    const observer = new ResizeObserver(fitText);
    observer.observe(el);
    fitText();
    document.fonts.ready.then(fitText);

    return () => {
      disposed = true;
      observer.disconnect();
    };
  }, [active.excerpt, active.headline, active.height, active.width]);

  function handlePointerDown(e) {
    // Ignore clicks on the "Soften Tone" button
    if (e.target.closest("button")) return;

    e.preventDefault();
    const el = cardRef.current;
    const rect = el.getBoundingClientRect();
    el.setPointerCapture(e.pointerId);

    dragState.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
    };

    el.style.position = "fixed";
    el.style.left = `${rect.left}px`;
    el.style.top = `${rect.top}px`;
    el.style.width = `${rect.width}px`;
    el.style.height = `${rect.height}px`;
    el.style.zIndex = "1000";
    setIsDragging(true);
    onDragStart?.();
    el.style.transition = "none";
  }

  function handlePointerMove(e) {
    if (!dragState.current.active) return;

    const el = cardRef.current;
    const dx = e.clientX - dragState.current.startX;
    const dy = e.clientY - dragState.current.startY;
    const tilt = Math.max(-10, Math.min(10, (e.clientX - dragState.current.lastX) * 0.55));
    dragState.current.lastX = e.clientX;

    el.style.transform = `translate3d(${dx}px, ${dy}px, 0) rotate(${tilt}deg) scale(1.04)`;

    // Send top-left corner of the dragged paper clipping to App.jsx for grid preview
    const rect = el.getBoundingClientRect();
    onDragMove?.(block, variantKey, rect);
  }

  function handlePointerUp() {
    if (!dragState.current.active) return;

    dragState.current.active = false;
    setIsDragging(false);

    const el = cardRef.current;
    const rect = el.getBoundingClientRect();

    el.style.zIndex = "";
    el.style.position = "";
    el.style.left = "";
    el.style.top = "";
    el.style.width = "";
    el.style.height = "";
    el.style.transition = "transform 180ms cubic-bezier(0.2, 0.9, 0.3, 1.1)";
    el.style.transform = "";

    onDragEnd?.(block, variantKey, rect);
  }

  return (
    <article
      ref={cardRef}
      style={{
        "--cols": active.width,
        "--rows": active.height,
      }}
      className={`lead-block${active.height === 1 ? " is-single-row" : ""}${isDragging ? " is-dragging" : ""}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      <div className="lead-block__content">
        <div className="lead-block__meta">
          <span>{block.category}</span>
          <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
            <span>
              {active.width}×{active.height}
            </span>
            <button
              type="button"
              className="cite-chip-btn"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                onInspectBlock?.(block.id);
              }}
            >
              Cite
            </button>
          </div>
      </div>

        <h3 className="lead-block__headline">{active.headline}</h3>
        <p className="lead-block__excerpt">{active.excerpt}</p>
      </div>

      <div className="lead-block__footer">
        <span>
          Veracity: {active.veracityDelta >= 0 ? `+${active.veracityDelta}` : active.veracityDelta}
        </span>

        <button
          type="button"
          className="variant-toggle-btn"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onToggleVariant(block.id);
          }}
        >
          {variantKey === "unvarnished" ? "Soften Tone" : "Restore Full"}
        </button>
      </div>
    </article>
  );
}
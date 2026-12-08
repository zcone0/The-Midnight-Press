import { useState } from "react";

export default function LeadTypeBlock({ block }) {
  // React State: tracks which framing is active for this block
  const [variantKey, setVariantKey] = useState("unvarnished");

  // Grab the active variant's headline, size, and stats
  const active = block.variants[variantKey];

  function handleToggleFraming(event) {
    // Prevents a button click from also triggering future drag/select events
    event.stopPropagation();
    setVariantKey((prev) => (prev === "unvarnished" ? "softened" : "unvarnished"));
  }

  return (
    <article
      className="lead-block"
      // Pass grid dimensions straight into CSS variables
      style={{
        "--cols": active.width,
        "--rows": active.height,
      }}
    >
      <div>
        <div className="lead-block__meta">
          <span>{block.category}</span>
          <span>
            {active.width}×{active.height}
          </span>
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
          onClick={handleToggleFraming}
        >
          {variantKey === "unvarnished" ? "Soften Tone" : "Restore Full"}
        </button>
      </div>
    </article>
  );
}
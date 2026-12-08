import { useState } from "react";
import { PROJECT_THESIS, WORKS_CITED } from "../data/bibliography";

export default function ScholarLensDrawer({
  isOpen,
  onClose,
  allBlocks,
  placedIds,
  variantsMap,
  focusedBlockId,
}) {
  const [activeTab, setActiveTab] = useState("sources");

  if (!isOpen) return null;

  return (
    <div className="scholar-backdrop" onClick={onClose}>
      <aside
        className="scholar-drawer"
        aria-label="Scholar's Lens Citations"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="scholar-header">
          <div>
            <h2 className="scholar-title">Scholar’s Lens</h2>
            <p className="tray-subtitle">
              Historical sources & procedural rhetoric behind tonight’s edition
            </p>
          </div>
          <button type="button" className="scholar-close-btn" onClick={onClose}>
            Close ✕
          </button>
        </div>

        <div className="scholar-tabs">
          <button
            type="button"
            className={`scholar-tab ${activeTab === "sources" ? "is-active" : ""}`}
            onClick={() => setActiveTab("sources")}
          >
            Active Dispatches ({allBlocks.length})
          </button>
          <button
            type="button"
            className={`scholar-tab ${activeTab === "thesis" ? "is-active" : ""}`}
            onClick={() => setActiveTab("thesis")}
          >
            Thesis & Works Cited
          </button>
        </div>

        {activeTab === "sources" ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            {allBlocks.map((block) => {
              const isPlaced = placedIds.has(block.id);
              const activeVariant = block.variants[variantsMap[block.id]];
              const meta = block.scholarMeta;

              return (
                <article
                  key={block.id}
                  className={`scholar-card ${focusedBlockId === block.id ? "is-highlighted" : ""}`}
                >
                  <div className="scholar-badge-row">
                    <span>{meta?.sourceType || block.category}</span>
                    <span>{isPlaced ? "Printed on Sheet" : "Omitted in Tray"}</span>
                  </div>

                  <h3>{activeVariant.headline}</h3>

                  {meta && (
                    <>
                      <p className="scholar-field">
                        <strong>Source:</strong> {meta.citation}
                      </p>
                      <p className="scholar-field">
                        <strong>Historical Argument:</strong> {meta.secondaryTieIn}
                      </p>
                      <p className="scholar-field">
                        <strong>Mechanic Rationale:</strong> {meta.designRationale}
                      </p>
                    </>
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            <article className="scholar-card is-highlighted">
              <div className="scholar-badge-row">
                <span>Core Thesis Statement</span>
              </div>
              <p className="scholar-field">{PROJECT_THESIS}</p>
            </article>

            <article className="scholar-card">
              <div className="scholar-badge-row">
                <span>Works Cited</span>
              </div>
              {WORKS_CITED.map((item, idx) => (
                <p key={idx} className="scholar-field">
                  <strong>{item.type}:</strong> {item.entry}
                </p>
              ))}
            </article>
          </div>
        )}
      </aside>
    </div>
  );
}
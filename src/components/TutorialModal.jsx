import { useState } from "react";

export default function TutorialModal({ isOpen, onClose, onStartFromTutorial, showStartButton }) {
  const [tab, setTab] = useState("lore");

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="parchment-modal tutorial-card"
        role="dialog"
        aria-modal="true"
        aria-label="Printer's Manual and Tutorial"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="tutorial-header">
          <div>
            <p className="modal-kicker">Hanover Square Cellar • Field Guide</p>
            <h2 className="modal-title" style={{ border: "none", paddingBottom: 0 }}>
              The Printer’s Manual
            </h2>
          </div>
          <button type="button" className="tutorial-close-btn" onClick={onClose}>
            Close ✕
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="tutorial-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "lore"}
            className={`tutorial-tab ${tab === "lore" ? "is-active" : ""}`}
            onClick={() => setTab("lore")}
          >
            1. Setting & Lore
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "features"}
            className={`tutorial-tab ${tab === "features" ? "is-active" : ""}`}
            onClick={() => setTab("features")}
          >
            2. How to Play
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "icons"}
            className={`tutorial-tab ${tab === "icons" ? "is-active" : ""}`}
            onClick={() => setTab("icons")}
          >
            3. Icons & Meters
          </button>
        </div>

        {/* TAB 1: LORE */}
        {tab === "lore" && (
          <div className="tutorial-body">
            <p className="tutorial-lead">
              <strong>Autumn 1776 — British-Occupied New York.</strong> General William
              Howe’s redcoats hold Manhattan under martial law. Curfews clear the streets
              by nine, Loyalist presses dominate the daylight, and Patriot printers have
              fled north.
            </p>
            <p>
              Beneath a quiet merchant’s cellar off <strong>Hanover Square</strong>, you
              operate an unnamed midnight press by tallow candle. Over{" "}
              <strong>three pivotal nights</strong>—from the ashes of the Great Fire to
              the winter crisis of December 1776—smuggled testimonies, tavern rumors, and
              mandatory Crown proclamations slide under your door.
            </p>

            <div className="tutorial-callout">
              <h3>Your Identity Is Forged by Ink</h3>
              <p>
                You do not pick a faction at the start. Instead, the city coins your
                reputation purely from what you publish, where you place it, and what you
                refuse to print—unlocking six branching historical outcomes, from{" "}
                <em>The Revolutionary Chronicler</em> and <em>The Footnote Smuggler</em>{" "}
                to <em>The King’s Shadow</em>.
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: FEATURES & MECHANICS */}
        {tab === "features" && (
          <div className="tutorial-body">
            <div className="feature-grid">
              <article className="feature-item">
                <h3>1. Drag, Snap & Rearrange</h3>
                <p>
                  Drag paper clippings from the left desk onto the{" "}
                  <strong>5×6 broadsheet grid</strong>. You can reposition clippings
                  freely on the page, or drag them off the paper to return them to the
                  tray.
                </p>
              </article>

              <article className="feature-item">
                <h3>2. Page Hierarchy (Placement Order)</h3>
                <p>
                  Where a story sits matters as much as what it says:
                </p>
                <ul>
                  <li>
                    <strong>Rows 1–2 (Above the Red Crease):</strong> <strong>1.5×</strong>{" "}
                    Lead Story impact.
                  </li>
                  <li>
                    <strong>Rows 3–4 (Mid-Page):</strong> <strong>1.0×</strong> standard
                    weight.
                  </li>
                  <li>
                    <strong>Rows 5–6 (Bottom Rows):</strong> <strong>0.5×</strong> buried
                    prominence—ideal for hiding mandatory Crown orders.
                  </li>
                </ul>
              </article>

              <article className="feature-item">
                <h3>3. Editorial Framing (“Soften Tone”)</h3>
                <p>
                  Every dispatch can be switched between its{" "}
                  <strong>Unvarnished</strong> version (larger footprint, bold impact,
                  higher risk) and a <strong>Softened</strong> edit (smaller footprint,
                  safer tone).
                </p>
              </article>

              <article className="feature-item">
                <h3>4. The Cost of Silence (Omissions)</h3>
                <p>
                  Clippings left unprinted in the tray still trigger consequences at dawn.
                  Ignoring a Crown order spikes suspicion; omitting verified eyewitness
                  accounts lowers your credibility.
                </p>
              </article>
            </div>

            <p className="tutorial-tip">
              <strong>Controls & Saving:</strong> Press <strong>Esc</strong> anytime to
              pause. Your progress auto-saves directly in your browser between nights.
            </p>
          </div>
        )}

        {/* TAB 3: ICON, PAPER & METER MEANINGS */}
        {tab === "icons" && (
          <div className="tutorial-body">
            <h3 className="legend-heading">Paper Stocks & Dispatch Seals</h3>
            <div className="legend-list">
              <div className="legend-row">
                <span className="legend-badge badge-crown" aria-hidden="true">
                  ♛
                </span>
                <div>
                  <strong>Crown Order (Crimson Border & Wax Seal):</strong> Official
                  British martial proclamations. Printing them lowers Heat and pulls
                  Allegiance toward the Crown; omitting them draws patrol suspicion.
                </div>
              </div>

              <div className="legend-row">
                <span className="legend-badge badge-primary" aria-hidden="true">
                  ✉
                </span>
                <div>
                  <strong>Primary Source (Folded Stationery):</strong> Verified eyewitness
                  letters, ledgers, or historical pamphlets. Usually boosts{" "}
                  <strong>Veracity</strong>, though some occupy large grid spaces.
                </div>
              </div>

              <div className="legend-row">
                <span className="legend-badge badge-tavern" aria-hidden="true">
                  ✦
                </span>
                <div>
                  <strong>Tavern Dispatch (Stained Scrap Paper):</strong> Unverified
                  street rumors and fiery accusations. Swings <strong>Allegiance</strong>{" "}
                  fast at the cost of lower Veracity and higher Heat.
                </div>
              </div>
            </div>

            <h3 className="legend-heading">Broadsheet Grid & Buttons</h3>
            <div className="legend-list">
              <div className="legend-row">
                <span className="legend-badge badge-fold" aria-hidden="true">
                  1.5×
                </span>
                <div>
                  <strong>Red Horizontal Crease:</strong> Marks the fold line below Row 2.
                  Any clipping starting above this crease earns <strong>1.5×</strong>{" "}
                  front-page prominence.
                </div>
              </div>

              <div className="legend-row">
                <span className="legend-badge badge-grid-preview" aria-hidden="true">
                  ✓ / ✕
                </span>
                <div>
                  <strong>Green / Red Grid Highlight:</strong> Green cells confirm your
                  clipping fits cleanly; red cells mean it overlaps another clipping or
                  hangs off the page.
                </div>
              </div>

              <div className="legend-row">
                <span className="legend-badge badge-mark" aria-hidden="true">
                  Cite
                </span>
                <div>
                  <strong>“Cite” & Scholar’s Lens:</strong> Opens the historical archive
                  showing the primary source, secondary scholarship, and design rationale
                  behind every clipping.
                </div>
              </div>
            </div>

            <h3 className="legend-heading">Press Ledger Meters</h3>
            <div className="legend-list">
              <div className="legend-row">
                <span className="legend-swatch swatch-veracity" aria-hidden="true" />
                <div>
                  <strong>Veracity (0–100%):</strong> Measures factual accuracy and public
                  trust. High Veracity unlocks Chronicler or Impartial Press endings.
                </div>
              </div>

              <div className="legend-row">
                <span className="legend-swatch swatch-allegiance" aria-hidden="true" />
                <div>
                  <strong>Allegiance (Crown ↔ Patriot):</strong> A tug-of-war bar tracking
                  which side your broadsheet strengthens across occupied Manhattan.
                </div>
              </div>

              <div className="legend-row">
                <span className="legend-swatch swatch-heat" aria-hidden="true" />
                <div>
                  <strong>Censorship Heat (0–100%):</strong> British patrol suspicion.
                  Watch for warning knocks above 70%—reaching <strong>100%</strong>{" "}
                  triggers a cellar raid and ends your run early.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="tutorial-footer">
          <div className="tutorial-step-nav">
            {tab !== "lore" && (
              <button
                type="button"
                className="ghost-btn"
                onClick={() => setTab(tab === "icons" ? "features" : "lore")}
              >
                ← Previous
              </button>
            )}
            {tab !== "icons" && (
              <button
                type="button"
                className="secondary-btn"
                onClick={() => setTab(tab === "lore" ? "features" : "icons")}
              >
                Next Section →
              </button>
            )}
          </div>

          {showStartButton && tab === "icons" ? (
            <button type="button" className="primary-btn" onClick={onStartFromTutorial}>
              Light the Lantern — Enter the Cellar
            </button>
          ) : (
            <button type="button" className="primary-btn" onClick={onClose}>
              Return to Desk
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function formatDelta(delta) {
  if (delta === 0) return "0";
  return delta > 0 ? `+${delta}` : `${delta}`;
}

function getAllegianceLabel(value) {
  if (value >= 15) return `Patriot (+${value})`;
  if (value <= -15) return `Loyalist (${value})`;
  return `Unaligned (${formatDelta(value)})`;
}

export default function PressLedger({
  projectedStats,
  impact,
  trait,
  placedCount,
  onPrintEdition,
  isMuted,
  onToggleMute,
  scholarOpen,
  onToggleScholar,
  onPause,
}) {
  const { veracity, allegiance, heat } = projectedStats;

  // Tug-of-war bar geometry (-100..+100 mapped around the 50% center mark)
  const isPatriot = allegiance >= 0;
  const allegianceWidth = Math.abs(allegiance) / 2;
  const allegianceLeft = isPatriot ? 50 : 50 - allegianceWidth;

  return (
    <aside className="press-sidebar" aria-label="Press Ledger">
      <div className="ledger-section">
        <div className="utility-bar">
          <button type="button" className="utility-btn" onClick={onPause}>
            Pause
          </button>
          <button
            type="button"
            className={`utility-btn ${!isMuted ? "is-active" : ""}`}
            onClick={onToggleMute}
          >
            {isMuted ? "Muted" : "Audio"}
          </button>
          <button
            type="button"
            className={`utility-btn ${scholarOpen ? "is-active" : ""}`}
            onClick={onToggleScholar}
          >
            Scholar
          </button>
        </div>
        <div className="tray-header">
          <h2 className="tray-title">Press Ledger</h2>
          <p className="tray-subtitle">
            Above the red crease = <strong>1.5×</strong> impact. Bottom rows = <strong>0.5×</strong>.
          </p>
        </div>

        {/* 1. VERACITY METER */}
        <div className="meter-card">
          <div className="meter-header">
            <span className="meter-name">Veracity</span>
            <span className="meter-value">
              {veracity}%{" "}
              <span className={impact.veracityDelta >= 0 ? "delta-pos" : "delta-neg"}>
                ({formatDelta(impact.veracityDelta)})
              </span>
            </span>
          </div>
          <div className="meter-track">
            <div className="meter-fill veracity" style={{ width: `${veracity}%` }} />
          </div>
        </div>

        {/* 2. ALLEGIANCE TUG-OF-WAR METER */}
        <div className="meter-card">
          <div className="meter-header">
            <span className="meter-name">Allegiance</span>
            <span className="meter-value">{getAllegianceLabel(allegiance)}</span>
          </div>
          <div className="meter-track">
            <div className="allegiance-center-tick" />
            <div
              className={`meter-fill ${isPatriot ? "patriot" : "loyalist"}`}
              style={{
                left: `${allegianceLeft}%`,
                width: `${allegianceWidth}%`,
              }}
            />
          </div>
          <div className="allegiance-poles">
            <span>Crown</span>
            <span>Neutral</span>
            <span>Patriot</span>
          </div>
        </div>

        {/* 3. CENSORSHIP HEAT METER */}
        <div className="meter-card">
          <div className="meter-header">
            <span className="meter-name">Censorship Heat</span>
            <span className="meter-value">
              {heat}%{" "}
              <span className={impact.heatDelta > 0 ? "delta-neg" : "delta-pos"}>
                ({formatDelta(impact.heatDelta)})
              </span>
            </span>
          </div>
          <div className="meter-track">
            <div
              className={`meter-fill heat ${heat >= 75 ? "is-danger" : ""}`}
              style={{ width: `${heat}%` }}
            />
          </div>
        </div>

        {/* EMERGENT PRINTER TRAIT */}
        <div className="trait-box">
          <div className="trait-label">Projected Reputation</div>
          <div className="trait-title">{trait.title}</div>
          <p className="trait-summary">{trait.summary}</p>
        </div>

        {/* OMISSION WARNINGS */}
        {impact.omissionNotes.length > 0 && (
          <div className="omission-box">
            <div className="omission-heading">Left Unprinted (Omissions)</div>
            <ul className="omission-list">
              {impact.omissionNotes.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* PRINT ACTION */}
      <div>
        <button
          type="button"
          className="print-edition-btn"
          disabled={placedCount === 0}
          onClick={onPrintEdition}
        >
          {placedCount === 0 ? "Place Clippings to Print" : "Lock & Print Edition"}
        </button>
      </div>
    </aside>
  );
}
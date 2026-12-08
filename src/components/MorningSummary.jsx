export default function MorningSummary({ report, isFinalNight, isRaided, onContinue }) {
  return (
    <section className="fullscreen-stage">
      <div className="parchment-modal morning-card">
        <p className="modal-kicker">
          Dawn After Night {report.nightNumber} • {report.dateline}
        </p>
        <h2 className="modal-title">
          {isRaided ? "Redcoat Patrols Surround the Cellar!" : `Morning Edition: ${report.nightTitle}`}
        </h2>

        <div className="morning-stats-row">
          <div>
            <span>Veracity</span>
            <strong>{report.stats.veracity}%</strong>
          </div>
          <div>
            <span>Allegiance</span>
            <strong>
              {report.stats.allegiance > 0
                ? `Patriot +${report.stats.allegiance}`
                : report.stats.allegiance < 0
                ? `Loyalist ${report.stats.allegiance}`
                : "Neutral"}
            </strong>
          </div>
          <div>
            <span>Censorship Heat</span>
            <strong>{report.stats.heat}%</strong>
          </div>
        </div>

        <div className="morning-block">
          <h3>What Hit the Streets</h3>
          <ul>
            {report.placementLog.map((item) => (
              <li key={item.id}>
                <strong>{item.headline}</strong> — <em>{item.zoneLabel}</em>
              </li>
            ))}
          </ul>
        </div>

        {report.omissionNotes.length > 0 && (
          <div className="morning-block">
            <h3>Consequences of Silence</h3>
            <ul>
              {report.omissionNotes.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>
        )}

        <p className="morning-trait">
          Street Reputation: <strong>{report.trait.title}</strong> — {report.trait.summary}
        </p>

        <div className="modal-actions">
          <button type="button" className="primary-btn" onClick={onContinue}>
            {isRaided || isFinalNight
              ? "Read Your Historical Legacy"
              : `Descend for Night ${report.nightNumber + 1}`}
          </button>
        </div>
      </div>
    </section>
  );
}
export default function EndingScreen({
  ending,
  stats,
  editionHistory,
  onPlayAgain,
  onReturnTitle,
  onOpenScholar,
}) {
  return (
    <section className="fullscreen-stage">
      <div className="parchment-modal ending-card">
        <p className="modal-kicker">{ending.badge}</p>
        <h1 className="title-heading">{ending.title}</h1>
        <p className="title-lead">{ending.epilogue}</p>

        <div className="morning-block">
          <h3>Historical Reflection</h3>
          <p>{ending.historicalNote}</p>
        </div>

        <div className="morning-stats-row">
          <div>
            <span>Final Veracity</span>
            <strong>{stats.veracity}%</strong>
          </div>
          <div>
            <span>Final Allegiance</span>
            <strong>
              {stats.allegiance > 0
                ? `Patriot +${stats.allegiance}`
                : stats.allegiance < 0
                ? `Loyalist ${stats.allegiance}`
                : "Neutral"}
            </strong>
          </div>
          <div>
            <span>Editions Printed</span>
            <strong>{editionHistory.length} / 3</strong>
          </div>
        </div>

        <div className="modal-actions">
          <button type="button" className="primary-btn" onClick={onPlayAgain}>
            Play Again (Try Another Path)
          </button>
          <button type="button" className="secondary-btn" onClick={onOpenScholar}>
            View Full Citations & Thesis
          </button>
          <button type="button" className="ghost-btn" onClick={onReturnTitle}>
            Return to Title Screen
          </button>
        </div>
      </div>
    </section>
  );
}
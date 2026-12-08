export default function TitleScreen({
  hasSave,
  savedNightNumber,
  onNewGame,
  onContinue,
  onOpenScholar,
  onOpenTutorial,
}) {
  return (
    <section className="fullscreen-stage">
      <div className="parchment-modal title-card">
        <p className="modal-kicker">British-Occupied New York • Autumn 1776</p>
        <h1 className="title-heading">THE MIDNIGHT PRESS</h1>
        <p className="title-lead">
          Operate a nameless cellar printing press under martial law. What you
          include, where you place it on the page, and what you leave unprinted
          will decide both your survival and the city’s truth.
        </p>

        <div className="title-rules">
          <div>
            <strong>Above the Red Crease</strong>
            <span>1.5× Lead-Story Impact</span>
          </div>
          <div>
            <strong>Bottom Rows</strong>
            <span>0.5× Buried Prominence</span>
          </div>
          <div>
            <strong>Omissions</strong>
            <span>Silence Changes Stats</span>
          </div>
        </div>

        <div className="modal-actions">
            {hasSave && (
            <button type="button" className="primary-btn" onClick={onContinue}>
              Continue Press (Night {savedNightNumber})
            </button>
            )}
            <button
            type="button"
            className={hasSave ? "secondary-btn" : "primary-btn"}
            onClick={onNewGame}
            >
            {hasSave ? "Start Fresh (Night 1)" : "Light the Lantern — Begin Night 1"}
            </button>
            <button type="button" className="ghost-btn" onClick={onOpenScholar}>
            Inspect Thesis & Scholar’s Lens
            </button>
            <button type="button" className="secondary-btn" onClick={onOpenTutorial}>
            How to Play & Printer’s Manual
            </button>
        </div>
      </div>
    </section>
  );
}
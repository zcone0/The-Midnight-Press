export default function PauseMenu({
  isOpen,
  nightNumber,
  isMuted,
  onResume,
  onToggleMute,
  onOpenScholar,
  onOpenTutorial,
  onSaveAndQuit,
  onRestart,
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onResume}>
      <div
        className="parchment-modal pause-card"
        role="dialog"
        aria-modal="true"
        aria-label="Pause Menu"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="modal-kicker">Night {nightNumber} of 3 • Progress Auto-Saved</p>
        <h2 className="modal-title">Press Paused</h2>

        <div className="modal-actions">
          <button type="button" className="primary-btn" onClick={onResume}>
            Resume Typesetting (Esc)
          </button>
          <button type="button" className="secondary-btn" onClick={onToggleMute}>
            {isMuted ? "Unmute Cellar Audio" : "Mute Cellar Audio"}
          </button>
          <button type="button" className="secondary-btn" onClick={onOpenScholar}>
            Open Scholar’s Lens
          </button>
          <button type="button" className="secondary-btn" onClick={onOpenTutorial}>
            Printer’s Manual (Help & Icons)
            </button>
          <button type="button" className="secondary-btn" onClick={onSaveAndQuit}>
            Save & Return to Title
          </button>
          <button type="button" className="danger-btn" onClick={onRestart}>
            Restart Campaign from Night 1
          </button>
        </div>
      </div>
    </div>
  );
}
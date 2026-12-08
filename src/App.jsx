import { useEffect, useRef, useState } from "react";
import { NIGHTS } from "./data/nights";
import { resolveEnding } from "./data/endings";
import { GRID_COLS, GRID_ROWS, canPlaceBlock } from "./engine/PressGrid";
import {
  calculateEditionImpact,
  projectStats,
  derivePrinterTrait,
} from "./engine/editionScoring";
import { audioManager } from "./engine/audioManager";
import { saveGame, loadGame, clearSave } from "./engine/saveSystem";
import { useCandleCursor } from "./hooks/useCandleCursor";

import TitleScreen from "./components/TitleScreen";
import PauseMenu from "./components/PauseMenu";
import MorningSummary from "./components/MorningSummary";
import EndingScreen from "./components/EndingScreen";
import LeadTypeBlock from "./components/LeadTypeBlock";
import BroadsheetStage from "./components/BroadsheetStage";
import PressLedger from "./components/PressLedger";
import ScholarLensDrawer from "./components/ScholarLensDrawer";
import CellarDust from "./components/CellarDust";
import CandleLightOverlay from "./components/CandleLightOverlay";
import TutorialModal from "./components/TutorialModal";

const INITIAL_STATS = { veracity: 50, allegiance: 0, heat: 15 };

function buildDefaultVariants(nightIndex) {
  return Object.fromEntries(
    NIGHTS[nightIndex].blocks.map((b) => [b.id, "unvarnished"])
  );
}

// Re-attaches live block data to lightweight saved grid coordinates
function rehydratePlacedBlocks(placedSlim, nightBlocks) {
  if (!Array.isArray(placedSlim)) return [];
  return placedSlim
    .map((slot) => {
      const block = nightBlocks.find((b) => b.id === slot.id);
      return block ? { ...slot, block } : null;
    })
    .filter(Boolean);
}

export default function App() {
  useCandleCursor();

  const gridRef = useRef(null);

  // Check for an existing browser save on initial load
  const [savedSnapshot, setSavedSnapshot] = useState(() => loadGame());

  // Top-level screen router: "title" | "playing" | "morning" | "ending"
  const [screen, setScreen] = useState("title");
  const [isPaused, setIsPaused] = useState(false);
  const [tutorialOpen, setTutorialOpen] = useState(false);

  // Campaign state
  const [nightIndex, setNightIndex] = useState(0);
  const [baseStats, setBaseStats] = useState(INITIAL_STATS);
  const [variantsMap, setVariantsMap] = useState(() => buildDefaultVariants(0));
  const [placedBlocks, setPlacedBlocks] = useState([]);
  const [editionHistory, setEditionHistory] = useState([]);
  const [lastReport, setLastReport] = useState(null);

  // UI & Audio state
  const [hoverPreview, setHoverPreview] = useState(null);
  const [isMuted, setIsMuted] = useState(false);
  const [scholarOpen, setScholarOpen] = useState(false);
  const [focusedBlockId, setFocusedBlockId] = useState(null);

  const currentNight = NIGHTS[nightIndex];
  const currentBlocks = currentNight.blocks;

  // Derived gameplay math for the active night
  const impact = calculateEditionImpact(currentBlocks, placedBlocks, variantsMap);
  const projectedStats = projectStats(baseStats, impact);
  const printerTrait = derivePrinterTrait(projectedStats, impact.buriedCrownOrder);

  // 1. Escape key toggles Pause Menu during gameplay
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        if (tutorialOpen) {
          setTutorialOpen(false);
        } else if (scholarOpen) {
          setScholarOpen(false);
        } else if (screen === "playing") {
          setIsPaused((prev) => !prev);
        }
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [screen, scholarOpen, tutorialOpen]);

  useEffect(() => {
    function handleButtonClick(event) {
      if (!(event.target instanceof Element) || !event.target.closest("button")) return;
      audioManager.unlockAndStart();
      audioManager.playButtonPress();
    }

    document.addEventListener("click", handleButtonClick, true);
    return () => document.removeEventListener("click", handleButtonClick, true);
  }, []);

  // 2. Auto-save to browser localStorage whenever active game progress changes
  useEffect(() => {
    if (screen === "playing" || screen === "morning") {
      const stateToSave = {
        screen,
        nightIndex,
        baseStats,
        variantsMap,
        placedBlocks,
        editionHistory,
        lastReport,
      };
      saveGame(stateToSave);
      setSavedSnapshot(loadGame());
    }
  }, [screen, nightIndex, baseStats, variantsMap, placedBlocks, editionHistory, lastReport]);

  // 3. High-stat reactive audio cues
  const prevHighRef = useRef({
    heat: false,
    patriot: false,
    loyalist: false,
    veracity: false,
  });

  useEffect(() => {
    if (screen !== "playing") return;

    const nowHigh = {
      heat: projectedStats.heat >= 70,
      patriot: projectedStats.allegiance >= 30,
      loyalist: projectedStats.allegiance <= -30,
      veracity: projectedStats.veracity >= 70,
    };

    if (nowHigh.heat && !prevHighRef.current.heat) {
      audioManager.playHighStatCue("heat");
    } else if (nowHigh.patriot && !prevHighRef.current.patriot) {
      audioManager.playHighStatCue("patriot");
    } else if (nowHigh.loyalist && !prevHighRef.current.loyalist) {
      audioManager.playHighStatCue("loyalist");
    } else if (nowHigh.veracity && !prevHighRef.current.veracity) {
      audioManager.playHighStatCue("veracity");
    }

    prevHighRef.current = nowHigh;
  }, [screen, projectedStats.heat, projectedStats.allegiance, projectedStats.veracity]);

  function ensureAudioUnlocked() {
    audioManager.unlockAndStart();
  }

  function handleStartNewGame() {
    ensureAudioUnlocked();
    clearSave();
    setSavedSnapshot(null);
    setNightIndex(0);
    setBaseStats(INITIAL_STATS);
    setVariantsMap(buildDefaultVariants(0));
    setPlacedBlocks([]);
    setEditionHistory([]);
    setLastReport(null);
    setIsPaused(false);
    setScreen("playing");
  }

  function handleContinueSavedGame() {
    ensureAudioUnlocked();
    const save = loadGame();
    if (!save) {
      handleStartNewGame();
      return;
    }
    const targetNight = NIGHTS[save.nightIndex] ? save.nightIndex : 0;
    setNightIndex(targetNight);
    setBaseStats(save.baseStats || INITIAL_STATS);
    setVariantsMap(save.variantsMap || buildDefaultVariants(targetNight));
    setPlacedBlocks(rehydratePlacedBlocks(save.placedSlim, NIGHTS[targetNight].blocks));
    setEditionHistory(save.editionHistory || []);
    setLastReport(save.lastReport || null);
    setIsPaused(false);
    setScreen(save.screen === "morning" && save.lastReport ? "morning" : "playing");
  }

  function handleToggleMute() {
    ensureAudioUnlocked();
    setIsMuted(audioManager.toggleMute());
  }

  function handleInspectBlock(blockId) {
    setFocusedBlockId(blockId);
    setScholarOpen(true);
  }

  function getGridTarget(block, variantKey, blockRect) {
    const gridEl = gridRef.current;
    if (!gridEl) return null;

    const gridRect = gridEl.getBoundingClientRect();
    const cellW = gridRect.width / GRID_COLS;
    const cellH = gridRect.height / GRID_ROWS;
    const { width, height } = block.variants[variantKey];

    const centerX = blockRect.left + blockRect.width / 2;
    const centerY = blockRect.top + blockRect.height / 2;
    const isOverPaper =
      centerX >= gridRect.left &&
      centerX <= gridRect.right &&
      centerY >= gridRect.top &&
      centerY <= gridRect.bottom;

    if (!isOverPaper) return { isOverPaper: false };

    const col = Math.round((blockRect.left - gridRect.left) / cellW);
    const row = Math.round((blockRect.top - gridRect.top) / cellH);
    const isValid = canPlaceBlock(placedBlocks, { col, row, width, height }, block.id);

    return { isOverPaper: true, col, row, width, height, isValid };
  }

  function handleDragStart() {
    ensureAudioUnlocked();
    audioManager.playPaperPick();
  }

  function handleDragMove(block, variantKey, blockRect) {
    const target = getGridTarget(block, variantKey, blockRect);
    if (!target || !target.isOverPaper) {
      setHoverPreview(null);
      return;
    }
    setHoverPreview(target);
  }

  function handleDragEnd(block, variantKey, blockRect) {
    const target = getGridTarget(block, variantKey, blockRect);
    setHoverPreview(null);
    if (!target) return;

    if (!target.isOverPaper) {
      const wasPlaced = placedBlocks.some((item) => item.id === block.id);
      if (wasPlaced) audioManager.playBlockReturn();
      setPlacedBlocks((prev) => prev.filter((item) => item.id !== block.id));
      return;
    }

    if (target.isValid) {
      audioManager.playBlockPlace();
      setPlacedBlocks((prev) => {
        const withoutCurrent = prev.filter((item) => item.id !== block.id);
        return [
          ...withoutCurrent,
          {
            id: block.id,
            block,
            col: target.col,
            row: target.row,
            width: target.width,
            height: target.height,
          },
        ];
      });
    }
  }

  function handleToggleVariant(blockId) {
    ensureAudioUnlocked();
    audioManager.playPaperPick();

    const nextVariant = variantsMap[blockId] === "unvarnished" ? "softened" : "unvarnished";
    setVariantsMap((prev) => ({ ...prev, [blockId]: nextVariant }));

    setPlacedBlocks((prev) => {
      const existing = prev.find((item) => item.id === blockId);
      if (!existing) return prev;

      const { width, height } = existing.block.variants[nextVariant];
      const stillFits = canPlaceBlock(
        prev,
        { col: existing.col, row: existing.row, width, height },
        blockId
      );

      if (!stillFits) {
        return prev.filter((item) => item.id !== blockId);
      }

      return prev.map((item) =>
        item.id === blockId ? { ...item, width, height } : item
      );
    });
  }

  function handlePrintEdition() {
    ensureAudioUnlocked();
    audioManager.playPrintEdition();

    const report = {
      nightNumber: currentNight.number,
      nightTitle: currentNight.title,
      dateline: currentNight.dateline,
      stats: projectedStats,
      trait: printerTrait,
      buriedCrownOrder: impact.buriedCrownOrder,
      placementLog: impact.placementLog,
      omissionNotes: impact.omissionNotes,
    };

    setBaseStats(projectedStats);
    setEditionHistory((prev) => [...prev, report]);
    setLastReport(report);
    setScreen("morning");
  }

  function handleAdvanceFromMorning() {
    const raided = baseStats.heat >= 100;
    const isFinalNight = nightIndex >= NIGHTS.length - 1;

    if (raided || isFinalNight) {
      clearSave();
      setSavedSnapshot(null);
      setScreen("ending");
      return;
    }

    const nextIndex = nightIndex + 1;
    setNightIndex(nextIndex);
    setVariantsMap(buildDefaultVariants(nextIndex));
    setPlacedBlocks([]);
    setLastReport(null);
    setScreen("playing");
  }

  const placedIds = new Set(placedBlocks.map((item) => item.id));
  const trayBlocks = currentBlocks.filter((b) => !placedIds.has(b.id));
  const finalEnding = resolveEnding(baseStats, editionHistory);

  return (
    <>
      <CellarDust />
      <CandleLightOverlay />

      {screen === "title" && (
        <TitleScreen
          hasSave={Boolean(savedSnapshot)}
          savedNightNumber={(savedSnapshot?.nightIndex ?? 0) + 1}
          onNewGame={handleStartNewGame}
          onContinue={handleContinueSavedGame}
          onOpenScholar={() => {
            setFocusedBlockId(null);
            setScholarOpen(true);
          }}
          onOpenTutorial={() => setTutorialOpen(true)}
        />
      )}

      {screen === "playing" && (
        <main className="desk-workspace" onPointerDownCapture={ensureAudioUnlocked}>
          <aside className="block-tray">
            <div className="tray-header">
              <h2 className="tray-title">
                Night {currentNight.number}: {currentNight.title}
              </h2>
              <p className="tray-subtitle">{currentNight.briefing}</p>
            </div>

            <div className="tray-list">
              {trayBlocks.map((block) => (
                <LeadTypeBlock
                  key={block.id}
                  block={block}
                  variantKey={variantsMap[block.id]}
                  onToggleVariant={handleToggleVariant}
                  onDragStart={handleDragStart}
                  onDragMove={handleDragMove}
                  onDragEnd={handleDragEnd}
                  onInspectBlock={handleInspectBlock}
                />
              ))}
            </div>
          </aside>

          <BroadsheetStage
            night={currentNight}
            gridRef={gridRef}
            placedBlocks={placedBlocks}
            variantsMap={variantsMap}
            hoverPreview={hoverPreview}
            onToggleVariant={handleToggleVariant}
            onDragStart={handleDragStart}
            onDragMove={handleDragMove}
            onDragEnd={handleDragEnd}
            onInspectBlock={handleInspectBlock}
          />

          <PressLedger
            projectedStats={projectedStats}
            impact={impact}
            trait={printerTrait}
            placedCount={placedBlocks.length}
            onPrintEdition={handlePrintEdition}
            isMuted={isMuted}
            onToggleMute={handleToggleMute}
            scholarOpen={scholarOpen}
            onToggleScholar={() => {
              setFocusedBlockId(null);
              setScholarOpen((prev) => !prev);
            }}
            onPause={() => setIsPaused(true)}
          />
        </main>
      )}

      {screen === "morning" && lastReport && (
        <MorningSummary
          report={lastReport}
          isFinalNight={nightIndex >= NIGHTS.length - 1}
          isRaided={baseStats.heat >= 100}
          onContinue={handleAdvanceFromMorning}
        />
      )}

      {screen === "ending" && (
        <EndingScreen
          ending={finalEnding}
          stats={baseStats}
          editionHistory={editionHistory}
          onPlayAgain={handleStartNewGame}
          onReturnTitle={() => setScreen("title")}
          onOpenScholar={() => {
            setFocusedBlockId(null);
            setScholarOpen(true);
          }}
        />
      )}

      <PauseMenu
        isOpen={isPaused}
        nightNumber={currentNight.number}
        isMuted={isMuted}
        onResume={() => setIsPaused(false)}
        onToggleMute={handleToggleMute}
        onOpenScholar={() => {
          setIsPaused(false);
          setScholarOpen(true);
        }}
        onOpenTutorial={() => {
          setIsPaused(false);
          setTutorialOpen(true);
        }}
        onSaveAndQuit={() => {
          setIsPaused(false);
          setScreen("title");
        }}
        onRestart={handleStartNewGame}
      />

      <ScholarLensDrawer
        isOpen={scholarOpen}
        onClose={() => setScholarOpen(false)}
        allBlocks={currentBlocks}
        placedIds={placedIds}
        variantsMap={variantsMap}
        focusedBlockId={focusedBlockId}
      />

      <TutorialModal
        isOpen={tutorialOpen}
        onClose={() => setTutorialOpen(false)}
        showStartButton={screen === "title"}
        onStartFromTutorial={() => {
          setTutorialOpen(false);
          handleStartNewGame();
        }}
      />
    </>
  );
}
import { Howl, Howler } from "howler";

function createSound(filename, options = {}) {
  return new Howl({
    src: [`${import.meta.env.BASE_URL}sfx/${filename}`],
    volume: options.volume ?? 0.5,
    loop: options.loop ?? false,
    onloaderror: () => {
      console.warn(`[Audio] Missing file: public/sfx/${filename}`);
    },
  });
}

const creak = createSound("creak-wood.mp3", { volume: 0.25 });
const blockMoved = createSound("block-moved.mp3", { volume: 0.48 });
const buttonPress = createSound("button-press.mp3", { volume: 0.32 });
const pressPrint = createSound("press-print.mp3", { volume: 0.65 });
const highHeat = createSound("high-heat-knock.mp3", { volume: 0.55 });

// 2. Intermittent cellar atmosphere
const intermittentPool = [creak];

const sfx = {
  blockMoved,
  buttonPress,
  pressPrint,
  highHeat,
};

let initialized = false;
let muted = false;

function scheduleNextAmbience() {
  // Fires a random background cellar noise every 10 to 22 seconds
  const waitMs = 10000 + Math.random() * 12000;
  setTimeout(() => {
    if (!muted) {
      const clip = intermittentPool[Math.floor(Math.random() * intermittentPool.length)];
      clip.rate(0.92 + Math.random() * 0.16);
      clip.play();
    }
    scheduleNextAmbience();
  }, waitMs);
}

export const audioManager = {
  // Call on the user's first click/drag so the browser unlocks WebAudio
  unlockAndStart() {
    if (initialized) return;
    initialized = true;
    scheduleNextAmbience();
  },

  toggleMute() {
    muted = !muted;
    Howler.mute(muted);
    return muted;
  },

  isMuted() {
    return muted;
  },

  playPaperPick() {
    sfx.blockMoved.rate(0.95 + Math.random() * 0.12);
    sfx.blockMoved.play();
  },

  playBlockPlace() {
    sfx.blockMoved.rate(0.92 + Math.random() * 0.16);
    sfx.blockMoved.play();
  },

  playBlockReturn() {
    sfx.blockMoved.rate(0.82);
    sfx.blockMoved.play();
  },

  playButtonPress() {
    sfx.buttonPress.play();
  },

  playPrintEdition() {
    sfx.pressPrint.play();
  },

  playHighStatCue(type) {
    if (type === "heat") sfx.highHeat.play();
    // if (type === "patriot") sfx.highPatriot.play();
    // if (type === "loyalist") sfx.highLoyalist.play();
    // if (type === "veracity") sfx.highVeracity.play();
  },
};
const State = {
  config: null, taunts: [], roasts: [],
  gameActive: false, score: 0, highScore: 0,
  missCount: 0, timeLeft: 0,
  
  // Global Mouse tracking for AI
  mouseX: -1000, mouseY: -1000,
  
  chappal: {
    x: 0, y: 0, vx: 0, vy: 0, speed: 0,
    size: 80, lastPanicTime: 0, pausedUntil: 0
  },
  
  flashActive: false,
  trapActive: false,
  shrinkModifier: 1,

  loadHighScore: () => {
    const saved = localStorage.getItem('chappal_highscore');
    if(saved) State.highScore = parseInt(saved);
  },
  saveHighScore: () => {
    localStorage.setItem('chappal_highscore', State.highScore);
  },
  reset: () => {
    State.score = 0;
    State.missCount = 0;
    State.timeLeft = State.config.initialTime;
    State.shrinkModifier = 1;
    State.chappal.size = 80;
    State.chappal.speed = State.config.initialSpeed;
    State.chappal.lastPanicTime = 0;
    State.flashActive = false;
  }
};
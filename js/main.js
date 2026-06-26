const Main = (() => {
  const loadData = async () => {
    try {
      const cfgRes = await fetch('data/config.json');
      State.config = await cfgRes.json();
      const tauntRes = await fetch('data/taunts.json');
      State.taunts = await tauntRes.json();
      const roastRes = await fetch('data/roasts.json');
      State.roasts = await roastRes.json();
    } catch (err) {
      console.warn("Failed to load JSON (Running without local server?). Using defaults.");
      State.config = { initialSpeed: 3, speedIncrement: 0.5, initialTime: 10, timeRefill: 2, shrinkFactor: 0.95, ghostSpawnScores: [10, 20, 30], flashIntervalMin: 15000, flashIntervalMax: 30000, panicDistance: 100, panicCooldown: 5000, trapIntervalMin: 8000, trapIntervalMax: 12000 };
      State.taunts = ["Too slow!", "Skill issue."];
      State.roasts = [{minMisses:0, maxMisses:999, text:"You are a disappointment."}];
    }
  };

  const setupEvents = () => {
    // Mouse tracking for AI
    window.addEventListener('mousemove', (e) => {
      State.mouseX = e.clientX;
      State.mouseY = e.clientY;
    });

    document.getElementById('start-btn').addEventListener('click', () => {
      document.getElementById('start-overlay').classList.add('hidden');
      AudioMgr.init();
      startGame();
    });

    document.getElementById('game-container').addEventListener('mousedown', handleClick);
    
    document.getElementById('restart-btn').addEventListener('click', () => {
      document.getElementById('game-over-overlay').classList.add('hidden');
      startGame();
    });

    document.getElementById('show-replay-btn').addEventListener('click', () => {
      ReplaySystem.showReplay();
    });

    document.getElementById('close-replay-btn').addEventListener('click', () => {
      document.getElementById('replay-overlay').classList.add('hidden');
    });

    // Flashbang Impulse Control Death
    document.getElementById('flash-overlay').addEventListener('mousedown', (e) => {
      if(State.flashActive && State.gameActive) {
        e.stopPropagation();
        gameOver("IMPULSE CONTROL: 0. Warden caught you blind.");
      }
    });
  };

  const handleClick = (e) => {
    if (!State.gameActive) return;

    const el = e.target;
    
    if (el.id === 'chappal') {
      State.score++;
      document.getElementById('score').innerText = State.score;
      State.timeLeft = Math.min(State.config.initialTime, State.timeLeft + State.config.timeRefill);
      
      AudioMgr.playSlap();
      ChappalObj.hit();

      // Spawn ghosts?
      if(State.config.ghostSpawnScores.includes(State.score)) {
        GhostManager.spawn();
      }
    } 
    else if (el.classList.contains('ghost')) {
      State.timeLeft -= 3;
      TauntSystem.showTaunt(e.clientX, e.clientY, "BAKRA BANAYA!");
      ReplaySystem.recordMiss(e.clientX, e.clientY);
    } 
    else if (el.classList.contains('trap-thali')) {
      TrapManager.handleHit();
    }
    else {
      // Background click
      State.missCount++;
      TauntSystem.showTaunt(e.clientX, e.clientY);
      ReplaySystem.recordMiss(e.clientX, e.clientY);
    }
  };

  const startGame = () => {
    State.loadHighScore();
    document.getElementById('high-score').innerText = State.highScore;
    document.getElementById('score').innerText = "0";
    
    State.reset();
    ChappalObj.init();
    GhostManager.init();
    TrapManager.init();
    FlashbangManager.init();
    ReplaySystem.init();
    TauntSystem.init();

    State.gameActive = true;
    GameLoop.start();
  };

  const gameOver = (customMsg = null) => {
    State.gameActive = false;
    GameLoop.stop();
    AudioMgr.playBuzzer();

    if (State.score > State.highScore) {
      State.highScore = State.score;
      State.saveHighScore();
    }

    document.getElementById('final-score').innerText = State.score;
    
    let roastObj = State.roasts.find(r => State.missCount >= r.minMisses && State.missCount <= r.maxMisses);
    let roastText = customMsg || (roastObj ? roastObj.text : "You failed miserably.");
    
    document.getElementById('roast-text').innerText = roastText;
    document.getElementById('game-over-overlay').classList.remove('hidden');
  };

  const init = async () => {
    await loadData();
    setupEvents();
  };

  return { init, gameOver };
})();

// Bootstrap
window.onload = Main.init;
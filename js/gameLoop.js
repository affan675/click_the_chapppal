const GameLoop = (() => {
  let lastTime = 0;
  let reqId;

  const loop = (timestamp) => {
    if (!State.gameActive) return;
    
    const dt = (timestamp - lastTime) / 1000;
    lastTime = timestamp;

    // Update Timer
    State.timeLeft -= dt;
    const timerFill = document.getElementById('timer-fill');
    const pct = Math.max(0, (State.timeLeft / State.config.initialTime) * 100);
    timerFill.style.width = `${pct}%`;
    timerFill.style.backgroundColor = pct > 30 ? '#00ff00' : '#ff0000';

    if (State.timeLeft <= 0) {
      Main.gameOver();
      return;
    }

    // Update Entities
    ChappalObj.update();
    GhostManager.update();
    TrapManager.update();
    FlashbangManager.update();
    ReplaySystem.update();

    reqId = requestAnimationFrame(loop);
  };

  const start = () => {
    lastTime = performance.now();
    reqId = requestAnimationFrame(loop);
  };

  const stop = () => cancelAnimationFrame(reqId);

  return { start, stop };
})();
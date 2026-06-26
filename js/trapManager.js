const TrapManager = (() => {
  let trap = null;
  let container;
  let nextTrapTime = 0;

  const init = () => {
    container = document.getElementById('trap-container');
    container.innerHTML = '';
    trap = null;
    scheduleNext();
  };

  const scheduleNext = () => {
    nextTrapTime = Date.now() + Utils.random(State.config.trapIntervalMin, State.config.trapIntervalMax);
  };

  const spawn = () => {
    const el = document.createElement('div');
    el.className = 'trap-thali spinning';
    container.appendChild(el);
    
    trap = {
      x: Utils.random(0, 1) > 0.5 ? 0 : window.innerWidth,
      y: Utils.random(0, window.innerHeight),
      vx: Utils.random(0, 1) > 0.5 ? 1 : -1,
      vy: Utils.random(-1, 1),
      speed: 4,
      el: el
    };
    State.trapActive = true;
  };

  const update = () => {
    if (!trap && Date.now() > nextTrapTime) spawn();
    if (!trap) return;

    trap.x += trap.vx * trap.speed;
    trap.y += trap.vy * trap.speed;
    trap.el.style.transform = `translate(${trap.x}px, ${trap.y}px)`;

    // Remove if out of bounds
    if(trap.x < -100 || trap.x > window.innerWidth + 100 || trap.y < -100 || trap.y > window.innerHeight + 100) {
      removeTrap();
      return;
    }

    // Collision with Chappal
    const cEl = ChappalObj.getElement();
    const cRect = cEl.getBoundingClientRect();
    const tRect = trap.el.getBoundingClientRect();
    
    if(Utils.intersectRect(cRect, tRect)) {
      State.chappal.speed *= 1.3;
      TauntSystem.showTaunt(trap.x, trap.y, "SPEED BOOST!");
      removeTrap();
    }
  };

  const removeTrap = () => {
    if(trap) trap.el.remove();
    trap = null;
    State.trapActive = false;
    scheduleNext();
  };

  const handleHit = () => {
    State.chappal.pausedUntil = Date.now() + 1000;
    State.timeLeft = Math.min(State.config.initialTime, State.timeLeft + 2);
    State.shrinkModifier *= 1.1; // Shrinks 10% faster permanently
    TauntSystem.showTaunt(trap.x, trap.y, "TRAP CLICKED!");
    removeTrap();
  };

  return { init, update, handleHit, getTrap: () => trap };
})();
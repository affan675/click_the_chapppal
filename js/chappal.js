const ChappalObj = (() => {
  let el;
  
  const init = () => {
    el = document.getElementById('chappal');
    State.chappal.x = window.innerWidth / 2;
    State.chappal.y = window.innerHeight / 2;
    setRandomDirection();
    updateVisuals();
  };

  const setRandomDirection = () => {
    const angle = Utils.random(0, Math.PI * 2);
    State.chappal.vx = Math.cos(angle);
    State.chappal.vy = Math.sin(angle);
  };

  const update = () => {
    if(Date.now() < State.chappal.pausedUntil) return;

    let c = State.chappal;
    
    // AI Flee Logic
    const distToMouse = Utils.getDistance(c.x, c.y, State.mouseX, State.mouseY);
    
    if (distToMouse < State.config.panicDistance) {
      if (Date.now() - c.lastPanicTime > State.config.panicCooldown) {
        // Panic Teleport
        c.x = Utils.random(c.size, window.innerWidth - c.size);
        c.y = Utils.random(c.size, window.innerHeight - c.size);
        c.lastPanicTime = Date.now();
        TauntSystem.showTaunt(c.x, c.y, "YEET!");
      } else {
        // Micro-flee
        const dx = c.x - State.mouseX;
        const dy = c.y - State.mouseY;
        const len = Math.hypot(dx, dy);
        c.vx = (c.vx * 0.8) + ((dx / len) * 0.2);
        c.vy = (c.vy * 0.8) + ((dy / len) * 0.2);
        // Normalize
        const newLen = Math.hypot(c.vx, c.vy);
        c.vx /= newLen; c.vy /= newLen;
      }
    }

    // Move
    c.x += c.vx * c.speed;
    c.y += c.vy * c.speed;

    // Wall Bounces
    if (c.x <= 0 || c.x + c.size >= window.innerWidth) {
      c.vx *= -1;
      c.x = Utils.clamp(c.x, 0, window.innerWidth - c.size);
    }
    if (c.y <= 0 || c.y + c.size >= window.innerHeight) {
      c.vy *= -1;
      c.y = Utils.clamp(c.y, 0, window.innerHeight - c.size);
    }

    updateVisuals();
  };

  const updateVisuals = () => {
    const angle = Utils.getAngle(State.chappal.vx, State.chappal.vy);
    el.style.transform = `translate(${State.chappal.x}px, ${State.chappal.y}px) rotate(${angle}deg)`;
    el.style.width = `${State.chappal.size}px`;
    el.style.height = `${State.chappal.size}px`;
    el.style.fontSize = `${State.chappal.size}px`;
  };

  const hit = () => {
    el.classList.remove('hit-flash');
    void el.offsetWidth; // trigger reflow
    el.classList.add('hit-flash');
    
    State.chappal.speed += State.config.speedIncrement;
    State.chappal.size = Math.max(30, State.chappal.size * (State.config.shrinkFactor * State.shrinkModifier));
    setRandomDirection();
  };

  return { init, update, hit, getElement: () => el };
})();
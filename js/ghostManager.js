const GhostManager = (() => {
  let ghosts = [];
  let container;

  const init = () => {
    container = document.getElementById('ghost-container');
    container.innerHTML = '';
    ghosts = [];
  };

  const spawn = () => {
    for(let i=0; i<2; i++) {
      const el = document.createElement('div');
      el.className = 'ghost';
      el.textContent = '🩴';
      container.appendChild(el);
      
      ghosts.push({
        x: Utils.random(0, window.innerWidth - 80),
        y: Utils.random(0, window.innerHeight - 80),
        vx: Utils.getRandomDirection(),
        vy: Utils.getRandomDirection(),
        speed: State.chappal.speed * 0.8,
        el: el
      });
    }
  };

  const update = () => {
    ghosts.forEach(g => {
      g.x += g.vx * g.speed;
      g.y += g.vy * g.speed;

      // Wrap around walls (phase through)
      if (g.x > window.innerWidth) g.x = -80;
      if (g.x < -80) g.x = window.innerWidth;
      if (g.y > window.innerHeight) g.y = -80;
      if (g.y < -80) g.y = window.innerHeight;

      const angle = Utils.getAngle(g.vx, g.vy);
      g.el.style.transform = `translate(${g.x}px, ${g.y}px) rotate(${angle}deg)`;
      g.el.style.fontSize = `${State.chappal.size}px`;
      g.el.style.width = `${State.chappal.size}px`;
      g.el.style.height = `${State.chappal.size}px`;
    });
  };

  return { init, spawn, update, getGhosts: () => ghosts };
})();
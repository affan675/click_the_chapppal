const ReplaySystem = (() => {
  let missHistory = [];
  let pathHistory = [];
  const HISTORY_LIMIT_MS = 3000; 

  const update = () => {
    const now = Date.now();
    pathHistory.push({ x: State.chappal.x, y: State.chappal.y, time: now });
    
    // Cull old data
    while(pathHistory.length > 0 && now - pathHistory[0].time > HISTORY_LIMIT_MS) {
      pathHistory.shift();
    }
    while(missHistory.length > 0 && now - missHistory[0].time > HISTORY_LIMIT_MS) {
      missHistory.shift();
    }
  };

  const recordMiss = (x, y) => {
    missHistory.push({ x, y, time: Date.now() });
  };

  const showReplay = () => {
    const cvs = document.getElementById('replay-canvas');
    const ctx = cvs.getContext('2d');
    cvs.width = window.innerWidth * 0.8;
    cvs.height = window.innerHeight * 0.6;

    ctx.clearRect(0, 0, cvs.width, cvs.height);
    
    // Scale factors mapping screen to canvas
    const sX = cvs.width / window.innerWidth;
    const sY = cvs.height / window.innerHeight;

    // Draw Path
    if(pathHistory.length > 0) {
      ctx.beginPath();
      ctx.strokeStyle = '#00aaff';
      ctx.lineWidth = 3;
      ctx.moveTo(pathHistory[0].x * sX, pathHistory[0].y * sY);
      pathHistory.forEach(p => ctx.lineTo(p.x * sX, p.y * sY));
      ctx.stroke();
    }

    // Draw Misses & Calc Average Distance
    let totalDist = 0;
    ctx.fillStyle = '#ff4444';
    ctx.font = '20px Arial';
    missHistory.forEach(m => {
      ctx.fillText('❌', m.x * sX - 10, m.y * sY + 10);
      // Find nearest chappal pos in time
      const nearest = pathHistory.reduce((prev, curr) => 
        Math.abs(curr.time - m.time) < Math.abs(prev.time - m.time) ? curr : prev
      , pathHistory[0] || {x: m.x, y: m.y});
      totalDist += Utils.getDistance(m.x, m.y, nearest.x, nearest.y);
    });

    const avgDist = missHistory.length ? (totalDist / missHistory.length).toFixed(0) : 0;
    document.getElementById('replay-roast').innerText = 
      missHistory.length ? `You were off by an average of ${avgDist}px. That's the length of your attention span.` 
                         : `No misses in the last 3s. You just ran out of time!`;

    document.getElementById('replay-overlay').classList.remove('hidden');
  };

  return { init: () => { missHistory=[]; pathHistory=[]; }, update, recordMiss, showReplay };
})();
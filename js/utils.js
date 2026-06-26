const Utils = {
  random: (min, max) => Math.random() * (max - min) + min,
  clamp: (val, min, max) => Math.min(Math.max(val, min), max),
  getRandomDirection: () => (Math.random() > 0.5 ? 1 : -1),
  
  // AABB Collision detection
  intersectRect: (r1, r2) => {
    return !(r2.left > r1.right || r2.right < r1.left || 
             r2.top > r1.bottom || r2.bottom < r1.top);
  },
  
  // Gets rotation angle based on X/Y velocity
  getAngle: (vx, vy) => Math.atan2(vy, vx) * (180 / Math.PI),

  // Calculate distance
  getDistance: (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1)
};
const TauntSystem = (() => {
  let container;
  
  const init = () => {
    container = document.getElementById('taunt-container');
    container.innerHTML = '';
  };

  const showTaunt = (x, y, customText=null) => {
    const el = document.createElement('div');
    el.className = 'taunt-text taunt-animate';
    
    if(customText) {
      el.textContent = customText;
    } else {
      const texts = State.taunts.length ? State.taunts : ["Missed!"];
      el.textContent = texts[Math.floor(Math.random() * texts.length)];
    }

    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    container.appendChild(el);

    setTimeout(() => el.remove(), 1500);
  };

  return { init, showTaunt };
})();
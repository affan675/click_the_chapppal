const FlashbangManager = (() => {
  let overlay;
  let nextFlashTime = 0;

  const init = () => {
    overlay = document.getElementById('flash-overlay');
    overlay.style.opacity = '0';
    overlay.style.pointerEvents = 'none';
    scheduleNext();
  };

  const scheduleNext = () => {
    nextFlashTime = Date.now() + Utils.random(State.config.flashIntervalMin, State.config.flashIntervalMax);
  };

  const trigger = () => {
    AudioMgr.playSiren();
    
    // 2s Warning, then flash
    setTimeout(() => {
      if(!State.gameActive) return;
      State.flashActive = true;
      overlay.style.opacity = '1';
      overlay.style.pointerEvents = 'auto';
      ChappalObj.getElement().style.opacity = '0';
      
      setTimeout(() => {
        State.flashActive = false;
        overlay.style.opacity = '0';
        overlay.style.pointerEvents = 'none';
        ChappalObj.getElement().style.opacity = '1';
      }, 400);

      scheduleNext();
    }, 2000);
  };

  const update = () => {
    if(!State.flashActive && Date.now() > nextFlashTime) {
      trigger();
      nextFlashTime = Infinity; // Prevent re-trigger during warning
    }
  };

  return { init, update };
})();
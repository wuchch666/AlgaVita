
(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.textContent = isOpen ? '×' : '☰';
    });
  }

  const story = document.getElementById('story');
  if (!story) return;

  const scenes = [...story.querySelectorAll('.story-scene')];
  const bars = [...story.querySelectorAll('.story-progress span')];
  const count = document.getElementById('story-count');
  const next = document.getElementById('next-story');
  const skip = document.getElementById('skip-story');
  const replay = document.getElementById('replay-story');
  const hint = document.getElementById('story-hint');
  let current = 0;
  let timer = null;
  let ended = false;
  const duration = 4700;

  function update(index) {
    current = Math.max(0, Math.min(index, scenes.length - 1));
    scenes.forEach((scene, i) => scene.classList.toggle('active', i === current));
    bars.forEach((bar, i) => {
      bar.classList.toggle('active', i === current);
      bar.classList.toggle('done', i < current);
    });
    if (count) count.textContent = `${String(current + 1).padStart(2, '0')} / ${String(scenes.length).padStart(2, '0')}`;
    if (current === scenes.length - 1) {
      finish();
    } else {
      story.classList.remove('ended');
      ended = false;
      if (next) next.textContent = 'Next →';
      if (hint) hint.textContent = 'A story of transformation · 5 scenes';
    }
  }

  function stopTimer() {
    if (timer) window.clearTimeout(timer);
    timer = null;
  }

  function schedule() {
    stopTimer();
    if (ended) return;
    timer = window.setTimeout(() => {
      if (current < scenes.length - 1) {
        update(current + 1);
        schedule();
      } else {
        finish();
      }
    }, duration);
  }

  function finish() {
    stopTimer();
    ended = true;
    story.classList.add('ended');
    if (next) next.textContent = 'Replay ↻';
    if (hint) hint.textContent = 'The story ends here · Explore the project';
  }

  function replayStory() {
    story.classList.remove('ended');
    ended = false;
    update(0);
    schedule();
  }

  function skipStory() {
    stopTimer();
    update(scenes.length - 1);
  }

  if (next) next.addEventListener('click', () => {
    if (ended) replayStory();
    else {
      stopTimer();
      update(current + 1);
      if (!ended) schedule();
    }
  });
  if (skip) skip.addEventListener('click', skipStory);
  if (replay) replay.addEventListener('click', replayStory);

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    update(scenes.length - 1);
  } else {
    update(0);
    schedule();
  }
})();

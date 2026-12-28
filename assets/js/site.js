(function () {
  var root = document.documentElement;
  var toggle = document.querySelector('.theme-toggle');
  function sync() { toggle.setAttribute('aria-pressed', root.dataset.theme === 'dark'); }
  sync();
  toggle.addEventListener('click', function () {
    var dark = root.dataset.theme !== 'dark';
    if (dark) root.dataset.theme = 'dark'; else delete root.dataset.theme;
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) { /* storage blocked */ }
    sync();
  });

  // Button groups where one choice is active: glyph samples and cabin situations
  document.querySelectorAll('.picker, .scenes').forEach(function (group) {
    group.addEventListener('click', function (event) {
      var button = event.target.closest('button');
      if (!button) return;
      var figure = group.closest('figure');
      if (button.dataset.scene) figure.dataset.scene = button.dataset.scene;
      else figure.querySelector('.compare').style.setProperty('--c', button.dataset.c);
      group.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
      button.setAttribute('aria-pressed', 'true');
    });
  });

  // Mark the current second under the vision-language clip
  document.querySelectorAll('.answers').forEach(function (figure) {
    figure.querySelector('video').addEventListener('timeupdate', function (event) {
      var second = Math.floor(event.target.currentTime);
      figure.querySelectorAll('dd').forEach(function (row) {
        Array.prototype.forEach.call(row.children, function (cell, i) { cell.classList.toggle('now', i === second); });
      });
    });
  });

  // Play clips only while visible, and never for people who prefer less motion
  if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) entry.target.play().catch(function () {});
      else entry.target.pause();
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('video').forEach(function (video) { observer.observe(video); });
})();

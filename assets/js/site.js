(function () {
  var root = document.documentElement, ko = root.lang === 'ko';
  var toggle = document.querySelector('.theme-toggle');
  function sync() { toggle.setAttribute('aria-pressed', root.dataset.theme === 'dark'); }
  sync();
  toggle.addEventListener('click', function () {
    var dark = root.dataset.theme !== 'dark';
    if (dark) root.dataset.theme = 'dark'; else delete root.dataset.theme;
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) { /* storage blocked */ }
    sync();
  });

  // GA4 events. The email address is never sent: Google forbids personal data in Analytics.
  function track(name, params) { if (window.gtag) gtag('event', name, params); }
  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href]:not(.lang):not(.skip)'), project;
    if (!link) return;
    if (link.protocol === 'mailto:') track('contact_click', { contact_method: 'email' });
    else if (link.hostname === 'www.linkedin.com') track('contact_click', { contact_method: 'linkedin' });
    else if (link.hostname === 'github.com') track('github_click', { link_url: link.href });
    else if (link.hostname !== location.hostname) return;
    else if (/\/cv-json\/$/.test(link.pathname)) track('cv_click', { link_text: link.textContent.trim() });
    else if ((project = link.pathname.match(/\/portfolio\/([^/]+)\/$/))) track('project_click', { project_name: project[1] });
  });
  // Covers the "Print or save as PDF" button and Ctrl+P
  if (/\/cv-json\/$/.test(location.pathname)) window.addEventListener('beforeprint', function () { track('cv_print'); });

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

  // Dashboard tour: ring the panel that matters now, and jump to a feature on request
  document.querySelectorAll('.tour').forEach(function (tour) {
    var video = tour.querySelector('video'), ring = tour.querySelector('.tour-ring'), view = tour.querySelector('.tour-view');
    var buttons = Array.prototype.slice.call(tour.querySelectorAll('button')), active;
    function mark() {
      var next = buttons.filter(function (b) { return b.dataset.t <= video.currentTime + 0.05; }).pop();
      if (next === active) return;
      if (active) active.removeAttribute('aria-current');
      active = next;
      active.setAttribute('aria-current', 'true');
      var box = active.dataset.box.split(' ');
      ['left', 'top', 'width', 'height'].forEach(function (side, i) { ring.style[side] = box[i] + '%'; });
      ring.hidden = false;
      // On small screens the dashboard is wider than the page, so bring the panel into view
      view.scrollLeft = (+box[0] + box[2] / 2) / 100 * view.scrollWidth - view.clientWidth / 2;
    }
    buttons.forEach(function (b) {
      b.addEventListener('click', function () { video.currentTime = b.dataset.t; video.play().catch(function () {}); mark(); });
    });
    video.addEventListener('timeupdate', mark);
    video.addEventListener('seeked', mark);
    mark();
  });

  // Paper walkthroughs: one step at a time, playing only while visible
  var still = !window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.walk').forEach(function (walk) {
    var steps = walk.querySelectorAll('section'), bar = document.createElement('div');
    var wanted = !still, visible = still, current = 0, timer;
    function button(text, label, action) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = text;
      if (label) b.setAttribute('aria-label', label);
      b.addEventListener('click', action);
      bar.appendChild(b);
      return b;
    }
    function show(i) {
      current = i % steps.length;
      steps.forEach(function (step, n) {
        step.classList.toggle('active', n === current);
        if (n === current) dots[n].setAttribute('aria-current', 'step'); else dots[n].removeAttribute('aria-current');
      });
      run();
    }
    function run() {
      var on = wanted && visible;
      clearTimeout(timer);
      walk.classList.toggle('playing', on);
      play.textContent = wanted ? (ko ? '일시정지' : 'Pause') : (ko ? '재생' : 'Play');
      if (on) timer = setTimeout(function () { show(current + 1); }, 7500);
    }
    bar.className = 'walk-bar';
    var play = button(ko ? '일시정지' : 'Pause', '', function () { wanted = !wanted; run(); });
    var dots = Array.prototype.map.call(steps, function (step, n) {
      return button(n + 1, (ko ? (n + 1) + '단계: ' : 'Step ' + (n + 1) + ': ') + step.querySelector('h2').textContent, function () { show(n); });
    });
    walk.insertBefore(bar, walk.querySelector('figcaption'));
    walk.classList.add('ready');
    show(0);
    if (!still) new IntersectionObserver(function (entries) {
      visible = entries[entries.length - 1].isIntersecting;
      run();
    }, { threshold: 0.4 }).observe(walk);
  });

  // Play clips only while visible, and never for people who prefer less motion
  if (still) return;

  // Project cards play their clip over the image on mouse hover or keyboard focus. Nothing loads before that.
  document.querySelectorAll('img[data-clip]').forEach(function (img) {
    var card = img.parentNode, video;
    function play() {
      if (!video) {
        video = document.createElement('video');
        video.className = 'preview';
        video.muted = video.loop = video.playsInline = true;
        video.setAttribute('aria-hidden', 'true');
        video.src = img.dataset.clip;
        card.appendChild(video);
      }
      ['Left', 'Top', 'Width', 'Height'].forEach(function (side) { video.style[side.toLowerCase()] = img['offset' + side] + 'px'; });
      video.currentTime = 0;
      video.play().then(function () { video.classList.add('on'); }, function () {});
    }
    function stop() { if (video) { video.pause(); video.classList.remove('on'); } }
    card.addEventListener('pointerenter', function (event) { if (event.pointerType === 'mouse') play(); });
    card.addEventListener('pointerleave', stop);
    card.addEventListener('focusin', function (event) { if (event.target.matches(':focus-visible')) play(); });
    card.addEventListener('focusout', stop);
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) entry.target.play().catch(function () {});
      else entry.target.pause();
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('video').forEach(function (video) { observer.observe(video); });
})();

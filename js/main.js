/* Renders the seven projects from js/projects.js, handles placeholders, the
   project view, the lightbox, scroll reveals and the mailto form. No libraries. */
(function () {
  'use strict';

  var data = window.PORTFOLIO || { projects: [] };
  var projects = data.projects || [];
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* --- small helpers ---------------------------------------------------- */

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function assetPath(file) {
    return 'assets/' + file;
  }

  function thumbPath(file) {
    return 'assets/thumbs/' + file.replace(/\.[^.]+$/, '.jpg');
  }

  function ratioOf(img) {
    if (img.w && img.h) return img.w / img.h;
    return 1.5;
  }

  function markIfMissing(imgEl, host) {
    var mark = function () { host.classList.add('is-missing'); };
    imgEl.addEventListener('error', mark, { once: true });
    if (imgEl.complete && imgEl.naturalWidth === 0) mark();
  }

  function placeholder(project) {
    var ph = el('div', 'shot-ph');
    ph.setAttribute('aria-hidden', 'true');
    ph.appendChild(el('span', 'shot-ph-name', project.name));
    ph.appendChild(el('small', 'shot-ph-note', 'Image arriving'));
    return ph;
  }

  /* --- project cards ---------------------------------------------------- */

  function cardNode(project, index) {
    /* cover is optional: a project may show a different image on its card
       than the first image in its stack. */
    var cover = project.cover || project.images[0];
    var button = el('button', 'project-card reveal');
    button.type = 'button';
    button.setAttribute('aria-label', 'Open ' + project.name + ', ' + project.images.length + ' works');

    var media = el('div', 'project-cover');
    var image = document.createElement('img');
    image.src = thumbPath(cover.src);
    image.alt = cover.alt || '';
    if (cover.w) image.width = cover.w;
    if (cover.h) image.height = cover.h;
    image.loading = index < 2 ? 'eager' : 'lazy';
    image.decoding = 'async';
    media.appendChild(image);
    media.appendChild(placeholder(project));

    markIfMissing(image, button);

    var cap = el('div', 'project-cap');
    var capText = el('div', 'project-cap-text');
    capText.appendChild(el('span', 'project-name', project.name));
    if (project.subtitle) capText.appendChild(el('span', 'project-subtitle', project.subtitle));
    cap.appendChild(capText);
    cap.appendChild(el('span', 'project-count', project.images.length + ' works'));

    var arrow = el('span', 'project-arrow', '\u2197');
    arrow.setAttribute('aria-hidden', 'true');

    button.appendChild(media);
    button.appendChild(cap);
    button.appendChild(arrow);
    button.addEventListener('click', function () { openProject(index); });
    return button;
  }

  /* --- scroll lock -------------------------------------------------------- */
  /* Locks background scroll while a gallery/lightbox is open (body.lb-open
     already sets overflow:hidden + position:fixed; this remembers position). */
  var savedScrollY = 0;
  var scrollLocked = false;
  function lockScroll() {
    if (scrollLocked) return;
    scrollLocked = true;
    savedScrollY = window.scrollY || document.documentElement.scrollTop || 0;
    document.body.classList.add('lb-open');
  }
  function unlockScroll() {
    if (!scrollLocked) return;
    scrollLocked = false;
    document.body.classList.remove('lb-open');
    window.scrollTo(0, savedScrollY);
  }

  /* --- deep links --------------------------------------------------------- */
  /* Hash grammar: [section] | #<pid> | #<pid>/<n>  (pid = project id from
     js/projects.js, n = 1-based design number). Plain section hashes
     (#work, #about, ...) and unknown hashes leave the page untouched. */
  var SECTION_IDS = ['experience', 'work', 'about', 'services', 'contact', 'top'];
  var suppressHash = false;
  /* True while applyHash() is reacting to a hash the browser already set
     (back/forward, manual hash change). Hash writes are skipped then, so
     forward history is never overwritten and section hashes stay intact. */
  var applyingHash = false;
  function projectIndexById(id) {
    for (var i = 0; i < projects.length; i++) {
      if (projects[i].id === id) return i;
    }
    return -1;
  }
  /* Friendly aliases: the brief's example used the plural gallery name. */
  var SLUG_ALIASES = { posters: 'poster', brands: 'brand', uiux: 'web', typography: 'type', moreworks: 'more' };
  function parseHash() {
    var h = window.location.hash.replace(/^#/, '');
    if (!h) return null;
    var parts = h.split('/');
    var slug = SLUG_ALIASES[parts[0]] || parts[0];
    var idx = projectIndexById(slug);
    if (idx < 0) return null;
    var num = null;
    if (parts.length > 1 && parts[1]) {
      var n = parseInt(parts[1], 10);
      if (!isNaN(n) && n >= 1 && n <= projects[idx].images.length) num = n;
    }
    return { index: idx, num: num };
  }
  function hashFor(index, num) {
    var id = projects[index].id;
    return '#' + id + (num ? '/' + num : '');
  }
  function setHash(hash) {
    if (applyingHash) return;
    if (window.location.hash === hash) return;
    suppressHash = true;
    window.history.pushState(null, '', hash);
    /* pushState does not fire hashchange; clear the flag next tick. */
    window.setTimeout(function () { suppressHash = false; }, 0);
  }
  function clearHash() {
    suppressHash = true;
    window.history.pushState(null, '', window.location.pathname + window.location.search);
    window.setTimeout(function () { suppressHash = false; }, 0);
  }
  /* Rewrites the current history entry in place (no new entry). Used when
     stepping through lightbox images and when closing a view, so Back goes
     lightbox -> gallery -> page instead of retracing every image/close. */
  function replaceHash(hash) {
    if (applyingHash) return;
    if (window.location.hash === hash) return;
    suppressHash = true;
    window.history.replaceState(null, '', hash);
    window.setTimeout(function () { suppressHash = false; }, 0);
  }
  function replaceCleanUrl() {
    if (applyingHash) return;
    if (!window.location.hash) return;
    suppressHash = true;
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    window.setTimeout(function () { suppressHash = false; }, 0);
  }

  /* --- lightbox --------------------------------------------------------- */

  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lb-img');
  var lbTitle = document.getElementById('lb-title');
  var lbMeta = document.getElementById('lb-meta');
  var lbCount = document.getElementById('lb-count');
  var lbPhName = document.getElementById('lb-ph-name');
  var lbCaption = lb ? lb.querySelector('.lb-caption') : null;
  var lbClose = lb ? lb.querySelector('[data-lb="close"]') : null;
  var lbItems = [];
  var lbIndex = 0;
  var lastFocus = null;

  function renderLightbox() {
    var item = lbItems[lbIndex];
    if (!item) return;

    lb.classList.remove('is-missing');
    lbImg.classList.remove('is-loaded');
    lbCaption.classList.remove('is-anim');
    void lbCaption.offsetWidth;
    lbCaption.classList.add('is-anim');
    lbTitle.textContent = item.name;
    lbMeta.textContent = '';
    lbCount.textContent = (lbIndex + 1) + ' / ' + lbItems.length;
    lbPhName.textContent = item.name;

    lbImg.alt = item.alt || '';
    lbImg.onload = function () { lbImg.classList.add('is-loaded'); };
    lbImg.onerror = function () {
      lb.classList.add('is-missing');
      lbImg.removeAttribute('src');
    };
    lbImg.src = assetPath(item.src);
    if (lbImg.complete && lbImg.naturalWidth > 0) lbImg.classList.add('is-loaded');
  }

  function openLightbox(items, index) {
    if (!lb) return;
    lastFocus = document.activeElement;
    lbItems = items;
    lbIndex = index;
    renderLightbox();
    lb.hidden = false;
    lockScroll();
    if (!reduceMotion.matches) {
      lb.classList.remove('is-entering');
      void lb.offsetWidth;
      lb.classList.add('is-entering');
    }
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    if (!pvOpen) unlockScroll();
    /* Keep the URL in step with what is on screen: back to the gallery
       hash, or to the clean URL if there is no gallery underneath. */
    if (pvOpen && pvCurrent >= 0) replaceHash(hashFor(pvCurrent, null));
    else replaceCleanUrl();
    lbImg.removeAttribute('src');
    lb.classList.remove('is-missing');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  /* Warm the neighbours so prev/next feels instant. */
  function preloadNeighbours() {
    if (!lbItems.length) return;
    [lbIndex - 1, lbIndex + 1].forEach(function (i) {
      var n = lbItems.length;
      var item = lbItems[(i + n) % n];
      if (!item) return;
      var im = new Image();
      im.src = assetPath(item.src);
    });
  }

  function stepLightbox(delta) {
    var total = lbItems.length;
    if (!total) return;
    lbIndex = (lbIndex + delta + total) % total;
    renderLightbox();
    preloadNeighbours();
    /* Replace, don't push: browsing images must not flood the history,
       so one Back press lands on the gallery. */
    if (pvOpen && pvCurrent >= 0) replaceHash(hashFor(pvCurrent, lbIndex + 1));
  }

  if (lb) {
    lb.addEventListener('click', function (event) {
      var action = event.target.closest('[data-lb]');
      if (action) {
        var name = action.getAttribute('data-lb');
        if (name === 'close') closeLightbox();
        if (name === 'prev') stepLightbox(-1);
        if (name === 'next') stepLightbox(1);
        return;
      }
      if (event.target === lb) closeLightbox();
    });

    /* Touch swipe: left/right steps, down closes. Passive so taps still work. */
    var touchX = null, touchY = null;
    lb.addEventListener('touchstart', function (event) {
      var t = event.changedTouches[0];
      touchX = t.clientX; touchY = t.clientY;
    }, { passive: true });
    lb.addEventListener('touchend', function (event) {
      if (touchX === null) return;
      var t = event.changedTouches[0];
      var dx = t.clientX - touchX;
      var dy = t.clientY - touchY;
      touchX = touchY = null;
      if (Math.abs(dx) < 48 && Math.abs(dy) < 48) return;
      if (Math.abs(dx) >= Math.abs(dy)) stepLightbox(dx < 0 ? 1 : -1);
      else if (dy > 60) closeLightbox();
    }, { passive: true });

    document.addEventListener('keydown', function (event) {
      if (lb.hidden) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
        event.stopImmediatePropagation();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepLightbox(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepLightbox(-1);
      } else if (event.key === ' ' || event.key === 'Spacebar') {
        /* Space steps forward, unless focus is on a button (native press). */
        var tag = document.activeElement && document.activeElement.tagName;
        if (tag !== 'BUTTON' && tag !== 'A' && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
          event.preventDefault();
          stepLightbox(1);
        }
      } else if (event.key === 'Tab') {
        var focusable = lb.querySelectorAll('button, [href]');
        var list = Array.prototype.filter.call(focusable, function (node) {
          return node.offsetParent !== null;
        });
        if (!list.length) return;
        var first = list[0];
        var last = list[list.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* --- project view ----------------------------------------------------- */

  var pv = document.getElementById('project-view');
  var pvScroll = document.getElementById('pv-scroll');
  var pvBarLabel = document.getElementById('pv-bar-label');
  var pvIndex = document.getElementById('pv-index');
  var pvTitle = document.getElementById('pv-title');
  var pvMeta = document.getElementById('pv-meta');
  var pvGallery = document.getElementById('pv-gallery');
  var pvClose = pv ? pv.querySelector('[data-pv="close"]') : null;
  var pvOpen = false;
  var pvLastFocus = null;

  function openInLightbox(project, index) {
    var items = project.images.map(function (img) {
      return { src: img.src, alt: img.alt || '', name: project.name };
    });
    var im = new Image();
    im.src = assetPath(project.images[index].src);
    openLightbox(items, index);
    preloadNeighbours();
    setHash(hashFor(pvCurrent, index + 1));
  }

  var pvCurrent = -1;
  var pvLastKey = '';

  /* Row height targets, cycled down the gallery. Each row is filled edge to
     edge at one height, so tall and small rows alternate. */
  var PV_ROWS = [1.6, 0.78, 1.18, 0.86, 1.34, 0.74, 1.06, 0.9, 1.44, 0.8, 1.12, 0.76, 1.26, 0.88];

  /* Lays the gallery out in rows. Every tile keeps its own aspect ratio:
     wide shots become big tiles, tall shots become narrow ones, and the
     rows alternate in height. Rows always fill the full width with the
     same gap, so there are no holes. */
  function layoutGallery() {
    if (!pvGallery || !pvOpen) return;
    var project = projects[pvCurrent];
    if (!project) return;
    var images = project.images;
    var nodes = pvGallery.children;
    var n = Math.min(nodes.length, images.length);
    if (!n) return;
    var phone = window.matchMedia('(max-width: 620px)').matches;
    var gap = parseFloat(getComputedStyle(pvGallery).columnGap) || 12;
    var W = pvGallery.clientWidth;
    if (!W) return;
    var key = W + '|' + gap + '|' + (phone ? 1 : 0);
    if (key === pvLastKey) return;
    pvLastKey = key;
    var base = phone ? 150 : 235;
    var aspects = [];
    for (var k = 0; k < n; k++) aspects.push(ratioOf(images[k]));

    function rowHeight(start, count) {
      var a = 0;
      for (var j = start; j < start + count; j++) a += aspects[j];
      return (W - (count - 1) * gap) / a;
    }

    /* Picks where each row ends. A row is scored by how close its height
       is to the target for its row number, with a strong penalty when a
       row would get too tall or too small. This keeps the last rows from
       turning into one giant row. */
    var maxH = base * 1.7;
    var minH = base * 0.55;
    function rowCost(start, count, r) {
      var h = rowHeight(start, count);
      var target = base * PV_ROWS[r % PV_ROWS.length];
      var q = Math.log(h / target);
      var cost = q * q;
      if (h > maxH) cost += Math.pow((h - maxH) / 12, 2) * 3;
      if (h < minH) cost += Math.pow((minH - h) / 12, 2) * 2;
      return cost;
    }
    var best = [], pick = [];
    for (var a0 = 0; a0 <= n; a0++) { best.push([]); pick.push([]); }
    for (var r0 = 0; r0 <= n; r0++) best[n][r0] = 0;
    for (var p0 = 0; p0 < n; p0++) best[p0][n] = Infinity;
    for (var pos = n - 1; pos >= 0; pos--) {
      for (var r = n - 1; r >= 0; r--) {
        var bestVal = Infinity, bestC = 1;
        var maxC = Math.min(8, n - pos);
        for (var c = 1; c <= maxC; c++) {
          var val = rowCost(pos, c, r) + best[pos + c][r + 1];
          if (val < bestVal) { bestVal = val; bestC = c; }
        }
        best[pos][r] = bestVal;
        pick[pos][r] = bestC;
      }
    }

    var y = 0, i = 0, row = 0;
    while (i < n) {
      var count = pick[i][row];
      var h = rowHeight(i, count);
      var x = 0;
      for (var t = 0; t < count; t++) {
        var w = aspects[i + t] * h;
        var node = nodes[i + t];
        node.style.left = x + 'px';
        node.style.top = y + 'px';
        node.style.width = w + 'px';
        node.style.height = h + 'px';
        x += w + gap;
      }
      y += h + gap;
      i += count;
      row++;
    }
    pvGallery.style.height = Math.round(y - gap) + 'px';
  }

  window.addEventListener('resize', layoutGallery);
  if (window.ResizeObserver) {
    new ResizeObserver(layoutGallery).observe(pvGallery);
  }

  function pvThumb(img, project, index, eager, reduce) {
    var open = el('button', 'pv-thumb');
    open.type = 'button';
    open.setAttribute('aria-label', 'Open image ' + (index + 1) + ' of ' + project.images.length + ' from ' + project.name + ' full screen');

    var inner = el('span', 'pv-thumb-inner');
    var image = document.createElement('img');
    image.src = thumbPath(img.src);
    image.alt = img.alt || '';
    if (img.w) image.width = img.w;
    if (img.h) image.height = img.h;
    image.loading = eager ? 'eager' : 'lazy';
    image.decoding = 'async';
    /* fetchpriority hint: first thumbs win the race to be ready. */
    try { image.fetchPriority = eager ? 'high' : 'low'; } catch (e) {}
    if (!reduce) {
      open.classList.add('pv-thumb--fade');
      var shown = function () { open.classList.add('is-shown'); };
      image.addEventListener('load', shown, { once: true });
      if (image.complete && image.naturalWidth > 0) shown();
    }
    inner.appendChild(image);
    inner.appendChild(placeholder(project));

    open.appendChild(inner);
    open.addEventListener('click', function () {
      open.focus({ preventScroll: true });
      openInLightbox(project, index);
    });
    markIfMissing(image, open);
    return open;
  }

  function openProject(index) {
    var project = projects[index];
    if (!pv || !project) return;

    pvLastFocus = document.activeElement;
    var number = String(index + 1).padStart(2, '0');
    var total = String(projects.length).padStart(2, '0');

    pvBarLabel.textContent = project.name;
    pvIndex.textContent = 'Project ' + number + ' / ' + total;
    pvTitle.textContent = project.name;
    var count = project.images.length;
    pvMeta.textContent = count + ' works · ' + count + ' thumbnails — pick one to open it close';

    pvGallery.textContent = '';
    project.images.forEach(function (img, i) {
      pvGallery.appendChild(pvThumb(img, project, i, i < 8, reduceMotion.matches));
    });

    pvCurrent = index;
    pvLastKey = '';
    pvScroll.scrollTop = 0;
    pv.hidden = false;
    pvOpen = true;
    lockScroll();
    setHash(hashFor(index, null));
    pv.classList.remove('is-opening');
    var head = pv.querySelector('.pv-head');
    head.classList.remove('is-anim');
    void head.offsetWidth;
    head.classList.add('is-anim');
    if (!reduceMotion.matches) {
      pv.classList.remove('is-entering');
      void pv.offsetWidth;
      pv.classList.add('is-entering', 'is-opening');
    }
    layoutGallery();
    /* Run again once the scrollbar and fonts have settled. */
    if (window.requestAnimationFrame) window.requestAnimationFrame(layoutGallery);
    window.setTimeout(layoutGallery, 80);
    if (pvClose) pvClose.focus();
  }

  function closeProject() {
    if (!pv || !pvOpen) return;
    pvOpen = false;
    pvCurrent = -1;
    pv.hidden = true;
    unlockScroll();
    /* Closing the gallery returns to the clean URL (current entry only). */
    replaceCleanUrl();
    pvGallery.textContent = '';
    if (pvLastFocus && typeof pvLastFocus.focus === 'function') pvLastFocus.focus();
  }

  if (pv) {
    pv.addEventListener('click', function (event) {
      var action = event.target.closest('[data-pv]');
      if (action && action.getAttribute('data-pv') === 'close') closeProject();
    });

    document.addEventListener('keydown', function (event) {
      if (!pvOpen || (lb && !lb.hidden) || event.defaultPrevented) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeProject();
        return;
      }

      if (event.key === 'Tab') {
        var list = [pvClose, pvScroll].filter(function (node) {
          return node && node.offsetParent !== null;
        });
        if (!list.length) return;
        var first = list[0];
        var last = list[list.length - 1];
        var active = document.activeElement;
        if (list.indexOf(active) === -1 && !pvScroll.contains(active)) {
          event.preventDefault();
          first.focus();
        } else if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* --- deep-link sync ----------------------------------------------------- */

  function applyHash(fromPop) {
    applyingHash = true;
    try { applyHashInner(fromPop); } finally { applyingHash = false; }
  }

  function applyHashInner(fromPop) {
    var target = parseHash();
    if (!target) {
      /* Section hash (#work, #about...) or no hash: close any open view and
         leave the page (and the section scroll) to the browser. */
      if (lb && !lb.hidden) closeLightbox();
      if (pvOpen) closeProject();
      return;
    }
    if (pvCurrent !== target.index || !pvOpen) {
      openProject(target.index);
    }
    if (target.num && (!lb || lb.hidden || lbIndex !== target.num - 1)) {
      /* openInLightbox would push a new hash entry; on load/popstate we
         must not add history, so open the lightbox directly. */
      var project = projects[target.index];
      var items = project.images.map(function (img) {
        return { src: img.src, alt: img.alt || '', name: project.name };
      });
      lastFocus = document.activeElement;
      openLightbox(items, target.num - 1);
      preloadNeighbours();
    } else if (!target.num && lb && !lb.hidden) {
      closeLightbox();
    }
  }

  window.addEventListener('hashchange', function () {
    if (suppressHash) return;
    applyHash(false);
  });
  window.addEventListener('popstate', function () {
    /* Back/forward: hash already changed by the browser. */
    suppressHash = false;
    applyHash(true);
  });

  /* --- render ----------------------------------------------------------- */

  var grid = document.getElementById('projects');
  if (grid) {
    var frag = document.createDocumentFragment();
    projects.forEach(function (project, i) {
      frag.appendChild(cardNode(project, i));
    });
    grid.appendChild(frag);
  }

  /* Open a deep-linked gallery/image straight away (unknown hash = no-op). */
  (function () {
    var target = parseHash();
    if (!target) return;
    applyingHash = true;
    try {
      openProject(target.index);
      if (target.num) {
        var project = projects[target.index];
        var items = project.images.map(function (img) {
          return { src: img.src, alt: img.alt || '', name: project.name };
        });
        openLightbox(items, target.num - 1);
      }
    } finally { applyingHash = false; }
  })();

  /* Warm the first thumbnail of every project cover at idle, so opening
     any gallery feels instant. Low priority, only after first paint. */
  (function () {
    var warm = function () {
      projects.forEach(function (project) {
        var cover = project.cover || (project.images && project.images[0]);
        if (!cover) return;
        var im = new Image();
        try { im.fetchPriority = 'low'; } catch (e) {}
        im.decoding = 'async';
        im.src = thumbPath(cover.src);
      });
    };
    if ('requestIdleCallback' in window) window.requestIdleCallback(warm, { timeout: 2000 });
    else window.setTimeout(warm, 1200);
  })();

  /* --- scroll reveal ---------------------------------------------------- */

  var revealNodes = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    /* Small stagger inside a group (timeline rows, facts, services, cards). */
    Array.prototype.forEach.call(revealNodes, function (node) {
      var siblings = node.parentElement
        ? node.parentElement.querySelectorAll(':scope > .reveal') : [];
      var pos = Array.prototype.indexOf.call(siblings, node);
      if (pos > 0) node.style.setProperty('--reveal-delay', (pos * 0.07) + 's');
      observer.observe(node);
    });
    /* Safety net: reveal anything already in view if IO never fires.
       Below-fold items keep their later fade (IO observes them for real). */
    window.setTimeout(function () {
      var vh = window.innerHeight || 0;
      Array.prototype.forEach.call(revealNodes, function (node) {
        if (node.classList.contains('is-in')) return;
        var r = node.getBoundingClientRect();
        if (r.top < vh && r.bottom > 0) node.classList.add('is-in');
      });
    }, 4500);
  } else {
    Array.prototype.forEach.call(revealNodes, function (node) {
      node.classList.add('is-in');
    });
  }

  /* --- header state, active section, scroll progress -------------------- */

  var header = document.querySelector('.site-header');
  var progressBar = document.getElementById('scroll-progress-bar');
  var navLinks = document.querySelectorAll('.site-nav a');
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      var y = window.scrollY || document.documentElement.scrollTop || 0;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      var btt = document.getElementById('back-to-top');
      if (btt) btt.classList.toggle('is-visible', y > window.innerHeight * 0.9);
      if (progressBar && !reduceMotion.matches) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        var p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        progressBar.style.transform = 'scaleX(' + p + ')';
      }
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    var sectionIds = ['experience', 'work', 'about', 'services', 'contact'];
    var navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        Array.prototype.forEach.call(navLinks, function (link) {
          var on = link.getAttribute('href') === id;
          link.classList.toggle('is-active', on);
          if (on) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-38% 0px -52% 0px', threshold: 0 });
    sectionIds.forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) navObs.observe(sec);
    });
  }

  /* --- hero entrance ----------------------------------------------------- */

  (function () {
    var hero = document.querySelector('.hero');
    if (!hero) return;
    if (reduceMotion.matches) { hero.classList.add('hero-in'); return; }
    var play = function () {
      window.requestAnimationFrame(function () { hero.classList.add('hero-in'); });
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', play, { once: true });
    } else play();
    /* Safety net: if this never runs, the lines must still show. */
    window.setTimeout(function () { hero.classList.add('hero-in'); }, 1200);
  })();

  /* --- copy email --------------------------------------------------------- */

  (function () {
    var btn = document.getElementById('copy-email');
    var status = document.getElementById('copy-email-status');
    if (!btn) return;
    var EMAIL = 'atiqshahriyer1@gmail.com';
    var timer = null;
    function show(msg) {
      if (!status) return;
      status.textContent = msg;
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(function () { status.textContent = ''; }, 2200);
    }
    function fallbackCopy() {
      var ta = document.createElement('textarea');
      ta.value = EMAIL;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      show(ok ? 'Copied!' : EMAIL);
    }
    btn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(EMAIL).then(function () {
          show('Copied!');
        }, fallbackCopy);
      } else {
        fallbackCopy();
      }
    });
  })();

  /* --- footer year ------------------------------------------------------ */

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* --- inquiry form (mailto, no backend) -------------------------------- */

  var form = document.getElementById('inquiry');
  var status = document.getElementById('form-status');

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var need = form.elements.need.value.trim();
      var budget = form.elements.budget.value;

      var subject = 'Project inquiry — ' + name;
      var body = [
        'Name: ' + name,
        'Email: ' + email,
        '',
        'What I need:',
        need,
        '',
        'Budget: ' + budget
      ].join('\n');

      window.location.href = 'mailto:atiqshahriyer1@gmail.com'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body);

      if (status) {
        status.textContent = 'Opening your mail app…';
        window.setTimeout(function () {
          status.textContent = 'If nothing opened, email atiqshahriyer1@gmail.com.';
        }, 1500);
      }
    });
  }
})();

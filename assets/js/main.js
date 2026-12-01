/* lening.li: site behaviour. Plain JavaScript with no build step; edit this file directly.
   Loaded with `defer` from _includes/scripts.html. Page-specific parts return early when
   their elements are absent. The Misc page's book search lives in books.js. */
(function () {
  'use strict';

  initNav();
  initContactMenu();
  initLightbox();
  initBibtexCopy();
  initCvTabs();
  initScholarMetrics();

  /* Top navigation: links that don't fit move into the menu button's dropdown.
     Rebuilt from scratch on every resize, so links come back when the window grows
     in one jump (a phone rotated to landscape, a maximised browser). */
  function initNav() {
    var nav = document.getElementById('site-nav');
    if (!nav) return;
    var button = nav.querySelector('button');
    var bar = nav.querySelector('.visible-links');
    var menu = nav.querySelector('.hidden-links');

    function setMenu(open) {
      menu.classList.toggle('hidden', !open);
      button.classList.toggle('close', open);
      button.setAttribute('aria-expanded', String(open));
    }

    function layout() {
      while (menu.firstElementChild) bar.appendChild(menu.firstElementChild);
      button.classList.add('hidden');
      var moved = 0;
      if (contentWidth(bar) > contentWidth(nav)) {
        button.classList.remove('hidden');
        var room = contentWidth(nav) - contentWidth(button) - 30;
        while (bar.lastElementChild && contentWidth(bar) > room) {
          menu.insertBefore(bar.lastElementChild, menu.firstElementChild);
          moved++;
        }
      }
      if (!moved) setMenu(false);
      button.setAttribute('count', moved);
    }

    button.addEventListener('click', function () { setMenu(menu.classList.contains('hidden')); });
    window.addEventListener('resize', layout);
    layout();
  }

  /* Sidebar contact links: a "Contact" button toggles them where the rail isn't fixed
     (the button is hidden by CSS on wide screens, where the links are always shown). */
  function initContactMenu() {
    var wrap = document.querySelector('.author__urls-wrapper');
    if (!wrap) return;
    var button = wrap.querySelector('button');
    var links = wrap.querySelector('.author__urls');
    var collapsible = null;

    function setOpen(open) {
      links.style.display = open ? 'block' : 'none';
      button.setAttribute('aria-expanded', String(open));
      button.classList.toggle('open', open);
    }

    function sync() {
      var c = getComputedStyle(button).display !== 'none';
      if (c === collapsible) return;   // only on a real layout change, not every mobile toolbar resize
      collapsible = c;
      if (c) setOpen(false);
      else { links.style.display = ''; button.setAttribute('aria-expanded', 'true'); button.classList.remove('open'); }
    }

    button.addEventListener('click', function () { setOpen(button.getAttribute('aria-expanded') !== 'true'); });
    wrap.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && collapsible && button.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        button.focus();
        e.preventDefault();
      }
    });
    window.addEventListener('resize', sync);
    sync();
  }

  /* Lightbox for links to images (the research galleries): arrows step through the
     images in the same figure; Esc, the backdrop or the image itself closes it. */
  function initLightbox() {
    var links = Array.prototype.filter.call(document.querySelectorAll('a[href]'), function (a) {
      return /\.(jpe?g|png|gif|webp)$/i.test(a.getAttribute('href'));
    });
    if (!links.length || typeof HTMLDialogElement !== 'function') return;

    var box = document.createElement('dialog');
    box.className = 'lightbox';
    box.setAttribute('aria-label', 'Image viewer');
    box.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<button type="button" class="lightbox__btn lightbox__prev" aria-label="Previous image">&lsaquo;</button>' +
      '<button type="button" class="lightbox__btn lightbox__next" aria-label="Next image">&rsaquo;</button>' +
      '<button type="button" class="lightbox__btn lightbox__close" aria-label="Close">&times;</button>';
    document.body.appendChild(box);
    var img = box.querySelector('img');
    var caption = box.querySelector('figcaption');
    var group = [];
    var index = 0;

    function show(i) {
      index = (i + group.length) % group.length;
      var a = group[index];
      var thumb = a.querySelector('img');
      img.src = a.href;
      img.alt = thumb ? thumb.alt : '';
      caption.textContent = a.title || '';
      caption.hidden = !a.title;
    }

    links.forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;   // let "open in new tab" through
        e.preventDefault();
        var figure = a.closest('figure');
        group = figure ? links.filter(function (l) { return figure.contains(l); }) : [a];
        box.classList.toggle('lightbox--single', group.length < 2);
        show(group.indexOf(a));
        box.showModal();
      });
    });
    box.querySelector('.lightbox__prev').addEventListener('click', function () { show(index - 1); });
    box.querySelector('.lightbox__next').addEventListener('click', function () { show(index + 1); });
    box.querySelector('.lightbox__close').addEventListener('click', function () { box.close(); });
    box.addEventListener('click', function (e) { if (e.target === box || e.target === img) box.close(); });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(index - 1);
      else if (e.key === 'ArrowRight') show(index + 1);
    });
    box.addEventListener('close', function () { img.removeAttribute('src'); });
  }

  /* Publications: "Copy" button on each BibTeX block. */
  function initBibtexCopy() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.bib-copy');
      if (!btn) return;
      var pre = btn.parentNode.querySelector('pre');
      if (!pre) return;
      function done(ok) {
        btn.textContent = ok ? 'Copied' : 'Press Ctrl+C';
        btn.classList.add('is-done');
        setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('is-done'); }, 1600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(pre.textContent).then(function () { done(true); }, function () { done(false); });
      } else {
        var range = document.createRange();
        range.selectNodeContents(pre);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        try { done(document.execCommand('copy')); } catch (err) { done(false); }
      }
    });
  }

  /* CV page: tabs that swap the embedded PDF (English CV / resume / Chinese CV). */
  function initCvTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.cv-tab'));
    var viewer = document.getElementById('cv-viewer');
    if (!tabs.length || !viewer) return;
    var download = document.getElementById('cv-download');
    var panel = document.getElementById('cv-panel');

    function show(tab) {
      tabs.forEach(function (t) {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
        t.setAttribute('tabindex', '-1');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      tab.setAttribute('tabindex', '0');
      panel.setAttribute('aria-labelledby', tab.id);
      var src = tab.getAttribute('data-src');
      /* <object> does not reliably reload when its data changes, so swap the node */
      var fresh = viewer.cloneNode(true);
      fresh.setAttribute('data', src);
      fresh.setAttribute('aria-label', tab.textContent.trim() + ' (PDF)');
      viewer.parentNode.replaceChild(fresh, viewer);
      viewer = fresh;
      var fallback = document.getElementById('cv-fallback');
      if (fallback) fallback.href = src;
      download.href = src;
      download.setAttribute('download', tab.getAttribute('data-name'));
      try { history.replaceState(null, '', '#' + (src.indexOf('Chinese') > -1 ? 'zh' : src.indexOf('Resume') > -1 ? 'resume' : 'en')); } catch (e) {}
    }

    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(t); });
      t.addEventListener('keydown', function (e) {
        var next = e.key === 'ArrowRight' ? (i + 1) % tabs.length
          : e.key === 'ArrowLeft' ? (i - 1 + tabs.length) % tabs.length
          : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : -1;
        if (next < 0) return;
        e.preventDefault();
        show(tabs[next]);
        tabs[next].focus();
      });
    });
    if (location.hash === '#resume') show(tabs[1]);
    else if (location.hash === '#zh') show(tabs[2]);
  }

  /* Publications: refresh the citation counts from Semantic Scholar; the numbers in
     _data/scholar.yml stay on the page if the request fails. */
  function initScholarMetrics() {
    var box = document.querySelector('.scholar-metrics');
    if (!box || !box.getAttribute('data-s2') || !window.fetch) return;
    var url = 'https://api.semanticscholar.org/graph/v1/author/' + box.getAttribute('data-s2') + '?fields=citationCount,hIndex,paperCount';
    fetch(url).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d) return;
      box.querySelectorAll('.scholar-metric__n').forEach(function (el) {
        var k = el.getAttribute('data-k');
        if (d[k] != null) el.textContent = d[k].toLocaleString();
      });
      var asof = box.querySelector('.scholar-metric__asof');
      if (asof) asof.textContent = ' · live';
    }).catch(function () {});
  }

  function contentWidth(el) {
    var cs = getComputedStyle(el);
    return el.getBoundingClientRect().width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) -
      parseFloat(cs.borderLeftWidth) - parseFloat(cs.borderRightWidth);
  }
})();

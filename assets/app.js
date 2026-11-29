/* PORTAL QR prototype — renders content/portal.json with hash routes.
   Routes: #/ (landing) · #/index (main menu) · #/credits
           #/p/<pathway>/<page>                 a normal pathway (a click-through path)
           #/p/<pathway>                        a "picker" pathway (e.g. Playful Plants)
           #/p/<pathway>/<item>/<page>          a page inside one picker item
   Every page ends with Next (if there is a next page) · Back · Home.
   Explored state is stored on the visitor's device only (localStorage).
   Accessibility: every screen has one h1; on each screen change focus moves to
   that h1 so screen readers announce it; images need `alt` (see README). */
(function () {
  'use strict';

  var main = document.getElementById('main');
  var side = document.getElementById('side');
  var DATA = null;

  var TICK = '<svg class="tick" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M1 6.6 4.6 10 11 1.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ARROW = '<span aria-hidden="true">→</span>';
  var LARROW = '<span aria-hidden="true">←</span>';
  var HOME = '<svg class="homeicon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M2 7.2 8 2l6 5.2M3.6 6v8h3.2v-4.2h2.4V14h3.2V6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var NEWTAB = '<span class="sr"> (opens in a new tab)</span>';
  var SEEN = '<span class="sr">, seen</span>';

  // ---------- explored state (device only) ----------
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('portal.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('portal.' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };
  function seenSet() { return store.get('seen', []); }
  function isSeen(key) { return seenSet().indexOf(key) >= 0; }
  function markSeen(key) { var s = seenSet(); if (s.indexOf(key) < 0) { s.push(key); store.set('seen', s); } }

  // ---------- content model ----------
  // A "sequence" is one click-through path of pages. A normal pathway has one;
  // a picker pathway has one per item (e.g. one per plant).
  function isPicker(p) { return p.type === 'picker'; }
  function seqs(p) {
    return isPicker(p)
      ? p.items.map(function (it) { return { p: p, item: it, pages: it.pages, prefix: p.slug + '/' + it.slug }; })
      : [{ p: p, item: null, pages: p.pages, prefix: p.slug }];
  }
  function pageKey(seq, pg) { return seq.prefix + '/' + pg.slug; }
  function pageHref(seq, pg) { return '#/p/' + pageKey(seq, pg); }
  function seqDone(seq) { return seq.pages.every(function (pg) { return isSeen(pageKey(seq, pg)); }); }
  function pathwayDone(p) { return seqs(p).every(seqDone); }
  function pathHref(p) { return isPicker(p) ? '#/p/' + p.slug : pageHref(seqs(p)[0], p.pages[0]); }
  function findPath(slug) { return DATA.pathways.filter(function (p) { return p.slug === slug; })[0]; }
  function bySlug(list, slug) { return list.filter(function (x) { return x.slug === slug; })[0]; }

  // Turn a hash into what it shows
  function resolve(hash) {
    var h = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    if (!h.length) return { view: 'landing' };
    if (h[0] === 'index') return { view: 'index' };
    if (h[0] === 'credits') return { view: 'credits' };
    var p = h[0] === 'p' && findPath(h[1]);
    if (!p) return { view: 'landing' };
    if (isPicker(p)) {
      var it = h[2] && bySlug(p.items, h[2]);
      if (!it) return { view: 'picker', p: p };
      var sq = seqs(p).filter(function (s) { return s.item === it; })[0];
      var i1 = Math.max(0, sq.pages.findIndex(function (x) { return x.slug === h[3]; }));
      return { view: 'page', p: p, seq: sq, idx: i1, pg: sq.pages[i1] };
    }
    var s0 = seqs(p)[0];
    var i0 = Math.max(0, s0.pages.findIndex(function (x) { return x.slug === h[2]; }));
    return { view: 'page', p: p, seq: s0, idx: i0, pg: s0.pages[i0] };
  }

  // ---------- helpers ----------
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function chip(colour) { return '<span class="chip c-' + colour + '" aria-hidden="true"></span>'; }
  function extLink(url, label, cls) { return '<a' + (cls ? ' class="' + cls + '"' : '') + ' href="' + esc(url) + '" target="_blank" rel="noopener">' + label + NEWTAB + '</a>'; }
  function sub(text) { return text ? '<p class="subhead">' + esc(text) + '</p>' : ''; }

  // Images: { src, alt, caption, placeholder, decorative }
  //  - src set   → real image; `alt` is required (decorative images use decorative: true)
  //  - src empty → red placeholder box, announced as "Image coming soon: …"
  function image(b, cls) {
    var cap = b.caption ? '<figcaption class="caption">' + esc(b.caption) + '</figcaption>' : '';
    if (b.src) {
      var alt = b.decorative ? '' : (b.alt || '');
      if (!b.decorative && !b.alt) console.warn('PORTAL: image is missing alt text →', b.src);
      return '<figure class="fig ' + (cls || '') + '"><img src="' + esc(b.src) + '" alt="' + esc(alt) + '" loading="lazy">' + cap + '</figure>';
    }
    return '<figure class="fig ' + (cls || '') + '"><div class="ph img ' + (cls || '') + '" role="img" aria-label="Image coming soon: ' + esc(b.placeholder) + '">' +
      '<span aria-hidden="true">' + esc(b.placeholder) + '</span></div>' + cap + '</figure>';
  }

  function block(b) {
    switch (b.type) {
      case 'text': return '<p>' + esc(b.text) + '</p>';
      case 'heading': return '<h2 class="blockhead">' + esc(b.text) + '</h2>';
      case 'note': return '<p class="note">' + esc(b.text) + '</p>';
      case 'link': return extLink(b.url, esc(b.label) + ' ' + ARROW, 'textlink');
      case 'image': return image(b);
      case 'profile':
        // a portrait over the hairline grid, with a small badge (e.g. B Corp logo) overlapping its corner
        return '<div class="profile"><div class="profile-grid" aria-hidden="true"></div>' + image(b.photo, 'portrait') +
          '<div class="badge">' + image(b.badge, 'badge-img') + '</div></div>';
      case 'placeholder': return '<div class="ph content"><div><strong>Coming soon</strong> ' + esc(b.text) + '</div></div>';
      case 'table':
        // explicit roles keep table semantics when CSS stacks rows into cards on phones
        return '<div class="tablewrap" tabindex="0" role="region" aria-label="' + esc(b.caption || 'Table') + '"><table role="table">' + (b.caption ? '<caption class="sr">' + esc(b.caption) + '</caption>' : '') +
          '<thead role="rowgroup"><tr role="row">' + b.columns.map(function (c) { return '<th role="columnheader" scope="col">' + esc(c) + '</th>'; }).join('') +
          '</tr></thead><tbody role="rowgroup">' + b.rows.map(function (r) { return '<tr role="row">' + r.map(function (c, i) { return '<td role="cell" data-label="' + esc(b.columns[i]) + '">' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
      default: return '';
    }
  }

  // Blocks laid out with images beside the text on desktop
  function body(blocks, after) {
    function isMedia(b) { return b.type === 'image' || b.type === 'profile'; }
    var media = blocks.filter(isMedia);
    var text = blocks.filter(function (b) { return !isMedia(b); }).map(block).join('') + (after || '');
    return media.length
      ? '<div class="page-grid"><div class="media">' + media.map(block).join('') + '</div><div class="copy">' + text + '</div></div>'
      : text;
  }

  // Standard page buttons: Next (primary) · Back · Home
  function pageNav(o) {
    return '<nav class="pagenav" aria-label="Page">' +
      (o.next ? '<a class="btn" href="' + o.next.href + '"><span>Next<span class="nexttitle">: ' + esc(o.next.title) + '</span></span> ' + ARROW + '</a>' : '') +
      (o.extra || '') +
      '<div class="navrow">' +
      (o.back ? '<a class="btn2" href="' + o.back.href + '">' + LARROW + ' Back<span class="sr"> to ' + esc(o.back.title) + '</span></a>' : '') +
      '<a class="btn2" href="#/index">' + HOME + 'Home<span class="sr">: main menu</span></a>' +
      '</div></nav>';
  }

  // ---------- side index (desktop) ----------
  function renderSide(activeSlug) {
    side.innerHTML =
      '<nav aria-label="Site index"><a class="kerry" href="' + esc(DATA.project.homeUrl) + '"><img src="assets/tori/kerry-lemon.svg" alt="Kerry Lemon\'s website"></a>' +
      '<a href="#/" class="ttl-link"><span class="ttl">' + esc(DATA.project.title) + '</span><span class="sr"> home</span></a>' +
      '<p class="sub"><a href="#/index">Main menu</a></p><ul>' +
      DATA.pathways.map(function (p) {
        return '<li><a class="row" href="' + pathHref(p) + '"' + (p.slug === activeSlug ? ' aria-current="page"' : '') + '>' + chip(p.colour) +
          '<span class="name">' + esc(p.title) + '</span>' + (pathwayDone(p) ? SEEN + TICK : '') + '</a></li>';
      }).join('') + '</ul><a class="foot" href="#/credits">Credits</a></nav>';
  }

  // ---------- views ----------
  function landing() {
    var L = DATA.landing, P = DATA.project;
    return '<div class="landing"><div class="landing-grid"><div>' +
      '<p class="eyebrow">' + esc(P.kind) + ' · ' + esc(P.year) + '</p>' +
      '<h1 class="display" tabindex="-1">' + esc(P.title) + '</h1>' +
      '<p class="byline"><img class="tori" src="assets/tori/a-new-sculpture-by.svg" alt="A new sculpture by"> <span>' + esc(P.artist) + '</span></p>' +
      '<div class="mobile-only">' + image(L.illustration, 'hero') + '</div>' +
      '<section class="label" aria-labelledby="about-h"><h2 id="about-h">' + esc(L.subheading) + '</h2><p class="lead">' + esc(L.about) + '</p></section>' +
      '<a class="btn" href="#/index"><span>' + esc(L.button) + '</span> ' + ARROW + '</a>' +
      '</div><div class="desk-only">' + image(L.illustration, 'hero') + '</div></div></div>';
  }

  function index() {
    var M = DATA.menu, resume = '', last = store.get('last', null);
    if (last) {
      var r = resolve(last);
      if (r.view === 'page' && !pathwayDone(r.p)) {
        resume = '<a class="resume" href="' + last + '"><span class="bar c-' + r.p.colour + '" aria-hidden="true"></span><span class="txt">' +
          '<img class="tori small" src="assets/tori/pick-up-where-you-left-off.svg" alt="Pick up where you left off:"> <span class="where">' + esc(r.p.title) + ', ' + esc(r.pg.title) + '</span></span>' + ARROW + '</a>';
      }
    }
    return '<h1 tabindex="-1">' + esc(M.title) + '</h1>' +
      '<div class="menu-grid"><div class="menu-ill">' + image(M.illustration, 'signpost') + '</div><div>' +
      '<p class="lead">' + esc(M.intro) + '</p>' +
      '<nav aria-label="Pathways"><ul class="rows anim">' + DATA.pathways.map(function (p, i) {
        var done = pathwayDone(p);
        return '<li style="animation-delay:' + (0.08 + i * 0.06) + 's"><a href="' + pathHref(p) + '">' + chip(p.colour) + '<span class="name">' + esc(p.title) + '</span>' +
          (done ? '<span class="status"><span aria-hidden="true">Seen</span>' + SEEN + TICK + '</span>' : '<span class="arrow" aria-hidden="true">→</span>') + '</a></li>';
      }).join('') + '</ul></nav>' +
      '<a class="credits-link" href="#/credits">Credits</a>' + resume + '</div></div>';
  }

  function picker(p) {
    var I = p.intro;
    return '<p class="eyebrow">' + chip(p.colour) + '<span class="sr">Pathway: </span>' + esc(p.title) + '</p>' +
      '<h1 tabindex="-1">' + esc(I.title) + '</h1>' + sub(I.subheading) + I.blocks.map(block).join('') +
      '<nav aria-label="Choose a plant"><ul class="picker">' + seqs(p).map(function (s) {
        var it = s.item, img = it.image;
        var pic = img.src
          ? '<img src="' + esc(img.src) + '" alt="" loading="lazy">'
          : '<span class="ph img pick" aria-hidden="true"><span>' + esc(img.placeholder) + '</span></span>';
        return '<li><a href="' + pageHref(s, it.pages[0]) + '">' + pic +
          '<span class="pname">' + esc(it.title) + (seqDone(s) ? SEEN + TICK : '') + '</span></a></li>';
      }).join('') + '</ul></nav>' +
      pageNav({ back: { href: '#/index', title: 'the main menu' } });
  }

  function page(r) {
    var p = r.p, s = r.seq, pg = r.pg, i = r.idx;
    markSeen(pageKey(s, pg));
    var prev = s.pages[i - 1], next = s.pages[i + 1];
    var back = prev ? { href: pageHref(s, prev), title: prev.title }
             : s.item ? { href: '#/p/' + p.slug, title: p.intro.title }
             : { href: '#/index', title: 'the main menu' };
    var extra = s.item ? '<a class="btn2 wide" href="#/p/' + p.slug + '">Pick another plant</a>' : '';
    var count = s.pages.length > 1 ? '<p class="hint">Page ' + (i + 1) + ' of ' + s.pages.length + '</p>' : '';
    var eyebrow = esc(p.title) + (s.item ? ' · ' + esc(s.item.title) : '');
    return '<p class="eyebrow">' + chip(p.colour) + '<span class="sr">Pathway: </span>' + eyebrow + '</p>' + count +
      '<h1 tabindex="-1">' + esc(pg.title) + '</h1>' + sub(pg.subheading) +
      body(pg.blocks, pageNav({ next: next && { href: pageHref(s, next), title: next.title }, back: back, extra: extra }));
  }

  function credits() {
    return '<p class="eyebrow">' + esc(DATA.project.title) + '</p><h1 tabindex="-1">Credits</h1>' + sub(DATA.creditsIntro) + '<dl class="credits">' +
      DATA.credits.map(function (c) {
        return '<dt>' + esc(c.role) + '</dt><dd>' + (c.url ? extLink(c.url, esc(c.name)) : esc(c.name)) + '</dd>';
      }).join('') + '</dl>' + pageNav({ back: { href: '#/index', title: 'the main menu' } });
  }

  // ---------- screen names (for titles, Back label and announcements) ----------
  function screenName(hash) {
    var r = resolve(hash);
    if (r.view === 'landing') return 'the start';
    if (r.view === 'index') return 'the main menu';
    if (r.view === 'credits') return 'Credits';
    if (r.view === 'picker') return r.p.title;
    var name = r.p.title + (r.seq.item ? ', ' + r.seq.item.title : '');
    return r.pg.title !== name ? name + ', ' + r.pg.title : name;
  }

  // ---------- app-style navigation (top bar Back) ----------
  // `trail` is the list of screens visited in this session, so the top Back retraces
  // the visitor's own path. If they arrived directly (e.g. a QR or shared link),
  // it goes up a level instead: plant page -> plant picker -> main menu -> landing.
  var backBtn = document.getElementById('back');
  var indexLink = document.querySelector('.topbar .indexlink');
  var trail = [];
  var first = true;
  var goingBack = false;

  function current() { var h = location.hash.replace(/^#\/?/, ''); return h ? '#/' + h : '#/'; }
  function parentOf(hash) {
    var r = resolve(hash);
    if (r.view === 'landing') return null;
    if (r.view === 'index') return '#/';
    if (r.view === 'page' && r.seq.item) return '#/p/' + r.p.slug;
    return '#/index';
  }
  function backTarget() { return trail.length > 1 ? trail[trail.length - 2] : parentOf(current()); }
  backBtn.addEventListener('click', function () {
    if (trail.length > 1) { history.back(); return; }
    var up = parentOf(current());
    if (up) { trail = []; goingBack = true; location.replace(up); }
  });

  // ---------- router ----------
  function route() {
    var here = current(), dir;
    if (goingBack) { dir = 'bwd'; goingBack = false; trail.push(here); }
    else if (trail.length > 1 && trail[trail.length - 2] === here) { dir = 'bwd'; trail.pop(); }
    else if (trail[trail.length - 1] !== here) { dir = 'fwd'; trail.push(here); }
    else { dir = 'fwd'; }

    var r = resolve(here), html, title = DATA.project.title;
    if (r.view === 'index') { html = index(); title = 'Main menu · ' + title; }
    else if (r.view === 'credits') { html = credits(); title = 'Credits · ' + title; }
    else if (r.view === 'picker') { html = picker(r.p); title = r.p.title + ' · ' + title; }
    else if (r.view === 'page') { html = page(r); store.set('last', here); title = screenName(here) + ' · ' + title; }
    else { html = landing(); }

    main.classList.remove('fwd', 'bwd', 'first'); void main.offsetWidth;
    main.innerHTML = html; main.classList.add(first ? 'first' : dir);

    // Top Back: hidden on the landing screen; label says where it goes
    backBtn.hidden = r.view === 'landing';
    var bt = backTarget();
    backBtn.setAttribute('aria-label', 'Back to ' + (bt ? screenName(bt) : 'the start'));
    if (r.view === 'index') indexLink.setAttribute('aria-current', 'page'); else indexLink.removeAttribute('aria-current');

    document.title = title + ' · Kerry Lemon';
    renderSide(r.p ? r.p.slug : null);
    window.scrollTo(0, 0);

    // On every screen change (not first load): move focus to the new heading so
    // screen readers announce the new screen (and keyboard users start from the top)
    if (!first) {
      var h1 = main.querySelector('h1');
      if (h1) h1.focus({ preventScroll: true });
    }
    first = false;
  }

  fetch('content/portal.json', { cache: 'no-cache' })
    .then(function (r) { return r.json(); })
    .then(function (d) { DATA = d; window.addEventListener('hashchange', route); route(); })
    .catch(function () { main.innerHTML = '<p role="alert">Sorry, the content could not be loaded. Please check your connection and try again.</p>'; });
})();

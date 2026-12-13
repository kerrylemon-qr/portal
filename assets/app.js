/* PORTAL QR — renders content/portal.json with hash routes, using the
   Kerry Lemon QR design system (design-system/: tokens.css + components.css).
   Every class this file writes is a design-system component (see design-system/README.md).

   Routes: #/ (landing) · #/index (main menu) · #/credits
           #/p/<pathway>/<page>                 a normal pathway (a click-through path)
           #/p/<pathway>                        a "picker" pathway (e.g. Playful Plants)
           #/p/<pathway>/<item>/<page>          a page inside one picker item
   Every page ends with a Page nav: Next (if there is a next page) · Back · Home.
   Explored state is stored on the visitor's device only (localStorage).
   Accessibility: every screen has one h1; on each screen change focus moves to
   that h1 so screen readers announce it; images need `alt` (see README). */
(function () {
  'use strict';

  var main = document.getElementById('main');
  var side = document.getElementById('side');
  var DATA = null;

  // ---------- icons (design-system/icons/*.svg, inlined so they take currentColor) ----------
  function icon(d) { return '<svg class="icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="' + d + '"/></svg>'; }
  var ARROW_RIGHT = icon('M3 11.2h10M13 11.2 9 7.2M13 11.2l-4 4');
  var ARROW_LEFT = icon('M13 11.2H3M3 11.2l4-4M3 11.2l4 4');
  var HOME = icon('M2 8.4 8 3.2l6 5.2M3.6 7.2v8h3.2V11h2.4v4.2h3.2v-8');
  var TICK = icon('M2 11.5 6 15.2 14 5.7');
  var NEWTAB = '<span class="sr"> (opens in a new tab)</span>';
  var SEEN = '<span class="sr">, seen</span>';
  // Handwriting (Tori font): only where something is personal or earned — see design-system/README.md.
  // On when content/portal.json has "handwriting": true (or the address has ?handwriting).
  var HAND = false, PREVIEW = /[?&]preview\b/.test(location.search);
  function doneMark(cls) { return '<span class="hand-mark' + (cls ? ' ' + cls : '') + '" aria-hidden="true">done!</span><span class="sr">, explored</span>'; }
  function placeholderNote(b) { return b.placeholder ? '<span class="sr">Placeholder: </span>' : ''; }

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
  // " · " between words: shown as a dot, said as a pause (some screen readers read "middle dot" aloud)
  function dots(s) { return esc(s).split(' · ').join('<span aria-hidden="true"> · </span><span class="sr">, </span>'); }
  function escBr(s) { return esc(s).replace(/\n/g, '<br>'); }
  function extLink(url, label, cls) { return '<a' + (cls ? ' class="' + cls + '"' : '') + ' href="' + esc(url) + '" target="_blank" rel="noopener">' + label + NEWTAB + '</a>'; }
  function photoGrid(size) { return '<span class="photo-grid photo-grid--' + size + '" aria-hidden="true"></span>'; }

  // Page heading: eyebrow, "Page n of n", title (h1), optional subheading
  function pageHeading(o) {
    return '<header class="page-heading">' +
      (o.eyebrow ? '<p class="eyebrow"><span class="sr">Pathway: </span>' + dots(o.eyebrow) + '</p>' : '') +
      // the count is said as part of the h1 (where focus lands), so screen readers hear "…, page 2 of 2"
      (o.count ? '<p class="page-heading__count" aria-hidden="true">' + esc(o.count) + '</p>' : '') +
      '<h1 class="page-heading__title" tabindex="-1">' + esc(o.title) + (o.count ? '<span class="sr">, ' + esc(o.count.toLowerCase()) + '</span>' : '') + '</h1>' +
      (o.subheading ? '<p class="page-heading__subheading">' + esc(o.subheading) + '</p>' : '') +
      '</header>';
  }

  // Image: { src, alt, caption, placeholder, decorative }
  //  - src set   → the image at its own shape (never cropped); `alt` is required
  //  - src empty → red placeholder labelled with the expected file name, announced as "Image coming soon: …"
  //  variant: 'framed' (Grid=Blocks: teal grid behind, desktop) or 'inset' (lines up under a framed one)
  function picture(b, cls) {
    if (b.src) {
      var alt = b.decorative ? '' : (b.alt || '');
      if (!b.decorative && !b.alt) console.warn('PORTAL: image is missing alt text →', b.src);
      return '<img class="' + cls + '" src="' + esc(b.src) + '" alt="' + esc(alt) + '" loading="lazy">';
    }
    return '<div class="image__placeholder' + (cls === 'illustration__img' ? ' illustration__img' : '') + '" role="img" aria-label="Image coming soon: ' + esc(b.placeholder) + '"><span aria-hidden="true">' + esc(b.placeholder) + '</span></div>';
  }
  // "only": "phone" | "desktop" shows a block at one size only (hidden blocks are hidden from screen readers too)
  function onlyCls(b) { return b.only ? ' only-' + b.only : ''; }
  function gridName(size, n) { return size + (n > 1 ? '-' + n : ''); }
  function image(b, variant) {
    // Illustration: Portrait grid behind (top + middle pieces + bottom, see fitIllustrations), credit under the grid
    if (b.illustration && variant === 'framed') {
      var n = b.grid || 1, piece = function (part) { return '<span class="photo-grid-piece photo-grid-piece--' + part + ' photo-grid-piece--' + part + '-' + n + '"></span>'; };
      // phones: a Landscape grid that hugs the picture (keeps the scroll short); desktop: the Portrait stack
      return '<figure class="illustration' + onlyCls(b) + '" data-grid="' + n + '"><div class="illustration__stack">' +
        '<span class="photo-grid photo-grid--' + gridName('landscape', n) + ' illustration__phone-grid" aria-hidden="true"></span>' +
        '<span class="photo-grid-stack" aria-hidden="true">' + piece('top') + piece('middle') + piece('bottom') + '</span><div class="illustration__body' + (b.layout ? ' illustration__body--collage illustration__body--' + b.layout : '') + '">' + picture(b, 'illustration__img') +
        (b.under || []).map(function (u) { return picture(u, 'illustration__img illustration__img--under'); }).join('') + '</div></div>' +
        ((b.src && b.credit) || b.caption ? '<figcaption class="caption">' + esc([b.caption, b.src && b.credit].filter(Boolean).join(' ')) + '</figcaption>' : '') + '</figure>';
    }
    return '<figure class="image' + (variant ? ' image--' + variant : '') + (b.portrait ? ' image--portrait' : '') + onlyCls(b) + '">' +
      (variant === 'framed' ? photoGrid(gridName('landscape', b.grid)) : '') + picture(b, 'image__img') +
      (b.caption ? '<figcaption class="caption">' + esc(b.caption) + '</figcaption>' : '') + '</figure>';
  }

  function block(b, variant) {
    switch (b.type) {
      case 'text': return '<p>' + escBr(b.text) + '</p>';
      case 'lead': return '<p class="text-lead">' + escBr(b.text) + '</p>';
      case 'heading': return '<h2 class="block-heading">' + esc(b.text) + '</h2>';
      case 'list':
        var tag = b.ordered ? 'ol' : 'ul';
        return '<' + tag + ' class="list">' + b.items.map(function (x) { return '<li class="list-item">' + esc(x) + '</li>'; }).join('') + '</' + tag + '>';
      case 'note': return '<p class="note">' + esc(b.text) + '</p>';
      case 'link': return extLink(b.url, esc(b.label) + ARROW_RIGHT, 'text-link');
      case 'image': return image(b, variant);
      case 'profile':
        // Profile: portrait with a badge (B Corp logo) on its corner, over the Small photo grid
        return '<div class="profile">' + photoGrid('small') +
          '<div class="profile__portrait">' + picture(b.photo, 'profile__img') + '</div>' +
          '<div class="profile__badge">' + picture(b.badge, 'profile__badge-img') + '</div></div>';
      case 'photos':
        // Photo gallery (layout A): up to four photos scattered over the photo grid (Small on phones, Wide on desktop), then the credit
        return '<figure class="photo-gallery"><div class="photo-gallery__stage">' + photoGrid('small') + photoGrid('wide') +
          b.photos.slice(0, 4).map(function (ph) { return picture(ph, 'photo-gallery__photo'); }).join('') + '</div>' +
          (b.credit ? '<figcaption class="caption">' + esc(b.credit) + '</figcaption>' : '') + '</figure>';
      case 'quote':
        // Someone else's words (a pupil, a neighbour, Kerry): handwriting means "a person said this"
        // a quote still waiting for its words only shows in preview (?preview), never on the live site
        if (!HAND || (b.placeholder && !PREVIEW)) return '';
        return '<figure class="hand-quote' + (b.placeholder ? ' hand--placeholder' : '') + '"><blockquote><p>' + placeholderNote(b) + esc(b.text) + '</p></blockquote>' +
          '<figcaption class="caption">' + esc(b.by) + '</figcaption></figure>';
      case 'placeholder': return '<div class="placeholder-content"><p class="placeholder-content__heading">Coming soon</p><p>' + esc(b.text) + '</p></div>';
      case 'table':
        // explicit roles keep table semantics in every browser
        return '<div class="table-wrap" tabindex="0" role="region" aria-label="' + esc(b.caption || 'Table') + '"><table class="table" role="table">' +
          (b.caption ? '<caption class="sr">' + esc(b.caption) + '</caption>' : '') +
          '<thead role="rowgroup"><tr role="row">' + b.columns.map(function (c) { return '<th role="columnheader" scope="col">' + esc(c) + '</th>'; }).join('') +
          '</tr></thead><tbody role="rowgroup">' + b.rows.map(function (r) { return '<tr role="row">' + r.map(function (c) { return '<td role="cell">' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') +
          '</tbody></table></div>';
      default: return '';
    }
  }

  // Content page body. Media (images, profile, gallery) goes in its own column on desktop:
  // the first lone image there gets the photo grid (framed); later images line up with it (inset).
  function isMedia(b) { return b.type === 'image' || b.type === 'profile' || b.type === 'photos'; }
  function mediaColumn(blocks) {
    // an image with "under": true sits inside the illustration before it, so one grid runs behind both
    blocks = blocks.reduce(function (out, b) {
      var prev = out[out.length - 1];
      if (b.under && prev && prev.illustration) { prev = Object.assign({}, prev, { under: (prev.under || []).concat([b]) }); out[out.length - 1] = prev; }
      else out.push(b);
      return out;
    }, []);
    var framed = { phone: false, desktop: false };
    return '<div class="media">' + blocks.map(function (b) {
      if (b.type !== 'image') return block(b);
      var sizes = b.only ? [b.only] : ['phone', 'desktop'];
      var first = sizes.some(function (z) { return !framed[z]; });
      sizes.forEach(function (z) { framed[z] = true; });
      return block(b, first ? 'framed' : 'inset');
    }).join('') + '</div>';
  }
  // wideMedia: a wider picture column on desktop (the Playful Plants pages, whose pictures have words in them)
  function pageBody(heading, blocks, after, wide, wideMedia) {
    var media = blocks.filter(isMedia);
    var copy = '<div class="copy stack">' + blocks.filter(function (b) { return !isMedia(b); }).map(function (b) { return block(b); }).join('') + (after || '') + '</div>';
    return '<div class="page-grid' + (media.length ? ' page-grid--media' : '') + (wide ? ' page-grid--wide' : '') + (media.length && wideMedia ? ' page-grid--media-wide' : '') + '">' +
      heading + (media.length ? mediaColumn(media) : '') + copy + '</div>';
  }

  // Page nav: Standard (Next · Back · Home) | Last page (Back · Home) | Plant (Pick another plant · Back · Home)
  function buttonPrimary(href, label) {
    return '<a class="button-primary" href="' + href + '"><span class="button__content"><span>' + label + '</span>' + ARROW_RIGHT + '</span></a>';
  }
  function pageNav(o) {
    return '<nav class="page-nav" aria-label="Page">' +
      (o.next ? buttonPrimary(o.next.href, 'Next<span class="next-title">: ' + esc(o.next.title) + '</span>') : '') +
      (o.plant ? buttonPrimary(o.plant, 'Pick another plant') : '') +
      '<div class="page-nav__back-home">' +
      (o.back ? '<a class="button-secondary" href="' + o.back.href + '"><span class="button__content">' + ARROW_LEFT + '<span>Back<span class="sr"> to ' + esc(o.back.title) + '</span></span></span></a>' : '') +
      '<a class="button-secondary" href="#/index"><span class="button__content">' + HOME + '<span>Home<span class="sr">: main menu</span></span></span></a>' +
      '</div></nav>';
  }

  // ---------- Side index (desktop, content pages only) ----------
  function renderSide(activeSlug) {
    side.innerHTML =
      '<nav aria-label="Site index"><a class="side-index__logo" href="' + esc(DATA.project.homeUrl) + '"><img src="assets/img/kerry-lemon-logo.png" alt="Kerry Lemon\'s website. Click to visit."></a>' +
      '<div class="side-index__title"><a class="side-index__project" href="#/">' + esc(DATA.project.title) + '<span class="sr"> home</span></a>' +
      '<a class="side-index__menu-link" href="#/index">Main menu</a></div><ul class="side-index__rows">' +
      DATA.pathways.map(function (p) {
        return '<li><a class="side-row" href="' + pathHref(p) + '"' + (p.slug === activeSlug ? ' aria-current="page"' : '') + '>' +
          '<span class="side-row__name">' + esc(p.title) + '</span>' + (pathwayDone(p) ? (HAND ? doneMark('side-row__mark') : SEEN + TICK) : '') + '</a></li>';
      }).join('') + '</ul><a class="side-index__credits" href="#/credits">Credits</a></nav>';
  }

  // ---------- views ----------
  function landing() {
    var L = DATA.landing, P = DATA.project;
    return '<div class="landing-grid">' +
      '<div class="landing__intro"><p class="eyebrow">' + dots(P.kind + ' · ' + P.year) + '</p>' +
      '<h1 class="landing__title" tabindex="-1">' + esc(P.title) + '</h1>' +
      '<p class="byline"><span class="byline__lead">a new sculpture by</span> <span class="byline__artist">' + esc(P.artist) + '</span></p></div>' +
      '<div class="media">' + image(L.illustration, 'framed') + '</div>' +
      '<div class="landing__about"><section class="about" aria-labelledby="about-h"><h2 class="section-heading" id="about-h">' + esc(L.subheading) + '</h2>' +
      '<p class="text-lead">' + esc(L.about) + '</p></section>' + buttonPrimary('#/index', esc(L.button)) + '</div></div>';
  }

  function index() {
    var M = DATA.menu, resume = '', last = store.get('last', null);
    if (last) {
      var r = resolve(last);
      if (r.view === 'page' && !pathwayDone(r.p)) {
        resume = '<a class="resume-card" href="' + last + '"><span class="resume-card__text">' +
          '<span class="resume-card__lead-in">Pick up where you left off<span class="sr">:</span></span> <span class="resume-card__where">' + esc(r.p.title) + (r.pg.title !== r.p.title ? ', ' + esc(r.pg.title) : '') + '</span></span>' + ARROW_RIGHT + '</a>';
      }
    }
    return '<div class="menu-grid"><h1 class="page-heading__title menu-grid__title" tabindex="-1">' + esc(M.title) + '</h1><div class="media">' + image(M.illustration, 'framed') + '</div><div class="copy">' + resume +
      '<p class="text-lead">' + esc(M.intro) + '</p>' +
      '<nav aria-label="Pathways"><ul class="menu-rows">' + DATA.pathways.map(function (p) {
        return '<li><a class="menu-row" href="' + pathHref(p) + '"><span class="menu-row__name">' + esc(p.title) + '</span>' +
          (pathwayDone(p) ? (HAND ? doneMark('menu-row__mark') : '<span class="menu-row__status"><span aria-hidden="true">Seen</span>' + SEEN + TICK + '</span>') : ARROW_RIGHT) + '</a></li>';
      }).join('') + '</ul></nav>' +
      '<a class="caption credits-link" href="#/credits">Credits</a></div></div>';
  }

  function picker(p) {
    var I = p.intro;
    var cards = '<nav aria-label="Choose a plant"><ul class="picker">' + seqs(p).map(function (s) {
      var it = s.item, img = it.image;
      var pic = img.src
        ? '<img class="picker-card__illustration" src="' + esc(img.src) + '" alt="" loading="lazy">'
        : '<span class="image__placeholder" aria-hidden="true">' + esc(img.placeholder) + '</span>';
      return '<li><a class="picker-card" href="' + pageHref(s, it.pages[0]) + '">' + pic +
        '<span class="picker-card__name' + (HAND ? ' picker-card__name--hand' : '') + '">' + esc(it.title) + (seqDone(s) && !HAND ? SEEN + TICK : '') + '</span>' + (seqDone(s) && HAND ? doneMark('picker-card__mark') : '') + '</a></li>';
    }).join('') + '</ul></nav>';
    return pageBody(pageHeading({ eyebrow: p.title, title: I.title, subheading: I.subheading }), I.blocks,
      cards + pageNav({ back: { href: '#/index', title: 'the main menu' } }));
  }

  function page(r) {
    var p = r.p, s = r.seq, pg = r.pg, i = r.idx;
    markSeen(pageKey(s, pg));
    var prev = s.pages[i - 1], next = s.pages[i + 1];
    var back = prev ? { href: pageHref(s, prev), title: prev.title }
             : s.item ? { href: '#/p/' + p.slug, title: p.intro.title }
             : { href: '#/index', title: 'the main menu' };
    var heading = pageHeading({
      eyebrow: p.title + (s.item ? ' · ' + s.item.title : ''),
      count: s.pages.length > 1 ? 'Page ' + (i + 1) + ' of ' + s.pages.length : '',
      title: pg.title, subheading: pg.subheading
    });
    var nav = pageNav({ next: next && { href: pageHref(s, next), title: next.title }, back: back, plant: s.item && !next ? '#/p/' + p.slug : null });
    return pageBody(heading, pg.blocks, nav, pg.blocks.some(function (b) { return b.type === 'table'; }), pg.wideMedia);
  }

  function credits() {
    var list = '<dl class="credits">' + DATA.credits.map(function (c) {
      return '<div class="credit-item"><dt class="credit-item__role">' + esc(c.role) + '</dt><dd>' + (c.url ? extLink(c.url, esc(c.name)) : esc(c.name)) + '</dd></div>';
    }).join('') + '</dl>';
    return pageBody(pageHeading({ eyebrow: DATA.project.title, title: 'Credits', subheading: DATA.creditsIntro }), [],
      list + pageNav({ back: { href: '#/index', title: 'the main menu' } }));
  }

  // ---------- illustration grids: as long as the text beside them ----------
  // Desktop: add Portrait middle pieces until the grid (plus credit) is about as tall as the text next to it.
  // Phones: the Portrait stack isn't used (a Landscape grid hugs the picture instead).
  function fitIllustrations() {
    var desktop = window.matchMedia('(min-width: 960px)').matches;
    Array.prototype.forEach.call(main.querySelectorAll('.illustration'), function (fig) {
      if (!fig.offsetParent) return;                                       // hidden at this size
      var stack = fig.querySelector('.photo-grid-stack'), n = 0;
      var media = fig.closest('.media'), grid = media && media.parentNode;
      if (desktop && grid) {
        var top = Infinity, bottom = -Infinity;
        Array.prototype.forEach.call(grid.children, function (el) {
          if (el === media) return;
          var r = el.getBoundingClientRect(); top = Math.min(top, r.top); bottom = Math.max(bottom, r.bottom);
        });
        var others = 0; Array.prototype.forEach.call(media.children, function (el) { if (el !== fig) others += el.offsetHeight + 20; });
        var cap = fig.querySelector('figcaption'), avail = bottom - top - others - (cap ? cap.offsetHeight + 8 : 0);
        var w = stack.offsetWidth || 1, rows = avail * 520 / w / 40;        // grid height in 40px rows
        n = Math.max(0, Math.round((rows - 12) / 4) - 1);                   // top 8 rows + bottom 4, middle 4 each; a little shorter than the text
        // but never shorter than the pictures on it (scene + drawing): the body plus its inset
        var body = fig.querySelector('.illustration__body');
        var need = (body.offsetHeight + parseFloat(getComputedStyle(body).marginTop)) * 520 / w / 40;
        n = Math.max(n, Math.ceil((need - 12) / 4));
      }
      var mids = stack.querySelectorAll('.photo-grid-piece--middle');
      if (mids.length === n) return;
      Array.prototype.forEach.call(mids, function (m) { m.remove(); });
      var bottomPiece = stack.querySelector('.photo-grid-piece--bottom');
      for (var i = 0; i < n; i++) {
        var m = document.createElement('span');
        m.className = 'photo-grid-piece photo-grid-piece--middle photo-grid-piece--middle-' + fig.getAttribute('data-grid');
        stack.insertBefore(m, bottomPiece);
      }
    });
  }
  var fitTimer; function refit() { clearTimeout(fitTimer); fitTimer = setTimeout(fitIllustrations, 120); }
  window.addEventListener('resize', refit);
  main.addEventListener('load', refit, true);   // images below an illustration change the space left once they load
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (DATA) fitIllustrations(); });

  // ---------- screen names (for titles) ----------
  function screenName(hash) {
    var r = resolve(hash);
    if (r.view === 'landing') return 'the start';
    if (r.view === 'index') return 'the main menu';
    if (r.view === 'credits') return 'Credits';
    if (r.view === 'picker') return r.p.title;
    var name = r.p.title + (r.seq.item ? ', ' + r.seq.item.title : '');
    name = r.pg.title !== name ? name + ', ' + r.pg.title : name;
    // two pages with the same title (e.g. How to do a Rubbing) still get different tab titles
    var same = r.seq.pages.filter(function (x) { return x.title === r.pg.title; }).length > 1;
    return same ? name + ', page ' + (r.idx + 1) + ' of ' + r.seq.pages.length : name;
  }

  // ---------- screen history (only used to pick the slide direction) ----------
  var trail = [];
  var first = true;
  function current() { var h = location.hash.replace(/^#\/?/, ''); return h ? '#/' + h : '#/'; }

  // ---------- analytics ----------
  // Tells Google Tag Manager about every screen (first load included) as a
  // "virtual_page_view", with the screen's own address and title, so each
  // screen is its own page in Google Analytics: #/p/plants/2 is sent as
  // <site>/p/plants/2. Sends nothing visible; no effect on layout.
  function trackScreen(here) {
    var base = location.origin + location.pathname.replace(/index\.html$/, '').replace(/\/$/, '');
    var path = here.replace(/^#/, '');            // '#/' -> '/', '#/credits' -> '/credits'
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'virtual_page_view',
      page_location: base + path + location.search,
      page_path: path,
      page_title: document.title
    });
  }

  // ---------- router ----------
  function route() {
    if (location.hash === '#main') return;   // the skip link, not a screen
    var here = current(), dir;
    if (trail.length > 1 && trail[trail.length - 2] === here) { dir = 'bwd'; trail.pop(); }
    else if (trail[trail.length - 1] !== here) { dir = 'fwd'; trail.push(here); }
    else { dir = 'fwd'; }

    var r = resolve(here), html, title = DATA.project.title;
    if (r.view === 'index') { html = index(); title = 'Main menu · ' + title; }
    else if (r.view === 'credits') { html = credits(); title = 'Credits · ' + title; }
    else if (r.view === 'picker') { html = picker(r.p); title = r.p.title + ' · ' + title; }
    else if (r.view === 'page') { html = page(r); store.set('last', here); title = screenName(here) + ' · ' + title; }
    else { html = landing(); }

    main.className = 'page' + (r.view === 'landing' ? ' page--landing' : r.view === 'index' ? ' page--menu' : '');
    void main.offsetWidth;
    main.innerHTML = html; main.classList.add(first ? 'first' : dir);

    document.title = title + ' · Kerry Lemon';
    trackScreen(here);
    // The desktop side index repeats the main menu, so it is hidden on the landing
    // screen and the main menu (the top bar with Kerry's logo shows instead).
    document.body.classList.toggle('no-side', r.view === 'landing' || r.view === 'index');
    renderSide(r.p ? r.p.slug : null);
    fitIllustrations();
    window.scrollTo(0, 0);

    // On every screen change (not first load): move focus to the new heading so
    // screen readers announce the new screen (and keyboard users start from the top)
    if (!first) {
      var h1 = main.querySelector('h1');
      if (h1) h1.focus({ preventScroll: true });
    }
    first = false;
  }

  // Skip link: jump to the screen's heading without changing the address (the address is the router)
  var skip = document.querySelector('.skip');
  if (skip) skip.addEventListener('click', function (e) {
    e.preventDefault();
    var h1 = main.querySelector('h1'); (h1 || main).focus();
  });

  fetch('content/portal.json', { cache: 'no-cache' })
    .then(function (r) { return r.json(); })
    .then(function (d) {
      // pathways marked "hidden": true are left out everywhere until their content is ready
      d.pathways = d.pathways.filter(function (p) { return !p.hidden; });
      DATA = d; HAND = d.handwriting === true || /[?&]handwriting\b/.test(location.search);
      window.addEventListener('hashchange', route); route(); })
    .catch(function () { main.innerHTML = '<p role="alert">Sorry, the content could not be loaded. Please check your connection and try again.</p>'; });
})();

(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hoverable = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var lang = 'en';
  var t = function (k) { return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k; };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };

  /* ---------- Language ---------- */
  function lines(node, arr) { node.textContent = ''; arr.forEach(function (s) { node.appendChild(el('span', '', s)); }); }
  function setLang(next, save) {
    lang = I18N[next] ? next : 'en';
    var rtl = lang === 'ar' || lang === 'ku';
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    document.title = t('title');
    $$('[data-i18n]').forEach(function (n) { n.textContent = t(n.getAttribute('data-i18n')); });
    $$('[data-i18n-aria]').forEach(function (n) { n.setAttribute('aria-label', t(n.getAttribute('data-i18n-aria'))); });
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    lines($('#slogan'), t('slogan'));
    lines($('#filmQuote'), t('filmQuote'));
    lines($('#contactT'), t('contactT'));
    $$('#svc .svc__row').forEach(function (r, i) {
      var s = (SVC[lang] || SVC.en)[r.getAttribute('data-k')];
      $('.svc__title', r).textContent = s[0]; $('.svc__desc', r).textContent = s[1];
      var ul = $('.svc__items', r); ul.textContent = '';
      s[2].forEach(function (x) { ul.appendChild(el('li', '', x)); });
    });
    $$('#steps li').forEach(function (li, i) { var a = t('ap' + (i + 1)); $('h3', li).textContent = a[0]; $('p', li).textContent = a[1]; });
    $$('#formNeed option').forEach(function (o) { o.textContent = (SVC[lang] || SVC.en)[o.getAttribute('data-k')][0]; });
    $$('#stats dt').forEach(function (dt) { dt.textContent = t(dt.getAttribute('data-k')); });
    $$('.card').forEach(function (c) {
      var w = c._work;
      $('.card__type', c).textContent = t(w.type);
      var ai = $('.card__ai', c); if (ai) ai.textContent = t('aiTag');
      c.setAttribute('aria-label', w.client + ', ' + t(w.type) + '. ' + t(w.kind === 'video' ? 'play' : 'open'));
    });
    $('#menuBtn .menu-btn__label').textContent = t(menuOpen ? 'close' : 'menu');
    showMeta();
    if (save) { try { localStorage.setItem('sumer.lang', lang); } catch (e) {} }
  }

  /* ---------- Menu ---------- */
  var menu = $('#menu'), menuBtn = $('#menuBtn'), menuOpen = false;
  function toggleMenu(open) {
    menuOpen = open;
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    $('.menu-btn__label', menuBtn).textContent = t(open ? 'close' : 'menu');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) { $('a', menu).focus(); }
  }
  menuBtn.addEventListener('click', function () { toggleMenu(!menuOpen); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) toggleMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menuOpen) { toggleMenu(false); menuBtn.focus(); } });

  /* ---------- Hero ---------- */
  var slidesBox = $('#heroSlides'), barsBox = $('#heroBars'), heroTitle = $('#heroTitle'), heroType = $('#heroType'), heroCount = $('#heroCount');
  var slides = HERO.slice();
  var cur = -1, started = 0, span = 6000, running = !calm, heroVisible = true, opening = true;

  slides.forEach(function (s, i) {
    var d = el('div', 'slide' + (s.kind === 'image' ? ' slide--still' : ''));
    s.node = d; slidesBox.appendChild(d);
    var b = el('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-label', s.title);
    b.appendChild(el('i')); b.addEventListener('click', function () { go(i); });
    s.bar = b; barsBox.appendChild(b);
  });

  function build(s) {                                         // media is attached only when a slide is near
    if (s.built) return; s.built = true;
    if (s.kind === 'image') {
      var img = el('img', 'slide__media'); img.src = s.src; img.alt = ''; s.node.appendChild(img);
    } else {
      var bg = el('img', 'slide__bg'); bg.src = s.poster; bg.alt = ''; s.node.appendChild(bg);
      var v = el('video', 'slide__media'); v.muted = true; v.playsInline = true; v.loop = true; v.preload = 'auto'; v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
      v.poster = s.poster; v.src = s.src + (s.start ? '#t=' + s.start : ''); v.setAttribute('aria-hidden', 'true');
      if (s.pos) { v.style.objectPosition = s.pos; bg.style.objectPosition = s.pos; }
      s.node.appendChild(v); s.video = v;
    }
  }
  function showMeta() {
    if (cur < 0) return;
    var s = slides[cur];
    heroType.textContent = t(s.type);
    if (s.ai) heroType.appendChild(el('b', '', t('aiTag')));
    heroCount.textContent = pad(cur + 1) + ' / ' + pad(slides.length);
    var lb = $('#heroLabel'); lb.textContent = ''; var nm = el('span', '', s.title); nm.lang = 'en'; lb.appendChild(nm); lb.appendChild(document.createTextNode(' · ' + t(s.type))); if (s.ai) lb.appendChild(el('b', '', t('aiTag')));
  }
  function go(i) {
    var n = slides.length; i = (i + n) % n;
    if (cur >= 0) { slides[cur].node.classList.remove('is-on'); if (slides[cur].video) slides[cur].video.pause(); }
    cur = i;
    var s = slides[i];
    build(s); build(slides[(i + 1) % n]);
    s.node.classList.add('is-on');
    if (s.video && !calm) { s.video.currentTime = s.start || 0; var p = s.video.play(); if (p && p.catch) p.catch(function () {}); }
    span = s.kind === 'video' ? 3900 : 3000;
    started = performance.now();
    heroTitle.textContent = s.title;
    heroTitle.parentNode.style.opacity = s.bare ? '0' : '';
    heroTitle.classList.remove('swap'); void heroTitle.offsetWidth; heroTitle.classList.add('swap');
    slides.forEach(function (x, k) {
      x.bar.classList.toggle('is-done', k < i);
      x.bar.setAttribute('aria-selected', String(k === i));
      x.bar.firstChild.style.setProperty('--p', '0%');
    });
    showMeta();
  }
  function tick(now) {
    if (running && !opening && heroVisible && !document.hidden && !menuOpen) {
      var p = (now - started) / span;
      if (p >= 1) go(cur + 1);
      else slides[cur].bar.firstChild.style.setProperty('--p', (p * 100).toFixed(1) + '%');
    } else { started = now - ((parseFloat(slides[cur].bar.firstChild.style.getPropertyValue('--p')) || 0) / 100) * span; }
    requestAnimationFrame(tick);
  }
  $('#hero').addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') go(cur + 1);
    if (e.key === 'ArrowLeft') go(cur - 1);
  });
  new IntersectionObserver(function (en) {
    heroVisible = en[0].isIntersecting;
    var v = slides[cur] && slides[cur].video;
    if (v && !calm) { if (heroVisible) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }
  }, { threshold: .15 }).observe($('#hero'));

  // The header turns solid as soon as the page moves, so the caption under the clip never shows through it.
  function solidTop() { $('#top').classList.toggle('is-solid', window.scrollY > 24); }
  window.addEventListener('scroll', solidTop, { passive: true }); solidTop();

  /* ---------- Work grid ---------- */
  var grid = $('#grid'), filters = $('#filters');
  function playCard(c, on) {
    var w = c._work; if (w.kind !== 'video' || calm) return;
    if (on) {
      if (!c._v) {
        var v = el('video'); v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'metadata'; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.src = w.src; v.setAttribute('aria-hidden', 'true');
        c.insertBefore(v, $('.card__info', c)); c._v = v;
        v.addEventListener('playing', function () { c.classList.add('is-playing'); });
      }
      var p = c._v.play(); if (p && p.catch) p.catch(function () {});
    } else if (c._v) { c._v.pause(); c.classList.remove('is-playing'); }
  }
  var live = [];
  var seen = new IntersectionObserver(function (entries) {
    // Touch screens: at most three previews run at once, so scrolling stays smooth.
    entries.forEach(function (e) {
      if (hoverable) return;
      var c = e.target, want = e.intersectionRatio > .6, k = live.indexOf(c);
      if (want && k < 0 && live.length < 3) { live.push(c); playCard(c, true); }
      else if (!want && k >= 0) { live.splice(k, 1); playCard(c, false); }
    });
  }, { threshold: [0, .6] });

  function card(w) {
    var c = el('button', 'card card--' + w.shape + ' rv'); c.type = 'button'; c._work = w;
    var img = el('img'); img.src = w.poster || w.src; img.alt = ''; img.loading = 'lazy'; c.appendChild(img);
    if (w.ai) c.appendChild(el('span', 'card__ai'));
    var info = el('span', 'card__info');
    info.appendChild(el('span', 'card__type'));
    c.appendChild(info);
    c.addEventListener('click', function () { openBox(w); });
    if (hoverable) {
      c.addEventListener('mouseenter', function () { playCard(c, true); });
      c.addEventListener('mouseleave', function () { playCard(c, false); });
      c.addEventListener('focus', function () { playCard(c, true); });
      c.addEventListener('blur', function () { playCard(c, false); });
    } else seen.observe(c);
    return c;
  }
  // One block per brand. Inside it, horizontal, vertical and design work never share a row.
  var clients = []; WORKS.forEach(function (w) { if (clients.indexOf(w.client) < 0) clients.push(w.client); });
  clients.forEach(function (name) {
    var mine = WORKS.filter(function (w) { return w.client === name; });
    var block = el('details', 'client');
    var sum = el('summary', 'client__name');
    var nm = el('span', '', name); nm.lang = 'en'; sum.appendChild(nm);
    sum.appendChild(el('i', 'client__plus'));
    block.appendChild(sum);
    var body = el('div', 'client__body');
    [['wide', 'f_wide'], ['tall', 'f_tall'], ['post', 'f_post']].forEach(function (g) {
      var items = mine.filter(function (w) { return w.shape === g[0]; });
      if (!items.length) return;
      var lab = el('p', 'row__label'); lab.setAttribute('data-i18n', g[1]); body.appendChild(lab);
      var row = el('div', 'row row--' + g[0]);
      items.forEach(function (w) { row.appendChild(card(w)); });
      body.appendChild(row);
    });
    block.appendChild(body);
    block.addEventListener('toggle', function () {
      if (!block.open) $$('.card', block).forEach(function (c) { playCard(c, false); });
    });
    grid.appendChild(block);
  });

  /* ---------- Lightbox ---------- */
  var box = $('#box'), stage = $('#boxStage'), cap = $('#boxCap');
  function openBox(w) {
    stage.textContent = '';
    var m;
    if (w.kind === 'video') { m = el('video'); m.controls = true; m.playsInline = true; m.autoplay = true; m.setAttribute('playsinline', ''); m.poster = w.poster; m.src = w.src; }
    else { m = el('img'); m.src = w.src; m.alt = w.client + ', ' + t(w.type); }
    stage.appendChild(m);
    cap.textContent = w.client + ' · ' + t(w.type) + (w.ai ? ' · ' + t('aiTag') : '');
    if (box.showModal) box.showModal(); else box.setAttribute('open', '');
    if (w.kind === 'video' && !music.paused) musicStop();
  }
  function closeBox() { if (box.close) box.close(); else box.removeAttribute('open'); }
  box.addEventListener('close', function () { stage.textContent = ''; });

  /* ---------- Background music ---------- */
  // Browsers only allow sound after the visitor touches the page, so the music fades in on the first tap, click or key.
  // The choice (on or off) is remembered. It steps aside while a video with sound is open.
  var music = $('#musicAudio'), musicBtn = $('#music'), MUSIC_VOL = .22, musicFade = 0;
  var musicWanted = true;
  try { musicWanted = localStorage.getItem('sumer.music') !== 'off'; } catch (e) {}
  function musicLabel(on) {
    musicBtn.classList.toggle('is-on', on);
    musicBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    musicBtn.setAttribute('data-i18n-aria', on ? 'musicOff' : 'musicOn');
    musicBtn.setAttribute('aria-label', t(on ? 'musicOff' : 'musicOn'));
  }
  function musicTo(target, done) {
    clearInterval(musicFade);
    musicFade = setInterval(function () {
      var v = music.volume + (target > music.volume ? .02 : -.02);
      if (Math.abs(target - v) < .02) { v = target; clearInterval(musicFade); if (done) done(); }
      music.volume = Math.max(0, Math.min(1, v));
    }, 60);
  }
  function musicPlay() {
    if (!musicWanted || box.open) return;
    if (!music.paused) { musicTo(MUSIC_VOL); return; }
    music.volume = 0;
    var p = music.play();
    if (p && p.then) p.then(function () { musicLabel(true); musicTo(MUSIC_VOL); }).catch(function () {});
    else { musicLabel(true); musicTo(MUSIC_VOL); }
  }
  function musicStop() { musicTo(0, function () { music.pause(); }); }
  musicBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    musicWanted = music.paused || !musicBtn.classList.contains('is-on');
    try { localStorage.setItem('sumer.music', musicWanted ? 'on' : 'off'); } catch (err) {}
    if (musicWanted) musicPlay(); else { musicLabel(false); musicStop(); }
  });
  function musicFirst() {
    ['pointerdown', 'keydown', 'touchend'].forEach(function (ev) { document.removeEventListener(ev, musicFirst, true); });
    musicPlay();
  }
  if (musicWanted) ['pointerdown', 'keydown', 'touchend'].forEach(function (ev) { document.addEventListener(ev, musicFirst, true); });
  box.addEventListener('close', function () { if (musicWanted && musicBtn.classList.contains('is-on')) { var p = music.play(); if (p && p.catch) p.catch(function () {}); musicTo(MUSIC_VOL); } });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) music.pause();
    else if (musicWanted && musicBtn.classList.contains('is-on') && !box.open) { var p = music.play(); if (p && p.catch) p.catch(function () {}); }
  });
  $('#boxClose').addEventListener('click', closeBox);
  box.addEventListener('click', function (e) { if (e.target === box || e.target === stage) closeBox(); });
  function openCert() { openBox({ kind: 'image', src: 'assets/higgsfield-certificate.jpg', client: 'Higgsfield Academy', type: 'certName' }); }
  $('#cert').addEventListener('click', openCert);
  $('#certView').addEventListener('click', openCert);
  $('#certVideo').addEventListener('click', function () { openBox({ kind: 'video', src: 'assets/v/higgsfield-card.mp4', poster: 'assets/v/higgsfield-card.jpg', client: 'Higgsfield Academy', type: 'certCard' }); });

  /* ---------- Brand film ---------- */
  var filmV = $('#filmVideo');
  var filmWork = WORKS.filter(function (w) { return w.id === 'sumer-film'; })[0];
  $('#filmPlay').addEventListener('click', function () { filmV.pause(); openBox(filmWork); });
  if (!calm) new IntersectionObserver(function (en) {
    if (en[0].isIntersecting && !box.open) { var p = filmV.play(); if (p && p.catch) p.catch(function () {}); } else filmV.pause();
  }, { threshold: .35 }).observe(filmV);

  /* ---------- Brands, services, counts ---------- */
  var mq = $('#marquee');
  [false, true].forEach(function (copy) {
    BRANDS.forEach(function (b, n) {
      var s = el('span', '', LOGOS[b] ? null : b);
      if (LOGOS[b]) { var im = el('img'); im.src = 'assets/l/' + LOGOS[b][0] + (/\./.test(LOGOS[b][0]) ? '' : '.png'); im.alt = b; im.decoding = 'sync'; im.style.height = LOGOS[b][1] + 'em'; im.style.width = LOGOS[b][1] * LOGOS[b][2] + 'em'; s.className = 'is-logo'; s.appendChild(im); }
      if (copy) s.setAttribute('aria-hidden', 'true');
      if (n % 3 === 0) s.classList.add('is-solid');   // same look in both copies, so the loop has no visible seam
      mq.appendChild(s);
    });
  });
  // The strip loops by exactly half its width. Measured again when the font arrives or the screen turns.
  var fitStrip = function () { mq.style.setProperty('--half', mq.offsetWidth / 2 + 'px'); };
  fitStrip();
  if (window.ResizeObserver) new ResizeObserver(fitStrip).observe(mq); else window.addEventListener('resize', fitStrip);
  new IntersectionObserver(function (en) { mq.classList.toggle('is-live', en[en.length - 1].isIntersecting); }, { rootMargin: '150px 0px' }).observe(mq);
  SERVICES.forEach(function (k, i) {
    var r = el('details', 'svc__row rv'); r.setAttribute('data-k', k);
    var sm = el('summary', 'svc__head');
    sm.appendChild(el('span', 'svc__n', pad(i + 1)));
    sm.appendChild(el('h3', 'svc__title'));
    sm.appendChild(el('span', 'client__plus'));
    r.appendChild(sm);
    var b = el('div', 'svc__body'); b.appendChild(el('p', 'svc__desc')); b.appendChild(el('ul', 'svc__items'));
    r.appendChild(b); $('#svc').appendChild(r);
  });
  for (var si = 1; si <= 4; si++) { var st = el('li', 'rv'); st.appendChild(el('span', 'steps__n', pad(si))); st.appendChild(el('h3')); st.appendChild(el('p')); $('#steps').appendChild(st); }
  // Each digit is a column that rolls 0-9 and stops on the right one. It rolls again each time the numbers come back into view.
  function rollNumber(value) {
    var dd = el('dd'); dd.appendChild(el('span', 'sr', value));
    value.split('').forEach(function (ch, i) {
      if (!/\d/.test(ch)) { var sign = el('span', 'roll__sign', ch); sign.setAttribute('aria-hidden', 'true'); dd.appendChild(sign); return; }
      var win = el('span', 'roll'), col = el('span', 'roll__col'), steps = 10 * (i + 1) + Number(ch);
      win.setAttribute('aria-hidden', 'true');
      for (var n = 0; n <= steps; n++) col.appendChild(el('i', '', String(n % 10)));
      col.style.setProperty('--to', -steps + 'em'); col.style.setProperty('--time', 1.5 + i * .3 + 's');
      win.appendChild(col); dd.appendChild(win);
    });
    return dd;
  }
  [['st_years', STATS.years], ['st_brands', STATS.brands, '+'], ['st_films', STATS.films, '+'], ['st_designs', STATS.designs, '+'], ['st_caps', SERVICES.length], ['st_langs', 4]].forEach(function (s) {
    var d = el('div', 'rv'); var dd = rollNumber(pad(s[1]) + (s[2] || '')); var dt = el('dt'); dt.setAttribute('data-k', s[0]);
    d.appendChild(dd); d.appendChild(dt); $('#stats').appendChild(d);
  });
  new IntersectionObserver(function (en) {
    var r = en[en.length - 1].intersectionRatio;
    if (r > .5) $('#stats').classList.add('is-rolling'); else if (r === 0) $('#stats').classList.remove('is-rolling');
  }, { threshold: [0, .55] }).observe($('#stats'));
  $('#countWork').textContent = $('#countWork2').textContent = pad(WORKS.length);
  $('#countServices').textContent = pad(SERVICES.length);
  $('#countBrands').textContent = pad(BRANDS.length);

  /* ---------- Project form: opens WhatsApp or email with the message already written ---------- */
  SERVICES.forEach(function (k) { var o = el('option'); o.setAttribute('data-k', k); $('#formNeed').appendChild(o); });
  $$('[data-start]').forEach(function (a) { a.addEventListener('click', function (e) {
    e.preventDefault();
    $('#form').scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
    setTimeout(function () { $('#form').elements.who.focus({ preventScroll: true }); }, 700);
  }); });
  $('#form').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target.elements, who = f.who.value.trim(), need = f.need.options[f.need.selectedIndex].textContent;
    var text = [t('fHello'), '', t('fName') + ': ' + who, t('fNeed') + ' ' + need, '', f.msg.value.trim()].join('\n');
    if (e.submitter && e.submitter.value === 'mail') {
      // Not every computer has a mail program, so offer the web mailboxes too instead of relying on mailto alone.
      var to = 'info@sumerspace.com', su = encodeURIComponent(need + ' - ' + who), bo = encodeURIComponent(text);
      $('#viaGmail').href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + to + '&su=' + su + '&body=' + bo;
      $('#viaOutlook').href = 'https://outlook.live.com/mail/0/deeplink/compose?to=' + to + '&subject=' + su + '&body=' + bo;
      $('#viaApp').href = 'mailto:' + to + '?subject=' + su + '&body=' + bo;
      $('#viaCopy').onclick = function () {
        var done = function () { $('#viaCopy').textContent = t('fCopied'); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(to + '\n\n' + text).then(done, function () {});
      };
      $('#viaCopy').textContent = t('fCopy');
      $('#formVia').hidden = false;
      $('#formVia').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    else window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
  });

  /* ---------- Reveal on scroll ---------- */
  $$('.head, .intro__text, .film__text, .events figure, .about article, .contact__title, .contact__mail').forEach(function (n) { n.classList.add('rv'); });
  var rv = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); rv.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(function (n) { rv.observe(n); });

  /* ---------- Start ---------- */
  $$('.lang button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-lang'), true); }); });
  var first = null;
  try { first = localStorage.getItem('sumer.lang'); } catch (e) {}
  if (!first) { var nav = (navigator.language || 'en').slice(0, 2).toLowerCase(); first = nav === 'ckb' ? 'ku' : nav; }
  go(0);
  setLang(first, false);

  /* ---------- Opening: CSS plays it, this holds the page still meanwhile and starts the first clip afterwards ---------- */
  function endOpening() {
    if (!opening) return;
    opening = false;
    $('#opening').remove();
    document.body.style.overflow = '';
    go(0);
  }
  /* Particles fly in from all around and settle into the shape of the logo; the solid logo then fades in over them. */
  function openingParticles() {
    var cv = $('#openingFx'), mark = $('#openingMark'), ctx = cv.getContext && cv.getContext('2d');
    if (!ctx || !window.Path2D) return false;
    var dpr = Math.min(window.devicePixelRatio || 1, 2), W = cv.clientWidth, H = cv.clientHeight;
    var box = mark.getBoundingClientRect(), host = cv.getBoundingClientRect();
    if (!box.width || !W) return false;
    cv.width = W * dpr; cv.height = H * dpr;
    var vb = mark.viewBox.baseVal, k = box.height / vb.height;
    // Draw the logo small, off screen, and keep the points that fall inside it.
    var step = Math.max(2.2, box.height / 52), off = document.createElement('canvas');
    off.width = Math.ceil(box.width); off.height = Math.ceil(box.height);
    var o = off.getContext('2d');
    [].forEach.call(mark.querySelectorAll('path'), function (p) {
      var t = p.transform.baseVal.consolidate(), m = t ? t.matrix : null;
      o.setTransform(k, 0, 0, k, 0, 0);
      if (m) o.transform(m.a, m.b, m.c, m.d, m.e, m.f);
      o.fill(new Path2D(p.getAttribute('d')));
    });
    var data = o.getImageData(0, 0, off.width, off.height).data, parts = [];
    var ox = box.left - host.left, oy = box.top - host.top, far = Math.max(W, H) * .6;
    for (var y = step / 2; y < off.height; y += step) for (var x = step / 2; x < off.width; x += step) {
      if (data[((y | 0) * off.width + (x | 0)) * 4 + 3] < 128) continue;
      var a = Math.random() * Math.PI * 2, r = far * (.35 + Math.random() * .65);
      parts.push({ tx: ox + x, ty: oy + y, sx: ox + x + Math.cos(a) * r, sy: oy + y + Math.sin(a) * r,
        d: Math.random() * .45, s: (.7 + Math.random() * 1.1) * step * .42, c: Math.random() < .14, w: Math.random() * 6.283, a: a });
    }
    if (!parts.length) return false;
    var t0 = performance.now(), FLY = 1.15, HOLD = 1.75, END = 2.5;
    function frame(now) {
      if (!opening) return;
      var t = (now - t0) / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      var out = t > HOLD ? Math.min(1, (t - HOLD) / (END - HOLD)) : 0;
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i], u = Math.min(1, Math.max(0, (t - p.d) / FLY)), e = 1 - Math.pow(1 - u, 4);
        var swirl = (1 - e) * 1.1, cs = Math.cos(swirl), sn = Math.sin(swirl), dx = p.sx - p.tx, dy = p.sy - p.ty;
        var x = p.tx + (dx * cs - dy * sn) * (1 - e) + Math.sin(t * 3 + p.w) * .6 * e;
        var y = p.ty + (dx * sn + dy * cs) * (1 - e) + Math.cos(t * 2.6 + p.w) * .6 * e;
        if (out) { x += Math.cos(p.a) * out * out * 26 * (p.c ? 2.2 : 1); y += Math.sin(p.a) * out * out * 26 * (p.c ? 2.2 : 1) - out * 6; }
        ctx.globalAlpha = Math.min(1, u * 2.2) * (1 - out);
        ctx.fillStyle = p.c ? '#f3e9d7' : '#ff5811';
        ctx.fillRect(x - p.s / 2, y - p.s / 2, p.s, p.s);
      }
      if (t < END) requestAnimationFrame(frame); else ctx.clearRect(0, 0, W, H);
    }
    requestAnimationFrame(frame);
    return true;
  }
  if (calm || getComputedStyle($('#opening')).visibility === 'hidden') endOpening();
  else {
    var fxOk = false;
    try { fxOk = openingParticles(); } catch (err) { fxOk = false; }
    if (!fxOk) $('#opening').classList.add('no-fx');
    document.body.style.overflow = 'hidden';
    $('#opening').addEventListener('animationend', function (e) { if (e.target === this) endOpening(); });
    $('#opening').addEventListener('click', endOpening);   // a tap skips it
    setTimeout(endOpening, 6000);
  }

  // Phones can refuse to start videos by themselves (Low Power Mode, data saver). The first touch or scroll starts whatever should be playing.
  function wakeVideos() {
    $$('video').forEach(function (v) {
      if (!v.muted || !v.paused || v.closest('.card')) return;
      var r = v.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight || !r.width) return;
      if (v.classList.contains('slide__media') && !v.closest('.is-on')) return;
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    });
  }
  if (!calm) ['touchend', 'click'].forEach(function (ev) { document.addEventListener(ev, wakeVideos, { passive: true }); });

  requestAnimationFrame(tick);
})();

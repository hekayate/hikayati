/* ===========================================================
   حكاياتي — تطبيق فيديو (PWA)
   التوجيه بالـ hash:
     #/                 الرئيسية (الأقسام الستة)
     #/sections         نفس الأقسام بقايمة أوسع
     #/category/<id>    فيديوهات قسم
     #/video/<id>       المشغّل
     #/saved            المحفوظات
   الفيديوهات نفسها في assets/data.js — مفيش أي رابط مكتوب هنا.
   =========================================================== */
(function () {
  'use strict';

  var BRAND_EN = 'My story';
  var SAVED_KEY = 'hikayat.saved.v1';

  var CATEGORIES = window.CATEGORIES || [];
  var VIDEOS = window.VIDEOS || [];
  var PAGE_URL = window.PAGE_URL || '';

  var view = document.getElementById('view');
  var appbarRow = document.getElementById('appbarRow');
  var tabbar = document.getElementById('tabbar');

  var route = { name: 'home' };

  /* ---------- تخزين ---------- */

  function read(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) { return fallback; }
  }

  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  function savedList() {
    var list = read(SAVED_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  function isSaved(id) { return savedList().indexOf(id) > -1; }

  function toggleSaved(id) {
    var list = savedList();
    var at = list.indexOf(id);
    if (at > -1) list.splice(at, 1); else list.push(id);
    write(SAVED_KEY, list);
  }

  /* ---------- أدوات ---------- */

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function categoryById(id) {
    for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].id === id) return CATEGORIES[i];
    return null;
  }

  function videoById(id) {
    for (var i = 0; i < VIDEOS.length; i++) if (VIDEOS[i].id === id) return VIDEOS[i];
    return null;
  }

  function videosIn(categoryId) {
    return VIDEOS.filter(function (v) { return v.category === categoryId; });
  }

  function countLabel(n) {
    if (!n) return 'قريبًا';
    if (n === 1) return 'فيديو واحد';
    if (n === 2) return 'فيديوهين';
    if (n <= 10) return n + ' فيديوهات';
    return n + ' فيديو';
  }

  var ICON = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4.5h10a1.5 1.5 0 0 1 1.5 1.5v14L12 16l-6.5 4V6A1.5 1.5 0 0 1 7 4.5z"/></svg>',
    bookmarkOn: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4.5h10a1.5 1.5 0 0 1 1.5 1.5v14L12 16l-6.5 4V6A1.5 1.5 0 0 1 7 4.5z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 6.2 18 12l-9 5.8z"/></svg>'
  };

  var CATICON = {
    arch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 20.5V11a7.5 7.5 0 0 1 15 0v9.5"/><path d="M9 20.5V12a3 3 0 0 1 6 0v8.5"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-9.6A4.4 4.4 0 0 1 12 7.4a4.4 4.4 0 0 1 7.5 3C19.5 15.4 12 20 12 20z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4l2.5 5.1 5.5.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.5-.8z"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.2c-2-1.5-4.7-1.9-7.5-1v13c2.8-.9 5.5-.5 7.5 1 2-1.5 4.7-1.9 7.5-1v-13c-2.8-.9-5.5-.5-7.5 1z"/><path d="M12 6.2v13"/></svg>',
    books: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="5" height="15" rx="1.2"/><rect x="9.5" y="3.5" width="5" height="16.5" rx="1.2"/><path d="M15.8 6.4l4 1-2.8 12.2-4-1z"/></svg>',
    lantern: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5v2.2"/><path d="M8.4 6.6h7.2a1.5 1.5 0 0 1 1.5 1.8l-1 8a2.6 2.6 0 0 1-2.6 2.2h-3a2.6 2.6 0 0 1-2.6-2.2l-1-8a1.5 1.5 0 0 1 1.5-1.8z"/><path d="M12 10.2v5.6"/><path d="M9 21.5h6"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.6A8.6 8.6 0 0 1 9.4 4 8.6 8.6 0 1 0 20 14.6z"/></svg>'
  };

  /* ---------- التوجيه ---------- */

  function parse() {
    var raw = (location.hash || '').replace(/^#\/?/, '');
    var parts = raw.split('/').filter(Boolean);
    if (parts[0] === 'video' && parts[1]) return { name: 'video', id: parts[1] };
    if (parts[0] === 'category' && parts[1]) return { name: 'category', id: parts[1] };
    if (parts[0] === 'sections') return { name: 'sections' };
    if (parts[0] === 'saved') return { name: 'saved' };
    return { name: 'home' };
  }

  function go(hash) { location.hash = hash; }

  /* ---------- الشريط العلوي ---------- */

  function brandMarkup(small) {
    return '<span class="appbar__brand' + (small ? ' appbar__brand--small' : '') + '">حكاياتي<span class="dot">.</span>' +
      '<span class="appbar__en">' + esc(BRAND_EN) + '</span></span>';
  }

  function renderAppbar() {
    var html;

    if (route.name === 'category') {
      var cat = categoryById(route.id);
      html = '<button class="iconbtn" id="backBtn" type="button" aria-label="رجوع للرئيسية">' + ICON.back + '</button>' +
        brandMarkup(true) +
        '<span class="count">' + (cat ? esc(countLabel(videosIn(cat.id).length)) : '') + '</span>';
    } else if (route.name === 'video') {
      var video = videoById(route.id);
      var on = video ? isSaved(video.id) : false;
      html = '<button class="iconbtn" id="backBtn" type="button" aria-label="رجوع للقسم">' + ICON.back + '</button>' +
        brandMarkup(true) +
        '<button class="iconbtn' + (on ? ' is-on' : '') + '" id="saveBtn" type="button" aria-label="حفظ الفيديو" aria-pressed="' + (on ? 'true' : 'false') + '">' +
          (on ? ICON.bookmarkOn : ICON.bookmark) + '</button>';
    } else {
      html = brandMarkup(false) +
        (route.name === 'saved' ? '' : '<span class="count">' + countLabel(VIDEOS.length) + '</span>');
    }

    appbarRow.innerHTML = html;

    var back = document.getElementById('backBtn');
    if (back) {
      back.addEventListener('click', function () {
        if (route.name === 'video') {
          var v = videoById(route.id);
          go(v ? '#/category/' + v.category : '#/');
        } else {
          go('#/');
        }
      });
    }

    var saveBtn = document.getElementById('saveBtn');
    if (saveBtn && route.name === 'video') {
      var current = videoById(route.id);
      saveBtn.addEventListener('click', function () {
        toggleSaved(current.id);
        var nowOn = isSaved(current.id);
        saveBtn.setAttribute('aria-pressed', nowOn ? 'true' : 'false');
        saveBtn.classList.toggle('is-on', nowOn);
        saveBtn.innerHTML = nowOn ? ICON.bookmarkOn : ICON.bookmark;
      });
    }
  }

  // رابط التضمين. المصدر بيتحدد من provider في data.js،
  // فتبديل فيسبوك بـ يوتيوب = تغيير بيانات، مش كود.
  function buildEmbed(video, width) {
    var provider = (video.provider || 'facebook').toLowerCase();
    var w = Math.max(280, Math.round(width || 360));

    if (provider === 'facebook') {
      return 'https://www.facebook.com/plugins/video.php?href=' +
        encodeURIComponent(video.fbUrl) +
        '&show_text=false&width=' + w + '&height=' + Math.round(w * 0.56);
    }
    // يوتيوب: fbUrl بيبقى رابط الفيديو العادي، وبيتحوّل لرابط تضمين
    if (provider === 'youtube') {
      var id = String(video.fbUrl).replace(/^.*(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{6,})[^\w-]?.*$/, '$1');
      return 'https://www.youtube.com/embed/' + id + '?rel=0';
    }
    return video.fbUrl;
  }

  /* ---------- قطع الواجهة ---------- */

  function videoRow(video) {
    var cat = categoryById(video.category);
    return '<li><a class="vrow" href="#/video/' + encodeURIComponent(video.id) + '">' +
      '<span class="vrow__thumb">' +
        '<img src="' + esc(video.cover) + '" alt="" width="1200" height="750" loading="lazy">' +
        '<span class="vrow__dur">' + esc(video.duration) + '</span>' +
      '</span>' +
      '<span class="vrow__text">' +
        '<span class="vrow__title">' + esc(video.title) + '</span>' +
        '<span class="vrow__meta">' + esc(cat ? cat.name : '') + '</span>' +
      '</span>' +
    '</a></li>';
  }

  function categoryTile(cat) {
    var list = videosIn(cat.id);
    var media = list.length
      ? '<span class="cat__media"><img src="' + esc(list[0].cover) + '" alt="" width="1200" height="750" loading="lazy"></span>'
      : '<span class="cat__media cat__media--empty">' + (CATICON[cat.icon] || '') + '</span>';

    return '<a class="cat" href="#/category/' + cat.id + '" style="--tag:' + esc(cat.accent) + '">' +
      media +
      '<span class="cat__body">' +
        '<span class="cat__name">' + esc(cat.name) + '</span>' +
        '<span class="cat__meta">' + esc(countLabel(list.length)) + '</span>' +
      '</span>' +
    '</a>';
  }

  /* ---------- الشاشات ---------- */

  function pageLink() {
    if (PAGE_URL) {
      return '<a class="pagelink" href="' + esc(PAGE_URL) + '" target="_blank" rel="noopener noreferrer">' +
        'عن الصفحة على فيسبوك</a>';
    }
    return '<span class="pagelink is-off">عن الصفحة — الرابط لسه مش متحدد</span>';
  }

  function leadTile(cat) {
    var art = cat.leadArt
      ? '<img class="lead__img" src="' + esc(cat.leadArt) + '" alt="" width="1200" height="520">'
      : '';
    return '<a class="lead" href="#/category/' + cat.id + '" style="--tag:' + esc(cat.accent) + '">' +
      art +
      '<span class="lead__body">' +
        (cat.eyebrow ? '<span class="lead__eyebrow">' + esc(cat.eyebrow) + '</span>' : '') +
        '<span class="lead__name">' + esc(cat.name) + '</span>' +
        '<span class="lead__meta">' + esc(cat.desc) + ' · ' + esc(countLabel(videosIn(cat.id).length)) + '</span>' +
      '</span>' +
    '</a>';
  }

  function renderHome() {
    var lead = CATEGORIES.length ? CATEGORIES[0] : null;
    var rest = CATEGORIES.slice(1);
    view.innerHTML = '<section class="screen">' +
      (lead ? leadTile(lead) : '') +
      '<h2 class="secttitle secttitle--tight">باقي الأقسام</h2>' +
      '<div class="cats">' + rest.map(categoryTile).join('') + '</div>' +
      '<p class="pagefoot">' + pageLink() + '</p>' +
    '</section>';
  }

  function renderSections() {
    var rows = CATEGORIES.map(function (cat) {
      var n = videosIn(cat.id).length;
      return '<li><a class="srow" href="#/category/' + cat.id + '" style="--tag:' + esc(cat.accent) + '">' +
        '<span class="srow__icon">' + (CATICON[cat.icon] || '') + '</span>' +
        '<span class="srow__text">' +
          '<span class="srow__name">' + esc(cat.name) + '</span>' +
          '<span class="srow__desc">' + esc(cat.desc) + '</span>' +
        '</span>' +
        '<span class="srow__count">' + esc(countLabel(n)) + '</span>' +
      '</a></li>';
    }).join('');

    view.innerHTML = '<section class="screen">' +
      '<h2 class="secttitle secttitle--tight">كل الأقسام</h2>' +
      '<ul class="srows">' + rows + '</ul>' +
    '</section>';
  }

  function placeholderNotice(cat) {
    if (cat.placeholder === 'quran') {
      return '<div class="notice">' +
        '<h2 class="notice__title">القسم ده محجوز لنص القرآن والتلاوة</h2>' +
        '<p class="notice__text">النص والتسجيلات الصوتية هييجوا من مصدر موثّق، مش مكتوبين في التطبيق.</p>' +
        '<p class="notice__fine">مفيش أي آية أو سورة في النسخة دي — ولا حتى سطر واحد.</p>' +
      '</div>';
    }
    if (cat.placeholder === 'ramadan') {
      return '<div class="notice">' +
        '<h2 class="notice__title">قصص رمضان هتيجي من مصادر مسمّاة</h2>' +
        '<p class="notice__text">النسخة دي فيها مكان القسم بس. مفيش حكايات رمضان مكتوبة هنا، لحد ما نحدد المصدر اللي ننقل منه ونسمّيه.</p>' +
        '<p class="notice__fine">القسم فاضي عن قصد، مش ناقص.</p>' +
      '</div>';
    }
    if (cat.placeholder === 'deeniya') {
      return '<div class="notice">' +
        '<h2 class="notice__title">القصص الدينية هتيجي من مصادر مسمّاة</h2>' +
        '<p class="notice__text">النسخة دي فيها مكان القسم بس. مفيش قصص دينية مكتوبة هنا، لحد ما نحدد المصدر اللي ننقل منه ونسمّيه.</p>' +
        '<p class="notice__fine">القسم فاضي عن قصد، مش ناقص.</p>' +
      '</div>';
    }
    return '';
  }

  function renderCategory(id) {
    var cat = categoryById(id);
    if (!cat) {
      view.innerHTML = '<section class="screen"><div class="notice"><h2 class="notice__title">القسم مش موجود</h2>' +
        '<p class="notice__text"><a href="#/">رجوع للأقسام</a></p></div></section>';
      return;
    }

    var list = videosIn(cat.id);
    var html = '<section class="screen">' +
      '<header class="cathead">' +
        '<span class="cathead__icon" style="--tag:' + esc(cat.accent) + '">' + (CATICON[cat.icon] || '') + '</span>' +
        '<span class="cathead__text">' +
          '<h1 class="cathead__name">' + esc(cat.name) + '</h1>' +
          '<p class="cathead__meta">' + esc(countLabel(list.length)) + ' · ' + esc(cat.desc) + '</p>' +
        '</span>' +
      '</header>';

    if (cat.placeholder) html += placeholderNotice(cat);

    if (list.length) {
      html += '<ul class="vrows">' + list.map(videoRow).join('') + '</ul>';
    }

    html += '</section>';
    view.innerHTML = html;
  }

  function renderVideo(id) {
    var video = videoById(id);
    if (!video) {
      view.innerHTML = '<section class="screen"><div class="notice"><h2 class="notice__title">الفيديو مش موجود</h2>' +
        '<p class="notice__text"><a href="#/">رجوع للأقسام</a></p></div></section>';
      return;
    }

    var cat = categoryById(video.category);
    var others = videosIn(video.category).filter(function (v) { return v.id !== video.id; });

    var stage = video.fbUrl
      ? '<button class="playbtn" id="playBtn" type="button" aria-label="تشغيل ' + esc(video.title) + '">' + ICON.play + '</button>'
      : '<div class="soon"><span class="soon__label">الفيديو هيتضاف قريبًا</span>' +
        '<span class="soon__fine">المكان محجوز — أول ما رابط الفيديو على فيسبوك يتحط، هيشتغل هنا.</span></div>';

    var html = '<article class="player">' +
      '<div class="player__stage" id="stage">' +
        '<img class="player__poster" src="' + esc(video.cover) + '" alt="" width="1200" height="750">' +
        stage +
      '</div>' +
      '<h1 class="player__title">' + esc(video.title) + '</h1>' +
      '<p class="player__meta">' +
        '<span class="player__dur">' + esc(video.duration) + '</span>' +
        (cat ? ' · <a class="player__cat" href="#/category/' + cat.id + '">' + esc(cat.name) + '</a>' : '') +
      '</p>' +
      '<p class="player__desc">' + esc(video.desc) + '</p>' +
    '</article>';

    if (others.length) {
      html += '<h2 class="secttitle">باقي القسم</h2><ul class="vrows">' + others.map(videoRow).join('') + '</ul>';
    }

    view.innerHTML = html;

    var playBtn = document.getElementById('playBtn');
    if (playBtn) {
      playBtn.addEventListener('click', function () {
        var stageEl = document.getElementById('stage');
        var width = stageEl.clientWidth || 360;
        stageEl.classList.add('is-playing');
        stageEl.innerHTML = '<iframe class="player__frame" src="' + esc(buildEmbed(video, width)) + '" ' +
          'title="' + esc(video.title) + '" scrolling="no" frameborder="0" ' +
          'allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" ' +
          'allowfullscreen></iframe>';
      });
    }
  }

  function renderSaved() {
    var list = savedList().map(videoById).filter(Boolean);

    if (!list.length) {
      view.innerHTML = '<section class="screen">' +
        '<div class="empty">' +
          '<div class="empty__art">' +
            '<svg viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">' +
              '<path d="M30 18h36a5 5 0 0 1 5 5v55L48 63 25 78V23a5 5 0 0 1 5-5z"/>' +
              '<path d="M39 38h18M39 50h12" opacity="0.45"/>' +
            '</svg>' +
          '</div>' +
          '<h2 class="empty__title">لسه مفيش فيديوهات محفوظة</h2>' +
          '<p class="empty__text">افتح أي فيديو، ودوس علامة الحفظ فوق — هتلاقيه هنا تاني.</p>' +
        '</div>' +
      '</section>';
      return;
    }

    view.innerHTML = '<section class="screen">' +
      '<h2 class="secttitle secttitle--tight">المحفوظات · ' + list.length + '</h2>' +
      '<ul class="vrows">' + list.map(videoRow).join('') + '</ul>' +
    '</section>';
  }

  /* ---------- التبويبات ---------- */

  function updateTabs() {
    var name = route.name;
    if (name === 'category' || name === 'video') name = 'sections';
    var tabs = tabbar.querySelectorAll('.tab');
    for (var i = 0; i < tabs.length; i++) {
      if (tabs[i].getAttribute('data-tab') === name) tabs[i].setAttribute('aria-current', 'page');
      else tabs[i].removeAttribute('aria-current');
    }
  }

  /* ---------- الرندر ---------- */

  function render() {
    route = parse();

    renderAppbar();

    if (route.name === 'category') renderCategory(route.id);
    else if (route.name === 'video') renderVideo(route.id);
    else if (route.name === 'sections') renderSections();
    else if (route.name === 'saved') renderSaved();
    else renderHome();

    updateTabs();
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', render);

  render();

  /* ---------- service worker ---------- */

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').then(function () {
      document.documentElement.setAttribute('data-sw', 'registered');
      return navigator.serviceWorker.ready;
    }).then(function () {
      document.documentElement.setAttribute('data-sw', 'ready');
      if (window.caches && caches.keys) {
        caches.keys().then(function (keys) {
          document.documentElement.setAttribute('data-caches', keys.join(','));
          if (keys.length) {
            caches.open(keys[0]).then(function (cache) { return cache.keys(); })
              .then(function (reqs) { document.documentElement.setAttribute('data-cached', String(reqs.length)); });
          }
        });
      }
    }).catch(function (err) {
      document.documentElement.setAttribute('data-sw', 'error');
      document.documentElement.setAttribute('data-sw-error', String(err && err.message));
    });
  }
})();

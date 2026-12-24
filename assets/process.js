
(function () {
  if (window.__xinzuiProses) return;
  window.__xinzuiProses = true;

  try {
    var internals = window.__TAURI_INTERNALS__;
    if (internals && typeof internals.invoke === 'function' &&
        !(window.__TAURI__ && window.__TAURI__.core && window.__TAURI__.core.invoke)) {
      window.__TAURI__ = { core: { invoke: function (cmd, args) {
        return internals.invoke(cmd, args || {});
      } } };
    }
  } catch (e) {}

  (function temaGlass() {
    try {
      if (/\/music/.test(location.pathname)) return;
      if (document.getElementById('xzGlass')) return;
      var st = document.createElement('style');
      st.id = 'xzGlass';
      st.textContent =
        'body{background:radial-gradient(1100px 620px at -10% -5%,rgba(255,214,190,.85),transparent 60%),' +
        'radial-gradient(900px 600px at 110% 8%,rgba(190,242,220,.8),transparent 60%),' +
        'radial-gradient(1000px 700px at 50% 115%,rgba(191,219,254,.85),transparent 62%),' +
        'linear-gradient(160deg,#f6efe9,#eef4f1 48%,#e9eff7);background-attachment:fixed}' +
        '.card,.panel,.sheet,.modal-card{background:rgba(255,255,255,.52)!important;' +
        'border:1px solid rgba(255,255,255,.75)!important;border-radius:22px;' +
        'backdrop-filter:blur(18px) saturate(160%);-webkit-backdrop-filter:blur(18px) saturate(160%);' +
        'box-shadow:0 14px 36px rgba(28,33,40,.10),inset 0 1px 0 rgba(255,255,255,.9)}' +
        '.topbar{background:rgba(255,255,255,.55)!important;border-bottom:1px solid rgba(255,255,255,.8)!important;' +
        'backdrop-filter:blur(20px) saturate(165%);-webkit-backdrop-filter:blur(20px) saturate(165%)}' +
        'input,select,textarea{background:rgba(255,255,255,.62);border:1px solid rgba(255,255,255,.85);' +
        'border-radius:14px;box-shadow:inset 0 1px 0 rgba(255,255,255,.9)}' +
        'button,.btn{border-radius:999px}' +
        'table{background:rgba(255,255,255,.45)}th{background:rgba(255,255,255,.65)}' +
        '@media(max-width:900px){body{background-attachment:scroll}' +
        '.card,.panel,.sheet,.modal-card{backdrop-filter:blur(8px) saturate(140%);-webkit-backdrop-filter:blur(8px) saturate(140%)}' +
        '.topbar{position:sticky;top:0;z-index:60;' +
        'padding-top:calc(env(safe-area-inset-top,0px) + 14px)!important;' +
        'transition:padding .25s ease,background .25s ease,box-shadow .25s ease}' +
        'body.xz-scrolled .topbar{padding-top:calc(env(safe-area-inset-top,0px) + 6px)!important;' +
        'padding-bottom:6px!important;background:rgba(255,255,255,.55)!important;' +
        'backdrop-filter:blur(10px) saturate(145%);-webkit-backdrop-filter:blur(10px) saturate(145%);' +
        'box-shadow:0 10px 28px rgba(28,33,40,.14)}' +
        'body.xz-scrolled .topbar img{transform:scale(.82)}' +
        '.topbar img{transition:transform .25s ease}}' +
        '@media(prefers-reduced-motion:reduce){.topbar,.topbar img{transition:none}}';
      (document.head || document.documentElement).appendChild(st);
      var ticking = false;
      document.addEventListener('scroll', function (e) {
        if (ticking) return; ticking = true;
        requestAnimationFrame(function () {
          ticking = false;
          var t = e.target;
          var y = (t === document || t === document.documentElement || t === document.body)
            ? window.scrollY : (t && t.scrollTop) || 0;
          document.body.classList.toggle('xz-scrolled', y > 24);
        });
      }, true);
    } catch (e) {}
  })();

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
  });
  (function androidApk() {
    var ua = navigator.userAgent || '';
    var diApk = !!(window.XinzuiNative || window.XinzuiNativeApp) ||
      /xinzui\.labs\//i.test(ua);
    if (diApk) document.documentElement.classList.add('di-apk');
    if (diApk) {
      var versiApk = '';
      var mUa = ua.match(/xinzui\.labs\/([0-9]+(?:\.[0-9]+)*)/i);
      if (mUa) versiApk = mUa[1];
      if (!versiApk && window.XinzuiNativeApp &&
          window.XinzuiNativeApp.version) {
        versiApk = String(window.XinzuiNativeApp.version);
      }
      if (!versiApk && window.XinzuiNative &&
          typeof window.XinzuiNative.getDeviceInfo === 'function') {
        try {
          var infoApk = JSON.parse(window.XinzuiNative.getDeviceInfo());
          versiApk = String(infoApk.appVersionName || '');
        } catch (e) {}
      }
      var bagian = versiApk.split('.').map(function (n) {
        return parseInt(n, 10) || 0;
      });
      var terbaru = [1, 0, 7];
      var sudahTerbaru = !!versiApk;
      for (var i = 0; i < 3; i++) {
        if ((bagian[i] || 0) > terbaru[i]) break;
        if ((bagian[i] || 0) < terbaru[i]) { sudahTerbaru = false; break; }
      }
      if (!sudahTerbaru) {
        var urlApkBaru = 'https://api.weare.web.id/apk/xinzui.labs.apk';
        var unduhUpdate = function () {
          var a = document.createElement('a');
          a.href = urlApkBaru;
          a.setAttribute('download', '');
          a.style.display = 'none';
          document.body.appendChild(a);
          a.click();
          a.remove();
        };
        var tampilUpdate = function () {
          if (!document.body || document.getElementById('xzUpdateCard')) return;
          var style = document.createElement('style');
          style.textContent =
            '#xzUpdateCard{position:fixed;inset:0;z-index:99999;background:#0b1b33;color:#fff;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center}' +
            '#xzUpdateCard h2{margin:0 0 10px;font-size:30px;font-weight:900}' +
            '#xzUpdateCard p{margin:0 0 28px;font-size:19px;font-weight:700}' +
            '#xzUpdateCard button{min-height:56px;padding:0 28px;border:0;border-radius:12px;background:#1565c0;color:#fff;font:inherit;font-size:17px;font-weight:900;cursor:pointer}';
          document.head.appendChild(style);
          var card = document.createElement('section');
          card.id = 'xzUpdateCard';
          var isi = document.createElement('div');
          var judul = document.createElement('h2');
          judul.textContent = 'UPDATE APK';
          var teks = document.createElement('p');
          teks.textContent = 'Download update, lalu tap notifikasi download untuk install';
          var tombol = document.createElement('button');
          tombol.type = 'button';
          tombol.textContent = 'UPDATE SEKARANG';
          tombol.onclick = unduhUpdate;
          isi.appendChild(judul);
          isi.appendChild(teks);
          isi.appendChild(tombol);
          card.appendChild(isi);
          document.body.appendChild(card);
          document.body.style.overflow = 'hidden';
          var sudahAutoUpdate = false;
          try {
            sudahAutoUpdate =
              sessionStorage.getItem('xz_apk_update_auto') === '1';
            sessionStorage.setItem('xz_apk_update_auto', '1');
          } catch (e) {}
          if (!sudahAutoUpdate) setTimeout(unduhUpdate, 600);
        };
        if (document.body) tampilUpdate();
        else document.addEventListener('DOMContentLoaded', tampilUpdate);
        return;
      }
    }
    var standalone = false;
    try {
      standalone = window.matchMedia(
        '(display-mode: standalone), (display-mode: fullscreen), ' +
        '(display-mode: minimal-ui)').matches ||
        window.navigator.standalone === true;
    } catch (e) {}
    var adminPath = /(^|\/)akses-labs(\/|$)/.test(location.pathname);
    var webDipilih = false;
    var pwaTerinstall = false;
    var adminSesi = false;
    try {
      webDipilih = Number(localStorage.getItem(
        'xz_apk_web_until') || 0) > Date.now() ||
        new URLSearchParams(location.search).get('web') === '1';
      pwaTerinstall = localStorage.getItem('xinzui_installed') === '1';
      adminSesi = localStorage.getItem('portal_admin_portal') === '1' ||
        localStorage.getItem('portal_test_admin') === '1';
    } catch (e) {}
    if (!/Android/i.test(ua) || diApk || standalone || adminPath ||
        webDipilih || pwaTerinstall || adminSesi) return;

    var sudahAuto = false;
    try {
      sudahAuto = sessionStorage.getItem('xz_apk_auto_done') === '1';
    } catch (e) {}

    function tampilCard() {
      if (!document.body || document.getElementById('xzApkCard')) return;
      var style = document.createElement('style');
      style.id = 'xzApkStyle';
      style.textContent = [
        '#xzApkCard{position:fixed;inset:0;z-index:99999;background:#0b1b33;color:#fff;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box}',
        '#xzApkCard .xz-apk-isi{width:min(520px,100%);text-align:center}',
        '#xzApkCard .xz-apk-user{margin:0;font-size:30px;line-height:1.2;font-weight:900}',
        '#xzApkCard .xz-apk-teks{margin:10px 0 28px;font-size:19px;line-height:1.45;font-weight:700}',
        '#xzApkCard .xz-apk-baris{display:flex;align-items:stretch;gap:10px;background:#fff;color:#141a2e;border-radius:14px;padding:10px}',
        '#xzApkCard .xz-apk-nama{flex:1;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:900;overflow-wrap:anywhere}',
        '#xzApkCard .xz-apk-unduh{flex:1;min-height:54px;border:0;border-radius:10px;background:#1565c0;color:#fff;font:inherit;font-size:17px;font-weight:900;cursor:pointer}',
        '#xzApkCard .xz-apk-unduh:disabled{opacity:.65;cursor:wait}',
        '#xzApkCard .xz-apk-rel{height:14px;margin-top:26px;border-radius:99px;background:#243b5c;overflow:hidden}',
        '#xzApkCard .xz-apk-bar{height:100%;width:0;background:#42a5f5;border-radius:99px}',
        '#xzApkCard .xz-apk-persen{margin-top:10px;font-size:28px;font-weight:900}',
        '#xzApkCard .xz-apk-lanjut{margin-top:22px;border:0;background:transparent;color:#cfe3f7;font:inherit;font-size:15px;font-weight:800;cursor:pointer;padding:10px 16px}',
        '#xzApkCard button:focus-visible{outline:3px solid #90caf9;outline-offset:2px}'
      ].join('\n');
      document.head.appendChild(style);
      var card = document.createElement('section');
      card.id = 'xzApkCard';
      card.setAttribute('role', 'dialog');
      card.setAttribute('aria-modal', 'true');
      card.setAttribute('aria-label', 'user android');
      var isi = document.createElement('div');
      isi.className = 'xz-apk-isi';
      var user = document.createElement('h2');
      user.className = 'xz-apk-user';
      user.textContent = 'user android';
      var teks = document.createElement('p');
      teks.className = 'xz-apk-teks';
      teks.textContent = 'silahkan download dan install apk nya....';
      var baris = document.createElement('div');
      baris.className = 'xz-apk-baris';
      var nama = document.createElement('div');
      nama.className = 'xz-apk-nama';
      nama.textContent = 'xinzui.labs.apk';
      var unduh = document.createElement('button');
      unduh.type = 'button';
      unduh.id = 'xzDownloadApk';
      unduh.className = 'xz-apk-unduh';
      unduh.textContent = 'KLIK UNDUH';
      var rel = document.createElement('div');
      rel.className = 'xz-apk-rel';
      rel.setAttribute('role', 'progressbar');
      rel.setAttribute('aria-valuemin', '0');
      rel.setAttribute('aria-valuemax', '100');
      rel.setAttribute('aria-valuenow', '0');
      var bar = document.createElement('div');
      bar.className = 'xz-apk-bar';
      rel.appendChild(bar);
      var persen = document.createElement('div');
      persen.className = 'xz-apk-persen';
      persen.id = 'xzApkPersen';
      persen.textContent = '0%';
      var lanjut = document.createElement('button');
      lanjut.type = 'button';
      lanjut.className = 'xz-apk-lanjut';
      lanjut.textContent = 'LANJUT WEB';
      var overflowLama = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      lanjut.onclick = function () {
        try {
          localStorage.setItem('xz_apk_web_until',
            String(Date.now() + 7 * 24 * 3600 * 1000));
        } catch (e) {}
        document.body.style.overflow = overflowLama || '';
        card.remove();
      };
      var berjalan = false;
      function mulaiProses() {
        if (berjalan) return;
        berjalan = true;
        unduh.disabled = true;
        var mulai = Date.now();
        var durasi = 2800;
        function langkah() {
          var nilai = Math.min(100,
            Math.floor((Date.now() - mulai) / durasi * 100));
          bar.style.width = nilai + '%';
          persen.textContent = nilai + '%';
          rel.setAttribute('aria-valuenow', String(nilai));
          if (nilai < 100) {
            setTimeout(langkah, 40);
            return;
          }
          var a = document.createElement('a');
          a.href = 'https://api.xinzuilabs.xyz/apk/xinzui.labs.apk';
          a.setAttribute('download', '');
          a.style.display = 'none';
          document.body.appendChild(a);
          a.click();
          a.remove();
          berjalan = false;
          unduh.disabled = false;
        }
        langkah();
      }
      unduh.onclick = mulaiProses;
      baris.appendChild(nama);
      baris.appendChild(unduh);
      isi.appendChild(user);
      isi.appendChild(teks);
      isi.appendChild(baris);
      isi.appendChild(rel);
      isi.appendChild(persen);
      isi.appendChild(lanjut);
      card.appendChild(isi);
      document.body.appendChild(card);
      if (!sudahAuto) {
        try { sessionStorage.setItem('xz_apk_auto_done', '1'); } catch (e) {}
        setTimeout(mulaiProses, 400);
      }
    }
    if (document.body) tampilCard();
    else document.addEventListener('DOMContentLoaded', tampilCard);
  })();

  window.popupCard = function (opsi) {
    opsi = opsi || {};
    return new Promise(function (resolve) {
      var lama = document.getElementById('xzPopup');
      if (lama) lama.remove();
      var style = document.getElementById('xzPopupStyle');
      if (!style) {
        style = document.createElement('style');
        style.id = 'xzPopupStyle';
        style.textContent = [
          '#xzPopup{position:fixed;inset:0;z-index:99995;display:flex;align-items:center;justify-content:center;background:rgba(11,27,51,.5);padding:18px}',
          '#xzPopup .xz-box{background:#fff;border:1px solid #e1e7f0;border-radius:22px;box-shadow:0 24px 60px rgba(11,27,51,.35);padding:24px;width:min(420px,100%);max-height:calc(100dvh - 36px);overflow-y:auto;text-align:center;color:#141a2e;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}',
          '#xzPopup h2{margin:0 0 8px;font-size:20px}',
          '#xzPopup .xz-teks{color:#3b4a54;font-size:15px;line-height:1.6;white-space:pre-line;overflow-wrap:anywhere}',
          '#xzPopup textarea{width:100%;border:1px solid #e1e7f0;border-radius:12px;padding:12px 14px;font-size:16px;font-family:inherit;margin-top:14px;box-sizing:border-box}',
          '#xzPopup .xz-aksi{display:flex;gap:10px;margin-top:18px;flex-wrap:wrap}',
          '#xzPopup .xz-aksi button{flex:1;border:0;border-radius:12px;background:#1565c0;color:#fff;font-weight:800;min-height:50px;padding:0 18px;cursor:pointer;font-family:inherit;font-size:15px}',
          '#xzPopup .xz-aksi button.ghost{background:#eef2f7;color:#141a2e}',
          '#xzPopup .xz-aksi button.red{background:#d32f2f}',
          '#xzPopup .xz-aksi button.green{background:#159947}'
        ].join('\n');
        (document.head || document.documentElement).appendChild(style);
      }
      var wrap = document.createElement('div');
      wrap.id = 'xzPopup';
      wrap.setAttribute('role', 'dialog');
      wrap.setAttribute('aria-modal', 'true');
      var tombol = opsi.tombol && opsi.tombol.length ? opsi.tombol
        : [{ label: 'TUTUP', nilai: true }];
      wrap.innerHTML = '<div class="xz-box"><h2></h2><div class="xz-teks"></div>' +
        (opsi.input ? '<textarea rows="3"></textarea>' : '') +
        '<div class="xz-aksi"></div></div>';
      wrap.querySelector('h2').textContent = opsi.judul || 'XINZUI.LABS';
      wrap.querySelector('.xz-teks').textContent = opsi.teks || '';
      var area = wrap.querySelector('textarea');
      if (area) area.value = opsi.nilaiAwal || '';
      var aksi = wrap.querySelector('.xz-aksi');
      function selesai(nilai) { wrap.remove(); resolve(nilai); }
      tombol.forEach(function (t) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = t.label;
        if (t.kelas) b.className = t.kelas;
        b.onclick = function () {
          selesai(opsi.input && t.nilai ? area.value : t.nilai);
        };
        aksi.appendChild(b);
      });
      wrap.addEventListener('click', function (e) {
        if (e.target === wrap) selesai(null);
      });
      document.body.appendChild(wrap);
      if (area) area.focus();
    });
  };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-popup-judul]');
    if (!a) return;
    e.preventDefault(); e.stopPropagation();
    var sheet = a.closest('#sheet,#menuSheet,#portalSheet');
    if (sheet) sheet.hidden = true;
    ['sheetBackdrop','portalSheetBackdrop'].forEach(function(id){var x=document.getElementById(id);if(x)x.hidden=true});
    window.popupCard({ judul: a.getAttribute('data-popup-judul'),
      teks: a.getAttribute('data-popup-teks') || '' });
  }, true);
  (function filterDrawerTaskForce() {
    if (!/^\/app\//.test(location.pathname)) return;
    var tf = false;
    try {
      var idt = JSON.parse(localStorage.getItem('portal_identitas') || 'null');
      tf = !!(idt && idt.taskForce);
    } catch (e) {}
    if (!tf) return;
    var boleh = ['/app/stock-opname-v2/', '/app/planogram/', '/app/inventory/'];
    function bersih() {
      document.querySelectorAll('#sheet a,#menuSheet a').forEach(function (a) {
        if (!boleh.includes(a.getAttribute('href') || '')) a.remove();
      });
      document.querySelectorAll('a[href="/app/forum/"]').forEach(function (a) {
        if (!a.closest('#sheet,#menuSheet')) a.remove();
      });
    }
    if (document.body) bersih();
    else document.addEventListener('DOMContentLoaded', bersih);
    new MutationObserver(bersih).observe(document.documentElement,
      { childList: true, subtree: true });
  })();
  window.konfirmasiCard = function (teks, judul) {
    return window.popupCard({ judul: judul || 'KONFIRMASI', teks: teks,
      tombol: [{ label: 'BATAL', nilai: false, kelas: 'ghost' },
        { label: 'YA', nilai: true }] }).then(function (v) { return !!v; });
  };
  (function antiCopy() {
    var style = document.createElement('style');
    style.textContent = [
      'body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}',
      'input,textarea,select,[contenteditable="true"],.bubble,.bubble *,#chatLog,#chatLog *,#forumLog,#forumLog *,#chat,#chat *,.forum-panel,.forum-panel *{-webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important}',
      'img{-webkit-user-drag:none;user-drag:none}',
      'html,body{touch-action:pan-x pan-y;overscroll-behavior-y:auto}',
      'button,a,.card,.app,.stat,.order,.nav,.bb-btn,.chip,.pkg,.feat,.direct-head,.wa-thread{touch-action:pan-x pan-y}',
      '.app img,.app svg,.stat img,.card-btn img,.nav img{pointer-events:none}',
      '#sheet .ps-grid a small{display:block;margin-top:3px;font-weight:800;letter-spacing:.02em}',
      '.slider-list,#users,#orders,#logs,#waQueue,#usage,#auditLog,#trialList,#blokirList,#prices,#bcHistory,#deviceRequests,#logAppList,#directClerkList,#statGrid,#hrmBranch,#hrmToko,#hrmJabatan{overscroll-behavior:auto!important;-webkit-overflow-scrolling:touch;touch-action:pan-y}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(style);
    function bolehCopy(el) {
      return !!(el && el.closest &&
        el.closest('input,textarea,select,[contenteditable="true"],.bubble,#chatLog,#forumLog,#chat,#legacyChat'));
    }
    document.addEventListener('contextmenu', function (e) {
      if (!bolehCopy(e.target)) e.preventDefault();
    }, true);
    document.addEventListener('copy', function (e) {
      if (!bolehCopy(e.target)) e.preventDefault();
    }, true);
    document.addEventListener('selectstart', function (e) {
      if (!bolehCopy(e.target)) e.preventDefault();
    }, true);
  })();
  var MAX_MS = 5000;
  var aktif = new Map();       // kunci request -> {promise, label, mulai}
  var kunciEl = new Map();     // elemen -> {n, disabled}
  var tombolTerakhir = null;
  var overlay = null, banner = null, labelEl = null, barEl = null;
  var bannerTeks = null, bannerBtn = null;
  var timerOverlay = null, timerSembunyi = null, timerBanner = null, timerTampil = null;
  var overlaySejak = 0, bannerUntuk = null;

  function buatUI() {
    if (overlay) return;
    var style = document.createElement('style');
    style.textContent = [
      '#xzProses{position:fixed;inset:0;z-index:99990;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.45)}',
      '#xzProses[hidden]{display:none}',
      '#xzProses .xz-kartu{background:#fff;border:1px solid #e1e7f0;border-radius:20px;box-shadow:0 18px 44px rgba(20,26,46,.18);padding:24px 28px;width:min(340px,86vw);text-align:center;color:#141a2e;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}',
      '#xzProses .xz-spin{width:52px;height:52px;margin:0 auto 14px;border-radius:50%;border:6px solid #e1e7f0;border-top-color:#1565c0;animation:xzPutar .8s linear infinite}',
      '@keyframes xzPutar{to{transform:rotate(360deg)}}',
      '#xzProses .xz-label{font-weight:800;font-size:16px;margin-bottom:12px;overflow-wrap:anywhere}',
      '#xzProses .xz-rel{height:8px;border-radius:99px;background:#eef2f7;overflow:hidden}',
      '#xzProses .xz-bar{height:100%;width:0;border-radius:99px;background:#1565c0;transition:width 5s linear}',
      '#xzBanner{position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 10px);z-index:99991;width:min(560px,calc(100vw - 24px));background:#141a2e;color:#fff;border-radius:14px;box-shadow:0 14px 36px rgba(20,26,46,.28);padding:12px 14px;display:flex;gap:10px;align-items:center;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;font-size:14px;font-weight:700}',
      '#xzBanner[hidden]{display:none}',
      '#xzBanner span{flex:1;overflow-wrap:anywhere}',
      '#xzBanner button{flex:0 0 auto;border:0;border-radius:10px;background:#fff;color:#141a2e;font-weight:900;min-height:40px;padding:0 14px;cursor:pointer}',
      'button.xz-busy{opacity:.65;cursor:wait!important}',
      '@media (prefers-reduced-motion: reduce){#xzProses .xz-spin{animation:none;border-top-color:#e1e7f0}#xzProses .xz-bar{transition:none;width:100%!important}}'
    ].join('\n');
    document.head.appendChild(style);
    overlay = document.createElement('div');
    overlay.id = 'xzProses'; overlay.hidden = true;
    overlay.setAttribute('role', 'status'); overlay.setAttribute('aria-live', 'polite');
    overlay.innerHTML = '<div class="xz-kartu"><div class="xz-spin" aria-hidden="true"></div>' +
      '<div class="xz-label"></div><div class="xz-rel"><div class="xz-bar"></div></div></div>';
    document.body.appendChild(overlay);
    labelEl = overlay.querySelector('.xz-label');
    barEl = overlay.querySelector('.xz-bar');
    banner = document.createElement('div');
    banner.id = 'xzBanner'; banner.hidden = true;
    banner.setAttribute('role', 'status'); banner.setAttribute('aria-live', 'polite');
    banner.innerHTML = '<span></span><button type="button">CEK LAGI</button>';
    document.body.appendChild(banner);
    bannerTeks = banner.querySelector('span');
    bannerBtn = banner.querySelector('button');
    bannerBtn.addEventListener('click', function () {
      if (bannerUntuk && aktif.has(bannerUntuk)) {
        bannerTeks.textContent = 'Proses belum selesai. Jangan kirim ulang, data tetap tersimpan di layar.';
      } else {
        banner.hidden = true; bannerUntuk = null;
      }
    });
  }

  function tampilOverlay(label) {
    buatUI();
    clearTimeout(timerSembunyi);
    if (overlay.hidden && !timerTampil) {
      timerTampil = setTimeout(function () {
        timerTampil = null;
        if (aktif.size) tampilOverlay(label);
      }, 250);
      labelEl.textContent = label || 'Memproses...';
      return;
    }
    if (overlay.hidden) {
      overlay.hidden = false;
      overlaySejak = Date.now();
      barEl.style.transition = 'none'; barEl.style.width = '0';
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          barEl.style.transition = ''; barEl.style.width = '100%';
        });
      });
      clearTimeout(timerOverlay);
      timerOverlay = setTimeout(lewatBatas, MAX_MS);
    }
    labelEl.textContent = label || 'Memproses...';
  }
  function lewatBatas() {
    if (overlay) overlay.hidden = true;
    var kunci = aktif.keys().next().value;
    if (!kunci) return;
    bannerUntuk = kunci;
    bannerTeks.textContent = 'Proses belum selesai. Jangan kirim ulang, data tetap tersimpan di layar.';
    bannerBtn.textContent = 'CEK LAGI';
    banner.hidden = false;
  }
  function selesaiOverlay(kunci, ok) {
    if (aktif.size > 0) {
      var sisa = aktif.values().next().value;
      if (sisa && !overlay.hidden) labelEl.textContent = sisa.label;
      return;
    }
    clearTimeout(timerOverlay);
    clearTimeout(timerTampil); timerTampil = null;
    clearTimeout(timerSembunyi);
    timerSembunyi = setTimeout(function () { if (overlay) overlay.hidden = true; }, 150);
    if (banner && !banner.hidden && bannerUntuk === kunci) {
      bannerTeks.textContent = ok
        ? 'Proses selesai.'
        : 'Proses gagal. Data tetap tersimpan di layar, periksa lalu coba lagi.';
      bannerBtn.textContent = 'TUTUP';
      clearTimeout(timerBanner);
      timerBanner = setTimeout(function () { banner.hidden = true; bannerUntuk = null; }, 5000);
    }
  }

  function kunciElemen(el) {
    if (!el || el === bannerBtn) return;
    var s = kunciEl.get(el);
    if (!s) { s = { n: 0, disabled: !!el.disabled }; kunciEl.set(el, s); }
    s.n++;
    el.disabled = true;
    if (el.tagName === 'BUTTON') { el.classList.add('xz-busy'); el.setAttribute('aria-busy', 'true'); }
  }
  function lepasElemen(el) {
    var s = kunciEl.get(el);
    if (!s) return;
    s.n--;
    if (s.n > 0) return;
    kunciEl.delete(el);
    el.disabled = s.disabled;
    el.classList.remove('xz-busy'); el.removeAttribute('aria-busy');
  }
  function elemenDikunci() {
    var hasil = [];
    var btn = tombolTerakhir;
    if (!btn || !document.contains(btn)) return hasil;
    hasil.push(btn);
    var wadah = btn.closest && btn.closest('form,.modal,.loginbox,section,.card');
    if (wadah) {
      wadah.querySelectorAll('input,textarea,select,button').forEach(function (el) {
        if (hasil.indexOf(el) < 0) hasil.push(el);
      });
    }
    return hasil;
  }

  function hash(s) {
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (var i = 0; i < s.length; i++) {
      var ch = s.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16) + (h1 >>> 0).toString(16);
  }
  function kunciIdempoten(kunci) {
    var nama = 'xz_idem_' + hash(kunci);
    try {
      var lama = JSON.parse(sessionStorage.getItem(nama) || 'null');
      if (lama && lama.exp > Date.now()) return lama.id;
      var id = 'xz-' + Date.now().toString(36) + '-' +
        Array.from(crypto.getRandomValues(new Uint8Array(8)))
          .map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
      sessionStorage.setItem(nama, JSON.stringify({ id: id, exp: Date.now() + 10 * 60 * 1000 }));
      return id;
    } catch (e) { return 'xz-' + hash(kunci); }
  }

  function labelDari(url, tombol) {
    var teks = tombol ? String(tombol.textContent || '').trim().replace(/\s+/g, ' ') : '';
    if (/login/i.test(url)) return 'Login...';
    if (/check|cek-nik/i.test(url)) return 'Check data...';
    if (/order/i.test(url)) return 'Memproses pembayaran...';
    if (/chat|broadcast|forum/i.test(url)) return 'Mengirim pesan...';
    if (/switch-toko/i.test(url)) return 'Switch toko...';
    if (/logout/i.test(url)) return 'Logout...';
    if (/admin/i.test(url)) return 'Memproses data admin...';
    if (/clerk|kasir/i.test(url)) return 'Memproses clerk...';
    if (/scan|rak|plu|\/so|hpp|repacking/i.test(url)) return 'Memproses data toko...';
    if (teks && teks.length <= 32) return teks.charAt(0) + teks.slice(1).toLowerCase() + '...';
    return 'Memproses...';
  }
  function perluAnimasi(method, url) {
    var path;
    try { var u = new URL(url, location.href); path = u.pathname;
      var pp = u.searchParams.get('__path');
      if (pp) path = '/' + pp.replace(/\/+$/, '');
    } catch (e) { return false; }
    if (method === 'GET' && path.indexOf('/api/portal/admin/') === 0) return false;
    if (new URL(url, location.href).origin !== location.origin) return false;
    if (/\/(poll|session-check|session-activity|activity|dibaca|log-lokasi|log-cektoko|config|online|read|unread)$/.test(path)) return false;
    if (method !== 'GET') return true;
    if (/\/api\/portal\/(catalog|me|chat)$/.test(path)) return false;
    if (/\/api\/portal\/admin\/(overview|orders|chat|chat\/threads|forum|legacy|wa-pending|usage)$/.test(path)) return false;
    return /(scan|rak|plu|\/so\b|hpp|repacking|kasir|dashboard|search|cek|check|status)/i.test(path);
  }
  function bodyKunci(body) {
    if (body == null) return '';
    if (typeof body === 'string') return body;
    if (body instanceof URLSearchParams) return body.toString();
    if (typeof FormData !== 'undefined' && body instanceof FormData) {
      var bagian = [];
      body.forEach(function (v, k) {
        bagian.push(k + '=' + (v && v.name ? v.name + ':' + v.size : String(v)));
      });
      return bagian.join('&');
    }
    if (typeof Blob !== 'undefined' && body instanceof Blob) return 'blob:' + body.size + ':' + body.type;
    return String(body);
  }


  var IDLE_MS = 10 * 60 * 1000;
  var aktivitasTerakhir = Date.now();
  var aktivitasTulisTerakhir = 0;
  var pingTerakhir = 0;
  var pingBerjalan = false;
  function catatAktivitas() {
    aktivitasTerakhir = Date.now();
    if (aktivitasTerakhir - aktivitasTulisTerakhir >= 5000) {
      aktivitasTulisTerakhir = aktivitasTerakhir;
      try { localStorage.setItem('portal_last_activity', String(aktivitasTerakhir)); } catch (e) {}
    }
    if (location.pathname.indexOf('/akses-labs') >= 0) return;
    var exp = 0;
    try { exp = Number(localStorage.getItem('portal_exp') || 0); } catch (e) {}
    if (!exp || exp < Date.now()) return;
    if (pingBerjalan || Date.now() - pingTerakhir < 45000) return;
    pingBerjalan = true; pingTerakhir = Date.now();
    var jobs = [fetchAsli('/api/portal/activity', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}'
    }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (d && d.sesiBerakhir) {
        try {
          localStorage.setItem('portal_exp', String(d.sesiBerakhir));
          var cu = JSON.parse(localStorage.getItem('cekexp_user') || 'null');
          if (cu) { cu.berlakuSampai = new Date(d.sesiBerakhir).toISOString();
            localStorage.setItem('cekexp_user', JSON.stringify(cu)); }
        } catch (e) {}
        window.dispatchEvent(new CustomEvent('xinzui-session-extended',
          { detail: { sesiBerakhir: d.sesiBerakhir } }));
      }
    }).catch(function () {})];
    var clerkToken = '';
    try { clerkToken = localStorage.getItem('clerk_token') || ''; } catch (e) {}
    if (clerkToken) {
      jobs.push(fetchAsli('/app/clerk/api/session-activity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json',
          Authorization: 'Bearer ' + clerkToken }, body: '{}'
      }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
        if (d && d.token) {
          try {
            localStorage.setItem('clerk_token', d.token);
            var user = JSON.parse(localStorage.getItem('clerk_user') || 'null');
            if (user) { user.sesiDeadline = d.sesiBerakhir;
              user.sesiBerakhir = d.sesiBerakhir;
              localStorage.setItem('clerk_user', JSON.stringify(user)); }
          } catch (e) {}
          window.dispatchEvent(new CustomEvent('xinzui-clerk-extended',
            { detail: { token: d.token, sesiBerakhir: d.sesiBerakhir } }));
        }
      }).catch(function () {}));
    }
    Promise.all(jobs).then(function () { pingBerjalan = false; });
  }
  ['pointerdown', 'keydown', 'input', 'change', 'touchstart', 'wheel']
    .forEach(function (nama) {
      document.addEventListener(nama, catatAktivitas, { passive: true, capture: true });
    });
  document.addEventListener('scroll', catatAktivitas, { passive: true, capture: true });
  setInterval(function () {
    if (location.pathname.indexOf('/akses-labs') >= 0) return;
    var exp = 0, terakhir = aktivitasTerakhir;
    try {
      exp = Number(localStorage.getItem('portal_exp') || 0);
      terakhir = Math.max(terakhir,
        Number(localStorage.getItem('portal_last_activity') || 0));
    } catch (e) {}
    if (!exp) return;
    if (Date.now() - terakhir >= IDLE_MS) {
      try {
        localStorage.removeItem('portal_exp');
        localStorage.removeItem('portal_last_activity');
        sessionStorage.removeItem('xinzui_so_sync');
      } catch (e) {}
      fetchAsli('/api/portal/logout', { method: 'POST',
        headers: { 'Content-Type': 'application/json' }, body: '{}' })
        .catch(function () {}).then(function () {
          if (location.pathname !== '/xinzui-labs/') location.href = '/xinzui-labs/';
          else location.reload();
        });
    }
  }, 15000);

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('button,a');
    if (btn) tombolTerakhir = btn;
    var tujuan = btn && btn.getAttribute && btn.getAttribute('href');
    var beranda = document.getElementById('beranda');
    var cardApp = btn && btn.classList && btn.classList.contains('app') &&
      beranda && !beranda.hidden;
    if ((tujuan && (tujuan.indexOf('/app/') === 0 || tujuan.indexOf('/xinzui-labs/app/') === 0)) || cardApp) {
      if (window.__xzNavigasi) { e.preventDefault(); e.stopPropagation(); return; }
      window.__xzNavigasi = true;
      tampilOverlay('Membuka aplikasi...');
      setTimeout(function () {
        window.__xzNavigasi = false;
        if (overlay) overlay.hidden = true;
        bannerUntuk = '__navigasi';
        bannerTeks.textContent = 'Aplikasi belum terbuka. Jangan klik berulang, cek koneksi lalu coba lagi.';
        bannerBtn.textContent = 'TUTUP';
        banner.hidden = false;
      }, MAX_MS);
    }
  }, true);

  document.addEventListener('submit', function (e) {
    if (e.target && e.target.dataset && e.target.dataset.xzBusy === '1') {
      e.preventDefault(); e.stopPropagation();
    }
  }, true);

  var fetchAsli = window.fetch.bind(window);
  function cekResponsGpsMati(r) {
    try {
      if (!r || r.type === 'opaque' || r.status !== 403) return;
      var ct = (r.headers && r.headers.get && r.headers.get('Content-Type')) || '';
      if (ct.indexOf('application/json') < 0) return;
      r.clone().json().then(function (d) {
        if (d && d.gpsMati === true && typeof paksaCekGpsHeartbeat === 'function') {
          paksaCekGpsHeartbeat();
        }
      }).catch(function () {});
    } catch (e) {}
  }
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var method = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
    var cekGpsResp = false;
    try {
      var uGps = new URL(url, location.href);
      cekGpsResp = uGps.pathname !== '/api/portal/gps' &&
        (uGps.origin === location.origin || /^\/(api\/portal|app)\//.test(uGps.pathname));
    } catch (e) {}
    if (!perluAnimasi(method, url)) {
      var pRaw = fetchAsli(input, init);
      if (!cekGpsResp) return pRaw;
      return pRaw.then(function (r) { cekResponsGpsMati(r); return r; });
    }
    var body = init && 'body' in init ? init.body : null;
    var kunci = method + ' ' + url + ' ' + bodyKunci(body);
    var berjalan = aktif.get(kunci);
    if (berjalan) {
      tampilOverlay(berjalan.label);
      return berjalan.promise.then(function (r) { return r.clone(); });
    }
    var label = labelDari(url, tombolTerakhir);
    var elemen = elemenDikunci();
    elemen.forEach(kunciElemen);
    var form = tombolTerakhir && tombolTerakhir.closest && tombolTerakhir.closest('form');
    if (form) form.dataset.xzBusy = '1';
    tampilOverlay(label);

    var argumen = [input, init];
    if (method !== 'GET' && typeof input === 'string') {
      try {
        var headers = new Headers((init && init.headers) || {});
        if (!headers.has('X-Idempotency-Key')) headers.set('X-Idempotency-Key', kunciIdempoten(kunci));
        argumen = [input, Object.assign({}, init || {}, { headers: headers })];
      } catch (e) { /* header opsional, request tetap jalan */ }
    }
    var promise = fetchAsli.apply(null, argumen);
    aktif.set(kunci, { promise: promise, label: label, mulai: Date.now() });
    function beres(ok) {
      aktif.delete(kunci);
      elemen.forEach(lepasElemen);
      if (form) delete form.dataset.xzBusy;
      selesaiOverlay(kunci, ok);
    }
    promise.then(function (r) { if (cekGpsResp) cekResponsGpsMati(r); beres(!!r.ok); }, function () { beres(false); });
    return promise.then(function (r) { return r.clone(); });
  };


  var gpsGuardMulai = false, gpsWatchId = null, gpsIzin = null;
  var gpsSuksesTerakhir = 0, gpsErrorAwal = 0, gpsErrorCount = 0;
  var gpsSedangLogout = false, gpsCekUlangTimer = null;
  var gpsHeartbeatTerakhir = 0, gpsHeartbeatSedang = false;
  var GPS_HEARTBEAT_MS = 90000;
  function sesiPortalJalan() {
    if (location.pathname.indexOf('/akses-labs') >= 0) return false;
    try { if (sessionStorage.getItem('xz_sesi_belum_siap') === '1') return false; } catch (e) {}
    try {
      if (sessionStorage.getItem('xinzui_test_admin') === '1') return false;
      if (localStorage.getItem('portal_test_admin') === '1') return false;
      if (sessionStorage.getItem('xinzui_admin_portal') === '1') return false;
      if (localStorage.getItem('portal_admin_portal') === '1') return false;
    } catch (e) {}
    try {
      var exp = Number(localStorage.getItem('portal_exp') || 0);
      return !!exp && exp > Date.now();
    } catch (e) { return false; }
  }
  function logoutGpsMati() {
    if (gpsSedangLogout || !sesiPortalJalan()) return;
    gpsSedangLogout = true;
    try {
      localStorage.removeItem('portal_exp');
      localStorage.removeItem('portal_last_activity');
      localStorage.removeItem('portal_logged_in');
      localStorage.removeItem('clerk_token');
      localStorage.removeItem('clerk_user');
      localStorage.removeItem('cekexp_user');
      sessionStorage.removeItem('xinzui_so_sync');
    } catch (e) {}
    if (new URLSearchParams(location.search).get('gps') === 'mati') return;
    var selesai = function () {
      var base = location.pathname.indexOf('/xinzui-labs') === 0
        ? '/xinzui-labs/' : '/';
      location.href = base + '?gps=mati';
    };
    try {
      fetchAsli('/api/portal/logout', { method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ alasan: 'gps-mati' }) })
        .catch(function () {}).then(selesai);
      setTimeout(selesai, 2500);
    } catch (e) { selesai(); }
  }
  function kirimHeartbeatGps(pos) {
    if (document.hidden || !sesiPortalJalan() || gpsHeartbeatSedang) return;
    if (!pos || !pos.coords) return;
    var lat = Number(pos.coords.latitude);
    var lng = Number(pos.coords.longitude);
    if (!isFinite(lat) || !isFinite(lng) || lat < -90 || lat > 90 ||
        lng < -180 || lng > 180 || (lat === 0 && lng === 0)) return;
    var kini = Date.now();
    if (gpsHeartbeatTerakhir && kini - gpsHeartbeatTerakhir < GPS_HEARTBEAT_MS) return;
    gpsHeartbeatTerakhir = kini;
    gpsHeartbeatSedang = true;
    try {
      var fn = typeof fetchAsli === 'function' ? fetchAsli : window.fetch;
      Promise.resolve(fn('/api/portal/gps', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lat: lat, lng: lng })
      })).then(function (r) {
        if (!r || !r.ok) gpsHeartbeatTerakhir = 0;
      }).catch(function () {
        gpsHeartbeatTerakhir = 0;
      }).then(function () {
        gpsHeartbeatSedang = false;
      });
    } catch (e) {
      gpsHeartbeatTerakhir = 0;
      gpsHeartbeatSedang = false;
    }
  }
  function paksaCekGpsHeartbeat() {
    gpsHeartbeatTerakhir = 0;
    cekGpsSekali();
  }
  function catatGpsSukses(pos) {
    gpsSuksesTerakhir = Date.now();
    gpsErrorAwal = 0; gpsErrorCount = 0;
    if (gpsCekUlangTimer) { clearTimeout(gpsCekUlangTimer); gpsCekUlangTimer = null; }
    kirimHeartbeatGps(pos);
  }
  function cekGpsSekali() {
    if (!navigator.geolocation || !sesiPortalJalan()) return;
    navigator.geolocation.getCurrentPosition(function (pos) { catatGpsSukses(pos); },
      catatGpsError, { enableHighAccuracy: false, timeout: 10000, maximumAge: 30000 });
  }
  function catatGpsError(err) {
    if (!sesiPortalJalan() || gpsSedangLogout) return;
    var kode = err && err.code;
    if (kode === 1) { logoutGpsMati(); return; }
    var kini = Date.now();
    if (!gpsErrorAwal) gpsErrorAwal = kini;
    gpsErrorCount++;
    if (gpsErrorCount >= 3 && kini - gpsErrorAwal >= 15000 &&
        kini - gpsSuksesTerakhir >= 20000) {
      logoutGpsMati(); return;
    }
    if (!gpsCekUlangTimer) {
      gpsCekUlangTimer = setTimeout(function () {
        gpsCekUlangTimer = null; cekGpsSekali();
      }, 10000);
    }
  }
  function mulaiGuardGps() {
    if (gpsGuardMulai || !sesiPortalJalan()) return;
    if (!navigator.geolocation) { logoutGpsMati(); return; }
    gpsGuardMulai = true;
    gpsSuksesTerakhir = Date.now();
    cekGpsSekali();
    try {
      gpsWatchId = navigator.geolocation.watchPosition(function (pos) { catatGpsSukses(pos); },
        catatGpsError,
        { enableHighAccuracy: false, maximumAge: 30000, timeout: 15000 });
    } catch (e) { catatGpsError(e); }
    if (navigator.permissions && navigator.permissions.query) {
      navigator.permissions.query({ name: 'geolocation' })
        .then(function (izin) {
          gpsIzin = izin;
          if (izin.state === 'denied') logoutGpsMati();
          izin.onchange = function () {
            if (izin.state === 'denied') logoutGpsMati();
            else if (izin.state === 'granted') { catatGpsSukses(); cekGpsSekali(); }
          };
        }).catch(function () {});
    }
  }
  window.mulaiGuardGpsXinzui = mulaiGuardGps;
  window.__xinzuiGpsGuard = {
    catatSukses: catatGpsSukses, catatError: catatGpsError,
    state: function () { return { mulai: gpsGuardMulai,
      suksesTerakhir: gpsSuksesTerakhir, errorAwal: gpsErrorAwal,
      errorCount: gpsErrorCount, logout: gpsSedangLogout }; }
  };
  document.addEventListener('visibilitychange', function () {
    if (document.hidden || !sesiPortalJalan()) return;
    mulaiGuardGps();
    cekGpsSekali();
  });
  setInterval(function () {
    if (sesiPortalJalan()) mulaiGuardGps();
  }, 5000);
  mulaiGuardGps();

  try {
    if (sessionStorage.getItem('xinzui_admin_portal') === '1') {
      document.querySelectorAll('#portalBar a[href$="#chat"], #portalBar a[href$="/app/forum/"]')
        .forEach(function (a) {
          var forum = a.href.indexOf('/app/forum/') >= 0;
          a.href = (window.__XZ_BASE || '') + '/akses-labs/#' +
            (forum ? 'forumCard' : 'chatCard');
        });
    }
  } catch (e) {}
  (function saringShortcutRole() {
    var sheet = document.getElementById('sheet');
    var bar = document.getElementById('portalBar');
    if (!sheet && !bar) return;
    try {
      if (sessionStorage.getItem('xinzui_admin_portal') === '1') return;
    } catch (e) {}
    fetch('/api/portal/me', { credentials: 'include' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (me) {
        if (!me || !me.loggedIn || !me.catalog ||
            !Array.isArray(me.catalog.apps)) return;
        var boleh = {};
        me.catalog.apps.forEach(function (a) { boleh[a.id] = true; });
        if (!me.adminPortal) {
          document.querySelectorAll(
            '#sheet a[href="/app/cctv/"],#sheet a[href="/app/ikt-online/"],' +
            '#menuSheet a[href="/app/cctv/"],#menuSheet a[href="/app/ikt-online/"]')
            .forEach(function (a) { a.remove(); });
        }
        ['inventory', 'planogram', 'mutasi-per-plu', 'lpb-pda']
          .forEach(function (id) {
            if (me.crew && (id === 'inventory' || id === 'planogram'))
              return;
            document.querySelectorAll(
              '#sheet a[href="/app/' + id + '/"]')
              .forEach(function (a) {
                if (a.querySelector('small')) return;
                var s = document.createElement('small');
                s.textContent = 'basic';
                a.appendChild(s);
              });
          });
        var terbatasRole = !!me.taskForce || !!me.crew;
        if (!terbatasRole) return;
        document.querySelectorAll('#sheet a').forEach(function (a) {
          var h = a.getAttribute('href') || '';
          var m = h.match(/\/app\/([a-z0-9-]+)\//);
          if (m) { if (!boleh[m[1]]) a.remove(); return; }
          var teks = (a.textContent || '').toUpperCase();
          if (teks.indexOf('SO PDA') >= 0 && !boleh['so-pda']) a.remove();
          else if (teks.indexOf('STOCK OPNAME V1') >= 0) a.remove();
          else if (teks.indexOf('AKSES CCTV') >= 0) a.remove();
          else if (teks.trim() === 'COMING SOON') a.remove();
        });
        if (me.taskForce) {
          document.querySelectorAll('#portalBar a[href$="#chat"]')
            .forEach(function (a) { a.remove(); });
        }
      }).catch(function () {});
  })();

  function pollBadgeForum() {
    var b = document.getElementById('forumBadgeBar');
    if (!b || document.hidden) return;
    fetch('/api/portal/forum/unread', { credentials: 'include' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d) return;
        var n = Math.max(0, Number(d.unread) || 0);
        b.textContent = n > 99 ? '99+' : String(n);
        b.hidden = n === 0;
      }).catch(function () {});
  }
  if (document.getElementById('forumBadgeBar')) {
    pollBadgeForum();
    setInterval(pollBadgeForum, 10000);
    window.addEventListener('focus', pollBadgeForum);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) pollBadgeForum();
    });
  }

  try {
    if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (sessionStorage.getItem('xz_sw_v74_reload') === '1') return;
        sessionStorage.setItem('xz_sw_v74_reload', '1');
        location.reload();
      });
    }
  } catch (e) {}
  window.XinzuiProses = {
    mulai: function (label) { tampilOverlay(label || 'Memproses...'); },
    selesai: function () {
      clearTimeout(timerOverlay);
      if (overlay) overlay.hidden = true;
      if (banner) banner.hidden = true;
    }
  };
  var bagikanWeb = async function (blob, nama, mime) {
    try {
      var file = new File([blob], nama, { type: mime });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: nama });
        return 'share-web';
      }
    } catch (e) {
      if (e && e.name === 'AbortError') return 'batal';
    }
    try {
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = nama;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
      return 'download-web';
    } catch (e) {
      return null;
    }
  };
  window.__xzBagikanBlob = async function (blob, nama) {
    var bridge = window.XinzuiNative;
    var internals = window.__TAURI_INTERNALS__;
    var invokeRust = (internals && typeof internals.invoke === 'function')
      ? function (cmd, args) { return internals.invoke(cmd, args); } : null;
    if (!invokeRust && (!bridge || typeof bridge.shareFile !== 'function')) return null;
    if (!blob || !blob.size) throw new Error('File kosong');
    var ext = String(nama || '').split('.').pop().toLowerCase();
    var mimeMap = {
      png: 'image/png',
      jpg: 'image/jpeg',
      jpeg: 'image/jpeg',
      webp: 'image/webp',
      gif: 'image/gif',
      pdf: 'application/pdf',
      xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      xls: 'application/vnd.ms-excel',
      csv: 'text/csv',
      txt: 'text/plain',
      json: 'application/json',
      zip: 'application/zip'
    };
    var mime = blob.type || mimeMap[ext] || 'application/octet-stream';
    var buf = await blob.arrayBuffer();
    var bytes = new Uint8Array(buf);
    var parts = [];
    var chunk = 0x8000;
    for (var i = 0; i < bytes.length; i += chunk) {
      parts.push(String.fromCharCode.apply(null, bytes.subarray(i, i + chunk)));
    }
    var base64 = btoa(parts.join(''));
    var parseHasil = function (raw) {
      if (!raw) return { ok: false, error: 'Respons native kosong' };
      if (typeof raw === 'object') return raw;
      try { return JSON.parse(raw); } catch (e) {
        return { ok: false, error: 'Respons native tidak valid' };
      }
    };
    var errShare = '';
    try {
      if (invokeRust) {
        await invokeRust('share_file', { base64: base64, name: nama, mime: mime });
        return 'share-native';
      }
      var resShare = parseHasil(await bridge.shareFile(base64, nama, mime));
      if (resShare && resShare.ok) return 'share-native';
      errShare = (resShare && resShare.error) || 'Gagal membagikan file';
    } catch (e) {
      errShare = (e && e.message) || 'Gagal membagikan file';
    }
    if (invokeRust || (bridge && typeof bridge.saveFile === 'function')) {
      var errSave = '';
      try {
        if (invokeRust) {
          await invokeRust('save_file', { base64: base64, name: nama, mime: mime });
          return 'download-native';
        }
        var resSave = parseHasil(await bridge.saveFile(base64, nama, mime));
        if (resSave && resSave.ok) return 'download-native';
        errSave = (resSave && resSave.error) || 'Gagal menyimpan file';
      } catch (e) {
        errSave = (e && e.message) || 'Gagal menyimpan file';
      }
      var caraWeb = await bagikanWeb(blob, nama, mime);
      if (caraWeb) return caraWeb;
      throw new Error('Gagal membagikan file. Perbarui APK ke versi terbaru lalu coba lagi.');
    }
    var caraWeb2 = await bagikanWeb(blob, nama, mime);
    if (caraWeb2) return caraWeb2;
    throw new Error('Gagal membagikan file. Perbarui APK ke versi terbaru lalu coba lagi.');
  };
  if (document.body) buatUI();
  else document.addEventListener('DOMContentLoaded', buatUI);

  try {
    (function xzMusicMiniInit() {
      if (window.__xzMusicMini) return;
      var p = location.pathname || '';
      if (/\/app\/music-mp3(\/|$)/.test(p)) return;
      if (/(^|\/)akses-labs(\/|$)/.test(p)) return;
      var STATE_KEY = 'xz_music_state';
      var raw = null;
      try { raw = sessionStorage.getItem(STATE_KEY); } catch (e) { return; }
      if (!raw) return;
      var state = null;
      try { state = JSON.parse(raw); } catch (e) { return; }
      if (!state || !state.playing || !Array.isArray(state.antrean) || !state.antrean.length) return;
      var antrean = state.antrean.slice(0, 30);
      var idx = Math.max(0, Math.min(antrean.length - 1, Number(state.idx) || 0));
      if (!antrean[idx] || !antrean[idx].id) return;
      window.__xzMusicMini = true;

      var acak = !!state.acak;
      var ulangi = !!state.ulangi;
      var pendingSeek = Math.max(0, Number(state.waktu) || 0);
      var lastSave = 0;
      var closingPage = false;
      var destroyed = false;
      var wantPlay = true;

      var IKON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
      var IKON_JEDA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
      var IKON_NEXT = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 5h2v14h-2zM4 5v14l10.5-7z"/></svg>';
      var IKON_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
      var IKON_NOTE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"/></svg>';

      function urlStream(l, retry) {
        var s = '/app/music-mp3/api/stream?id='+encodeURIComponent(l.id)+(retry ? '&retry=1' : '');
        return window.__XZ_API_URL ? window.__XZ_API_URL(s) : s;
      }

      function simpanState(paksaPlaying) {
        if (destroyed || !antrean.length) return;
        try {
          var isPlaying = typeof paksaPlaying === 'boolean' ? paksaPlaying : !audio.paused;
          var t = (isFinite(audio.currentTime) && audio.currentTime > 0)
            ? audio.currentTime : (pendingSeek > 0 ? pendingSeek : 0);
          sessionStorage.setItem(STATE_KEY, JSON.stringify({
            antrean: antrean,
            idx: idx,
            waktu: Math.floor(t * 10) / 10,
            playing: isPlaying,
            acak: acak,
            ulangi: ulangi,
            ts: Date.now()
          }));
        } catch (e) {}
      }

      function setMediaSession(l) {
        if (!('mediaSession' in navigator)) return;
        try {
          navigator.mediaSession.metadata = new MediaMetadata({
            title: l.judul || 'Music',
            artist: l.artis || 'XINZUI.LABS',
            artwork: l.thumbnail ? [{ src: l.thumbnail, sizes: '512x512', type: 'image/jpeg' }] : []
          });
        } catch (e) {}
      }

      function setPlaybackState(playing) {
        if (!('mediaSession' in navigator)) return;
        try {
          navigator.mediaSession.playbackState = playing ? 'playing' : 'paused';
        } catch (e) {}
      }

      function updatePosState() {
        if (!('mediaSession' in navigator) || !navigator.mediaSession.setPositionState) return;
        if (!isFinite(audio.duration) || audio.duration <= 0) return;
        try {
          navigator.mediaSession.setPositionState({
            duration: audio.duration,
            playbackRate: audio.playbackRate || 1,
            position: Math.min(audio.currentTime || 0, audio.duration)
          });
        } catch (e) {}
      }

      var audio = document.createElement('audio');
      audio.id = 'xzMusicMiniAudio';
      audio.preload = 'auto';
      audio.style.display = 'none';

      var wrap = null, btnPlay = null, progFill = null;
      var coverImg = null, coverPh = null, judulEl = null, artisEl = null;

      function updateBtn(playing) {
        if (btnPlay) {
          btnPlay.innerHTML = playing ? IKON_JEDA : IKON_PLAY;
          btnPlay.setAttribute('aria-label', playing ? 'Jeda' : 'Putar');
        }
        setPlaybackState(playing);
      }

      function renderTrack(l) {
        if (!wrap) return;
        judulEl.textContent = l.judul || '-';
        artisEl.textContent = l.artis || '';
        if (l.thumbnail) {
          coverImg.src = l.thumbnail;
          coverImg.hidden = false;
          coverPh.hidden = true;
        } else {
          coverImg.hidden = true;
          coverPh.hidden = false;
        }
      }

      function muatLagu(i, autoMain, awalWaktu) {
        if (i < 0 || i >= antrean.length) return;
        idx = i;
        var l = antrean[idx];
        pendingSeek = awalWaktu > 0 ? awalWaktu : 0;
        wantPlay = !!autoMain;
        renderTrack(l);
        if (progFill) progFill.style.width = '0%';
        setMediaSession(l);
        audio.dataset.retry = '0';
        audio.src = urlStream(l, false);
        try { audio.load(); } catch (e) {}
        if (!wantPlay) {
          updateBtn(false);
          simpanState(false);
        }
      }

      function lanjut(otomatis) {
        if (!antrean.length) return;
        if (otomatis && ulangi) {
          try { audio.currentTime = 0; } catch (e) {}
          wantPlay = true;
          audio.play().catch(function () { updateBtn(false); });
          simpanState(true);
          return;
        }
        var nextIdx;
        if (acak && antrean.length > 1) {
          do { nextIdx = Math.floor(Math.random() * antrean.length); } while (nextIdx === idx);
        } else {
          nextIdx = idx + 1;
        }
        if (nextIdx >= antrean.length) {
          if (otomatis) {
            updateBtn(false);
            simpanState(false);
            return;
          }
          nextIdx = 0;
        }
        muatLagu(nextIdx, true, 0);
        simpanState(true);
      }

      function sebelumnya() {
        if (!antrean.length) return;
        if (audio.currentTime > 3) {
          try { audio.currentTime = 0; } catch (e) {}
          simpanState();
          return;
        }
        var prevIdx = idx - 1 < 0 ? antrean.length - 1 : idx - 1;
        muatLagu(prevIdx, true, 0);
        simpanState(true);
      }

      function tutupMini() {
        destroyed = true;
        try { audio.pause(); audio.removeAttribute('src'); audio.load(); } catch (e) {}
        try { sessionStorage.removeItem(STATE_KEY); } catch (e) {}
        if (wrap) wrap.remove();
        if (audio.parentNode) audio.parentNode.removeChild(audio);
        setPlaybackState(false);
      }

      function pasangUI() {
        if (document.getElementById('xzMusicMiniWrap')) return;
        if (!document.getElementById('xzMusicMiniStyle')) {
          var st = document.createElement('style');
          st.id = 'xzMusicMiniStyle';
          st.textContent = [
            '#xzMusicMiniWrap{position:fixed;left:0;right:0;bottom:calc(74px + env(safe-area-inset-bottom,0px));z-index:9996;display:flex;justify-content:center;padding:0 12px;pointer-events:none;box-sizing:border-box}',
            '#xzMusicMini{position:relative;pointer-events:auto;width:100%;max-width:560px;background:rgba(33,33,33,.96);backdrop-filter:blur(16px) saturate(150%);-webkit-backdrop-filter:blur(16px) saturate(150%);border:1px solid rgba(255,255,255,.12);border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.5);overflow:hidden;display:flex;align-items:center;gap:10px;padding:8px 8px 8px 10px;color:#fff;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-sizing:border-box}',
            '#xzMusicMini .xzm-prog{position:absolute;left:0;right:0;top:0;height:2px;background:rgba(255,255,255,.18);pointer-events:none}',
            '#xzMusicMini .xzm-prog-fill{height:100%;width:0%;background:#ff0000}',
            '#xzMusicMini .xzm-link{flex:1;min-width:0;display:flex;align-items:center;gap:10px;text-decoration:none;color:#fff;cursor:pointer}',
            '#xzMusicMini .xzm-cover{width:42px;height:42px;border-radius:6px;object-fit:cover;background:#181818;flex:none;display:block}',
            '#xzMusicMini .xzm-ph{width:42px;height:42px;border-radius:6px;background:#181818;color:#777;display:flex;align-items:center;justify-content:center;flex:none}',
            '#xzMusicMini .xzm-ph svg{width:20px;height:20px}',
            '#xzMusicMini .xzm-meta{flex:1;min-width:0}',
            '#xzMusicMini .xzm-judul{font-size:13px;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.3}',
            '#xzMusicMini .xzm-artis{font-size:11px;font-weight:500;color:#aaa;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.3;margin-top:1px}',
            '#xzMusicMini .xzm-ctrl{display:flex;align-items:center;gap:2px;flex:none}',
            '#xzMusicMini button{border:0;background:transparent;color:#fff;width:36px;height:36px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;flex:none;transition:background .15s}',
            '#xzMusicMini button:hover{background:rgba(255,255,255,.14)}',
            '#xzMusicMini button:active{transform:scale(.92)}',
            '#xzMusicMini button svg{width:20px;height:20px;display:block}',
            '#xzMusicMini .xzm-close{color:#bbb;width:32px;height:32px}',
            '#xzMusicMini .xzm-close svg{width:17px;height:17px}'
          ].join('\n');
          (document.head || document.documentElement).appendChild(st);
        }

        wrap = document.createElement('div');
        wrap.id = 'xzMusicMiniWrap';
        var bar = document.createElement('div');
        bar.id = 'xzMusicMini';
        bar.setAttribute('role', 'region');
        bar.setAttribute('aria-label', 'Mini player');

        var prog = document.createElement('div');
        prog.className = 'xzm-prog';
        progFill = document.createElement('div');
        progFill.className = 'xzm-prog-fill';
        prog.appendChild(progFill);

        var link = document.createElement('a');
        link.className = 'xzm-link';
        link.href = (window.__XZ_BASE || '') + '/app/music-mp3/';
        link.setAttribute('aria-label', 'Buka Music');

        coverImg = document.createElement('img');
        coverImg.className = 'xzm-cover';
        coverImg.alt = '';
        coverImg.hidden = true;
        coverImg.onerror = function () { coverImg.hidden = true; coverPh.hidden = false; };

        coverPh = document.createElement('div');
        coverPh.className = 'xzm-ph';
        coverPh.innerHTML = IKON_NOTE;

        var meta = document.createElement('div');
        meta.className = 'xzm-meta';
        judulEl = document.createElement('div');
        judulEl.className = 'xzm-judul';
        artisEl = document.createElement('div');
        artisEl.className = 'xzm-artis';
        meta.appendChild(judulEl);
        meta.appendChild(artisEl);

        link.appendChild(coverImg);
        link.appendChild(coverPh);
        link.appendChild(meta);

        var ctrl = document.createElement('div');
        ctrl.className = 'xzm-ctrl';

        btnPlay = document.createElement('button');
        btnPlay.type = 'button';
        btnPlay.id = 'xzMusicMiniPlay';
        btnPlay.setAttribute('aria-label', 'Putar / jeda');
        btnPlay.innerHTML = IKON_PLAY;
        btnPlay.onclick = function () {
          if (audio.paused) {
            wantPlay = true;
            audio.play().then(function () {
              updateBtn(true);
              simpanState(true);
            }).catch(function () {
              updateBtn(false);
            });
          } else {
            wantPlay = false;
            audio.pause();
          }
        };

        var btnNext = document.createElement('button');
        btnNext.type = 'button';
        btnNext.id = 'xzMusicMiniNext';
        btnNext.setAttribute('aria-label', 'Lagu berikutnya');
        btnNext.innerHTML = IKON_NEXT;
        btnNext.onclick = function () { lanjut(false); };

        var btnClose = document.createElement('button');
        btnClose.type = 'button';
        btnClose.className = 'xzm-close';
        btnClose.id = 'xzMusicMiniClose';
        btnClose.setAttribute('aria-label', 'Tutup pemutar');
        btnClose.innerHTML = IKON_CLOSE;
        btnClose.onclick = tutupMini;

        ctrl.appendChild(btnPlay);
        ctrl.appendChild(btnNext);
        ctrl.appendChild(btnClose);

        bar.appendChild(prog);
        bar.appendChild(link);
        bar.appendChild(ctrl);
        wrap.appendChild(bar);
        document.body.appendChild(wrap);
        document.body.appendChild(audio);

        audio.onloadedmetadata = function () {
          if (pendingSeek > 0 && isFinite(audio.duration) && audio.duration > 0) {
            var t = Math.min(pendingSeek, Math.max(0, audio.duration - 0.5));
            pendingSeek = 0;
            try { audio.currentTime = t; } catch (e) {}
            if (progFill) progFill.style.width = (t / audio.duration * 100).toFixed(2) + '%';
          }
          updatePosState();
          if (wantPlay) {
            audio.play().then(function () {
              updateBtn(true);
              simpanState(true);
            }).catch(function () {
              updateBtn(false);
            });
          }
        };

        audio.onplay = function () {
          wantPlay = true;
          updateBtn(true);
          updatePosState();
          simpanState(true);
        };

        audio.onpause = function () {
          if (destroyed || closingPage) return;
          updateBtn(false);
          if (!audio.ended) simpanState(false);
        };

        audio.ontimeupdate = function () {
          if (destroyed || !audio.duration) return;
          if (progFill) progFill.style.width = (audio.currentTime / audio.duration * 100).toFixed(2) + '%';
          var kini = Date.now();
          if (kini - lastSave >= 1000) {
            lastSave = kini;
            simpanState();
            updatePosState();
          }
        };

        audio.onended = function () { lanjut(true); };

        audio.onerror = function () {
          if (destroyed) return;
          if (audio.dataset.retry !== '1') {
            audio.dataset.retry = '1';
            var l = antrean[idx];
            if (l && l.id) {
              audio.src = urlStream(l, true);
              if (wantPlay) audio.play().catch(function () { updateBtn(false); });
              return;
            }
          }
          updateBtn(false);
        };

        if ('mediaSession' in navigator) {
          try {
            navigator.mediaSession.setActionHandler('play', function () {
              wantPlay = true;
              audio.play().catch(function () {});
            });
            navigator.mediaSession.setActionHandler('pause', function () {
              wantPlay = false;
              audio.pause();
            });
            navigator.mediaSession.setActionHandler('nexttrack', function () { lanjut(false); });
            navigator.mediaSession.setActionHandler('previoustrack', function () { sebelumnya(); });
            navigator.mediaSession.setActionHandler('seekto', function (d) {
              if (d && typeof d.seekTime === 'number' && isFinite(audio.duration) && audio.duration > 0) {
                var t = Math.max(0, Math.min(audio.duration, d.seekTime));
                try { audio.currentTime = t; } catch (e) {}
                if (progFill) progFill.style.width = (t / audio.duration * 100).toFixed(2) + '%';
                updatePosState();
                simpanState();
              }
            });
          } catch (e) {}
        }

        function simpanKeluar() {
          if (destroyed) return;
          var main = !audio.paused;
          closingPage = true;
          simpanState(main);
        }
        window.addEventListener('pagehide', simpanKeluar);
        window.addEventListener('beforeunload', simpanKeluar);
        window.addEventListener('pageshow', function () { closingPage = false; });
        document.addEventListener('visibilitychange', function () {
          if (document.hidden && !destroyed && !audio.paused) simpanState(true);
        });

        muatLagu(idx, true, pendingSeek);
      }

      if (document.body) pasangUI();
      else document.addEventListener('DOMContentLoaded', pasangUI);
    })();
  } catch (e) {}
})();
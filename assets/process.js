
(function () {
  if (window.__xinzuiProses) return;
  window.__xinzuiProses = true;

  // PWA prompt mati di semua permukaan. Android browser diarahkan ke
  // APK native; Safari/iOS, desktop, PWA terinstall, APK native, dan
  // Panel Admin tetap web normal. Download otomatis hanya sekali per
  // sesi browser agar kembali/reload tidak loop. Gate full screen:
  // proses 0%-100% di layar dulu, download browser baru dipicu
  // sesudah 100%. Tombol manual tetap tampil bila download
  // otomatis diblokir browser.
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
  });
  (function androidApk() {
    var ua = navigator.userAgent || '';
    var diApk = !!(window.XinzuiNative || window.XinzuiNativeApp) ||
      /xinzui\.labs\//i.test(ua);
    if (diApk) document.documentElement.classList.add('di-apk');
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
          // Download browser baru dipicu sesudah proses layar 100%.
          var a = document.createElement('a');
          a.href = 'https://drive.usercontent.google.com/download?id=' +
            '13aPWVPTIfE2p0jOmInulu7JUMaERIl9k&export=download&confirm=t';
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

  // Popup card bersama: judul + isi + tombol, tanpa URL mentah.
  // popupCard({judul, teks, tombol:[{label,nilai,kelas}], input, nilaiAwal})
  // -> Promise nilai tombol / teks input / null bila batal.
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
  // Drawer Menu modul: V1/CCTV pakai data-popup-* (inline onclick
  // lama rusak oleh escape \' -> klik hanya # tanpa popup).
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
  window.konfirmasiCard = function (teks, judul) {
    return window.popupCard({ judul: judul || 'KONFIRMASI', teks: teks,
      tombol: [{ label: 'BATAL', nilai: false, kelas: 'ghost' },
        { label: 'YA', nilai: true }] }).then(function (v) { return !!v; });
  };
  // Anti copy/long-press: teks portal tidak bisa diselect/copy,
  // kecuali kolom input/textarea dan bubble chat/forum.
  (function antiCopy() {
    var style = document.createElement('style');
    style.textContent = [
      'body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}',
      'input,textarea,select,[contenteditable="true"],.bubble,.bubble *,#chatLog,#chatLog *,#forumLog,#forumLog *,#chat,#chat *,.forum-panel,.forum-panel *{-webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important}',
      'img{-webkit-user-drag:none;user-drag:none}',
      // Touch di atas card/menu tetap bisa menggulir halaman:
      // pan-x/pan-y eksplisit, gambar/icon card tidak menangkap
      // drag, slider list mengoper gulir ke halaman di ujungnya.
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
      // Cek lagi TIDAK mengirim ulang request. Hanya memeriksa status
      // proses yang masih berjalan agar tidak dobel data.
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
    // Request cepat (<250ms) tidak perlu overlay: layar tidak flash/
    // freeze tiap klik. Overlay tetap maks 5 detik sejak tampil.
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
    // Animasi berhenti maksimal 5 detik, request tetap ditunggu.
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
    // Jeda singkat agar proses berurutan (login -> me, switch -> challenge)
    // tidak membuat animasi berkedip.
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
    // Kunci yang sama dipakai ulang untuk retry request identik selama
    // 10 menit, jadi server bisa menolak dobel. Isi body (termasuk PIN)
    // tidak disimpan, hanya hash-nya.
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
    // Baca data admin tidak pakai overlay: dashboard/menu tidak freeze.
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


  // Sesi idle 10 menit: aktivitas nyata user memperpanjang sesi portal
  // + CLERK. Polling background tidak memanggil fungsi ini.
  var IDLE_MS = 10 * 60 * 1000;
  var aktivitasTerakhir = Date.now();
  var pingTerakhir = 0;
  var pingBerjalan = false;
  function catatAktivitas() {
    aktivitasTerakhir = Date.now();
    try { localStorage.setItem('portal_last_activity', String(aktivitasTerakhir)); } catch (e) {}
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
    // Buka aplikasi dari Beranda: animasi + cegah klik dobel navigasi.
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
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var method = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
    if (!perluAnimasi(method, url)) return fetchAsli(input, init);
    var body = init && 'body' in init ? init.body : null;
    var kunci = method + ' ' + url + ' ' + bodyKunci(body);
    var berjalan = aktif.get(kunci);
    if (berjalan) {
      // Klik dobel / retry saat request identik masih jalan: pakai hasil
      // request yang sama, tidak ada kiriman kedua ke server.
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
    promise.then(function (r) { beres(!!r.ok); }, function () { beres(false); });
    return promise.then(function (r) { return r.clone(); });
  };


  // Guard GPS bersama portal + semua modul: izin lokasi ditrigger saat
  // sesi berjalan, perubahan izin/GPS mati dipantau terus. Izin
  // ditolak/dicabut = auto logout + tutup modul. Error transien
  // (timeout/posisi belum tersedia sesaat) tidak logout palsu:
  // wajib berulang >=3x selama >=15 detik dan >=20 detik tanpa
  // posisi sukses, lalu dicek ulang sekali sebelum logout.
  var gpsGuardMulai = false, gpsWatchId = null, gpsIzin = null;
  var gpsSuksesTerakhir = 0, gpsErrorAwal = 0, gpsErrorCount = 0;
  var gpsSedangLogout = false, gpsCekUlangTimer = null;
  function sesiPortalJalan() {
    if (location.pathname.indexOf('/akses-labs') >= 0) return false;
    // Portal belum selesai /me: jangan logout GPS sebelum tahu
    // admin/test/member (flash GPS MATI + sesi putus).
    try { if (sessionStorage.getItem('xz_sesi_belum_siap') === '1') return false; } catch (e) {}
    try {
      if (sessionStorage.getItem('xinzui_test_admin') === '1') return false;
      if (localStorage.getItem('portal_test_admin') === '1') return false;
      // Admin portal ALL ACCESS dikecualikan GPS: tidak loop GPS MATI.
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
  function catatGpsSukses() {
    gpsSuksesTerakhir = Date.now();
    gpsErrorAwal = 0; gpsErrorCount = 0;
    if (gpsCekUlangTimer) { clearTimeout(gpsCekUlangTimer); gpsCekUlangTimer = null; }
  }
  function cekGpsSekali() {
    if (!navigator.geolocation || !sesiPortalJalan()) return;
    navigator.geolocation.getCurrentPosition(catatGpsSukses,
      catatGpsError, { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 });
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
    // Trigger izin lokasi saat web/modul berjalan.
    cekGpsSekali();
    try {
      gpsWatchId = navigator.geolocation.watchPosition(catatGpsSukses,
        catatGpsError,
        { enableHighAccuracy: true, maximumAge: 10000, timeout: 15000 });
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

  // Mode admin portal: bottom bar Live Chat/Forum modul diarahkan
  // ke Panel Admin (list thread + forum identitas lengkap).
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
  // Badge unread Forum di bottom bar modul (shortcut sebelah Live Chat).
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

  // SW baru aktif: reload sekali agar HTML/handler lama tidak nempel.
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
  if (document.body) buatUI();
  else document.addEventListener('DOMContentLoaded', buatUI);
})();

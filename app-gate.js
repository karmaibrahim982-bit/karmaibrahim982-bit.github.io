/* =====================================================================
   ناني — بوابة كود الوصول (app-gate.js)
   تُستبدل بها سطور <script src="app-pk-*.js"> وسطر window.NANI_ACCESS
   في صفحة التطبيق الواحدة الجديدة (انظر PATCH-PLAN.md).
   المنطق:
     1) كود محفوظ في localStorage؟ جرّب تفعيله بصمت.
     2) مفيش كود/الكود اتلغى؟ اعرض شاشة إدخال الكود.
     3) النجاح: NANI_ACCESS = packs، حقن محتوى الباقات المرجّعة
        (NANI_PK للديناميكية + NANI_PK_RAW للأقسام الثابتة)،
        ثم تشغيل NANI_INIT بتاع app-core.js.
   المحتوى المرجّع بيتحفظ في localStorage هو كمان، فلو النت قطع
   العميلة تكمل من النسخة المحفوظة (والكود بيتأكد منه أول ما النت يرجع).
   ===================================================================== */
(function () {
  'use strict';

  /* ---------- CONFIG: عبّي دول من مشروع Supabase ----------
     Project Settings → API: الـ URL والـ anon key (عام وآمن للنشر،
     الحماية على RLS ودالة redeem_code).                        */
  var CONFIG = {
    SUPABASE_URL: 'https://igijpbbrbuovubhmqnkp.supabase.co',
    SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlnaWpwYmJyYnVvdnViaG1xbmtwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1NTY3MDEsImV4cCI6MjExMjEzMjcwMX0.LrL9rBFt-yUkLbyzgh6AEDmTubp9Ro8subNHakrtBdM',
    RPC_NAME: 'redeem_code'
  };

  var LS_CODE = 'naniAccessCodeV1';
  var LS_CACHE = 'naniPackCacheV1';

  /* ---------- بصمة جهاز ثابتة (fp2) ----------
     مش بصمة أمنية قوية؛ هدفها عدّ الأجهزة (حد 3) ومنع المشاركة العابرة.
     مهم: البصمة متولّدة من إشارات الجهاز نفسه، مش رقم عشوائي في
     localStorage — عشان مسح الكاش أو إعادة التحميل على نفس الموبايل
     ما يسجّلش «جهاز جديد» ويحرق خانة من خانات الكود.
     أرقام إصدارات المتصفح/النظام بتتشال من الـUA عشان تحديث النظام
     ما يغيّرش البصمة، وأبعاد الشاشة بتتطبع (الأصغر×الأكبر) عشان
     تدوير الموبايل ما يغيّرهاش. */
  function hash53(str, seed) {
    var h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
    for (var i = 0; i < str.length; i++) {
      var ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(36) + (h1 >>> 0).toString(36);
  }
  function canvasSig() {
    try {
      var c = document.createElement('canvas');
      c.width = 220; c.height = 40;
      var x = c.getContext('2d');
      if (!x) return '';
      x.textBaseline = 'top';
      x.font = '16px Arial';
      x.fillStyle = '#6B4226'; x.fillRect(0, 0, 110, 40);
      x.fillStyle = '#FAF3E7'; x.fillText('NANI ناني 🤎', 6, 8);
      x.fillStyle = 'rgba(201,111,74,.7)'; x.beginPath(); x.arc(180, 20, 14, 0, 6.3); x.fill();
      return c.toDataURL();
    } catch (e) { return ''; }
  }
  function deviceFingerprint() {
    var ua = (navigator.userAgent || '').replace(/\d+(\.\d+)*/g, '#');
    var w = Math.min(screen.width || 0, screen.height || 0);
    var h = Math.max(screen.width || 0, screen.height || 0);
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    var sig = [
      ua,
      navigator.platform || '',
      w + 'x' + h,
      screen.colorDepth || '',
      window.devicePixelRatio || 1,
      navigator.language || '',
      tz,
      navigator.hardwareConcurrency || '',
      navigator.maxTouchPoints || 0,
      canvasSig()
    ].join('|');
    return 'fp2-' + hash53(sig, 7) + '-' + hash53(sig, 99);
  }

  /* ---------- استدعاء RPC ---------- */
  function redeem(code) {
    return fetch(CONFIG.SUPABASE_URL + '/rest/v1/rpc/' + CONFIG.RPC_NAME, {
      method: 'POST',
      headers: {
        'apikey': CONFIG.SUPABASE_ANON_KEY,
        'Authorization': 'Bearer ' + CONFIG.SUPABASE_ANON_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ p_code: code, p_device: deviceFingerprint() })
    }).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (body) {
        if (!r.ok) {
          var msg = (body && body.message) || '';
          if (msg.indexOf('rate_limited') > -1) throw new Error('rate_limited');
          if (msg.indexOf('device_limit') > -1) throw new Error('device_limit');
          throw new Error('invalid_code');
        }
        return body; // {packs:[...], content:{pack: jsText}}
      });
    });
  }

  /* ---------- تطبيق النتيجة: حقن المحتوى + ضبط الوصول ---------- */
  function applyResult(res) {
    window.NANI_ACCESS = res.packs;
    /* الحفظ وإغلاق البوابة أول حاجة، قبل تنفيذ أي محتوى: نجاح
       التفعيل لازم يثبت على الجهاز فورًا، وأي خطأ في محتوى باقة
       أو في بدء التطبيق ممنوع يسيب العميلة قدام شاشة الكود أو
       يضيّع الكاش فيرجعها للبوابة مع إعادة التحميل. */
    try {
      localStorage.setItem(LS_CACHE, JSON.stringify(res));
    } catch (e) {}
    hideGate();
    var content = res.content || {};
    Object.keys(content).forEach(function (pack) {
      // تنفيذ ملف محتوى الباقة (بيسجّل نفسه في NANI_PK أو NANI_PK_RAW/DATA)
      try { new Function(content[pack])(); } catch (e) {}
    });
    // حقن الأقسام الثابتة (study/food/clean) في <main> قبل ما core يبني العرض
    var R = window.NANI_PK_RAW || {};
    var main = document.querySelector('main');
    var brain = document.getElementById('view-brain');
    ['study', 'food', 'clean'].forEach(function (k) {
      if (R[k] && main && !document.getElementById('view-' + k)) {
        var tmp = document.createElement('div');
        tmp.innerHTML = R[k];
        main.insertBefore(tmp.firstElementChild, brain);
      }
    });
    if (typeof window.NANI_START === 'function') { try { window.NANI_START(); } catch (e) {} }
    if (typeof window.NANI_INIT === 'function') { try { window.NANI_INIT(); } catch (e) {} }
  }

  /* ---------- شاشة الكود ---------- */
  var gateEl = null;
  function showGate(errorKey) {
    if (!gateEl) {
      gateEl = document.createElement('div');
      gateEl.id = 'nani-gate';
      gateEl.innerHTML =
        '<div class="gate-card">' +
        '<div class="gate-logo">ناني <span>NANI</span></div>' +
        '<h2>أهلًا بيكي 🤎</h2>' +
        '<p>اكتبي كود الوصول اللي وصلك بعد تأكيد الدفع، وهنفتحلك باقاتك على طول.</p>' +
        '<input type="text" id="gate-input" placeholder="NANI-XXXXXX" autocomplete="off" dir="ltr">' +
        '<p class="gate-err" id="gate-err"></p>' +
        '<button type="button" id="gate-btn">افتحي باقاتي</button>' +
        '<p class="gate-note">الكود بيشتغل على ٣ أجهزة بحد أقصى، وبيتحفظ على جهازك فمش هتكتبيه كل مرة.</p>' +
        '</div>';
      document.body.appendChild(gateEl);
      gateEl.querySelector('#gate-btn').addEventListener('click', submitGate);
      gateEl.querySelector('#gate-input').addEventListener('keydown', function (e) {
        if (e.key === 'Enter') submitGate();
      });
    }
    gateEl.style.display = 'flex';
    var err = gateEl.querySelector('#gate-err');
    err.textContent = errorKey ? gateErrorText(errorKey) : '';
  }
  function hideGate() { if (gateEl) gateEl.style.display = 'none'; }
  function gateErrorText(k) {
    return {
      invalid_code: 'الكود ده مش شغال. اتأكدي من الحروف والأرقام، ولو لسه، كلمينا على الصفحة وهنساعدك.',
      device_limit: 'الكود ده اتفتح على ٣ أجهزة قبل كده. كلمينا وهنظبطهولك.',
      rate_limited: 'محاولات كتير ورا بعض. استني ١٠ دقايق وجرّبي تاني.',
      network: 'مفيش اتصال دلوقتي. اتأكدي من النت وجرّبي تاني.'
    }[k] || 'حصلت مشكلة. جرّبي تاني.';
  }
  function submitGate() {
    var input = gateEl.querySelector('#gate-input');
    var code = (input.value || '').trim().toUpperCase();
    if (!code) { showGate('invalid_code'); return; }
    var btn = gateEl.querySelector('#gate-btn');
    btn.disabled = true; btn.textContent = 'بنتأكد…';
    redeem(code).then(function (res) {
      try { localStorage.setItem(LS_CODE, code); } catch (e) {}
      window.NANI_CODE = code;
      btn.disabled = false; btn.textContent = 'افتحي باقاتي';
      applyResult(res);
    }).catch(function (err) {
      btn.disabled = false; btn.textContent = 'افتحي باقاتي';
      showGate(err.message === 'invalid_code' || err.message === 'device_limit' || err.message === 'rate_limited' ? err.message : 'network');
    });
  }

  /* ---------- بدء التشغيل ---------- */
  function boot() {
    var saved = null, cache = null;
    try {
      saved = localStorage.getItem(LS_CODE);
      cache = JSON.parse(localStorage.getItem(LS_CACHE) || 'null');
    } catch (e) {}
    window.NANI_CODE = saved || null;
    if (saved && cache && cache.packs) {
      /* نسخة محفوظة موجودة: افتح فورًا من غير ما تستنى الشبكة،
         وتأكد في الخلفية. كده إعادة الفتح على نفس الجهاز ما
         تحرقش خانة ولا تقفل على عميلة دافعة لو السيرفر رد
         device_limit لأي سبب — الكاش بيكمل والتحقق بيحاول تاني
         الفتحة الجاية. الكود الملغي فعليًا (invalid_code) بس هو
         اللي بيقفل ويمسح. */
      applyResult(cache);
      redeem(saved).then(function (res) {
        try { localStorage.setItem(LS_CACHE, JSON.stringify(res)); } catch (e) {}
      }).catch(function (err) {
        if (err.message === 'invalid_code') {
          try { localStorage.removeItem(LS_CODE); localStorage.removeItem(LS_CACHE); } catch (e) {}
          window.NANI_CODE = null;
          showGate('invalid_code');
        }
        /* device_limit / rate_limited / network: كمّل من الكاش بهدوء */
      });
    } else if (saved) {
      redeem(saved).then(function (res) {
        applyResult(res);
      }).catch(function (err) {
        if (err.message === 'invalid_code' || err.message === 'device_limit') {
          try { localStorage.removeItem(LS_CODE); localStorage.removeItem(LS_CACHE); } catch (e) {}
          window.NANI_CODE = null;
          showGate(err.message);
        } else {
          showGate('network');
        }
      });
    } else {
      showGate(null);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

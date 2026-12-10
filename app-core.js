/* ناني — باقات إضافية داخل التطبيق: الامتحانات، رمضان، الميزانية، الإجازة + قسم «باقاتي» */
(function(){
  'use strict';
  if (typeof S === 'undefined') return;
  S.lists = S.lists || {};
  function E(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function AR(n){ return String(n).replace(/\d/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  var DAYS = ['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];

  /* ---------- مكوّنات ---------- */
  function card(title, sub, inner, tip){
    return '<div class="card"><h3>' + title + '</h3>' + (sub ? '<p class="sub">' + sub + '</p>' : '') + inner +
      (tip ? '<div class="nani-tip"><b>من ناني:</b> ' + tip + '</div>' : '') + '</div>';
  }
  function form(key, fields){
    return fields.map(function(f, i){
      return '<label class="pk-l">' + E(f) + '</label><input type="text" data-txt="' + key + ':' + i + '" />';
    }).join('');
  }
  function chk(id, t, sub){
    var on = !!S.checks[id];
    return '<label class="chk' + (on ? ' done' : '') + '"><input type="checkbox" data-chk="' + id + '"' + (on ? ' checked' : '') + '><span class="t">' + E(t) + (sub ? '<small>' + E(sub) + '</small>' : '') + '</span></label>';
  }
  function checks(key, groups, barId){
    var h = '';
    groups.forEach(function(g, gi){
      if (g[0]) h += '<h4 class="pk-h">' + E(g[0]) + '</h4>';
      h += '<div class="chk-list"' + (barId ? ' id="' + barId + '-' + gi + '"' : '') + '>' + g[1].map(function(t, i){ return chk(key + ':' + gi + ':' + i, t); }).join('') + '</div>';
    });
    return h;
  }
  function steps(items){
    return '<ol class="pk-steps">' + items.map(function(s){ return '<li><b>' + E(s[0]) + '</b><span>' + E(s[1]) + '</span></li>'; }).join('') + '</ol>';
  }
  function two(a, b){
    function col(c, cls){ return '<div class="pk-col ' + cls + '"><h4>' + E(c[0]) + '</h4><ul>' + c[1].map(function(x){ return '<li>' + E(x) + '</li>'; }).join('') + '</ul></div>'; }
    return '<div class="pk-two">' + col(a, 'ok') + col(b, 'no') + '</div>';
  }
  function paras(items){
    return items.map(function(p){ return '<div class="pk-p"><b>' + E(p[0]) + '</b><span>' + (Array.isArray(p[1]) ? '<ul>' + p[1].map(function(x){ return '<li>' + E(x) + '</li>'; }).join('') + '</ul>' : E(p[1])) + '</span></div>'; }).join('');
  }
  /* أفكار قابلة للاختيار ♡ */
  function ideas(key, groups){
    var h = '';
    groups.forEach(function(g, gi){
      h += '<details class="room"><summary>' + E(g[0]) + '<span class="badge mustard">' + AR(g[1].length) + '</span></summary><div class="body"><div class="chk-list">' +
        g[1].map(function(t, i){ return chk(key + ':' + gi + ':' + i, t); }).join('') + '</div></div></details>';
    });
    return '<p class="sub" style="margin-bottom:8px">علّمي ✓ على اللي اخترتيه لأسبوعك.</p>' + h;
  }
  function circles(key, n, label){
    var h = '<div class="pk-circ">';
    for (var i = 1; i <= n; i++){
      var id = key + ':' + i, on = !!S.checks[id];
      h += '<label class="pk-c' + (on ? ' on' : '') + '"><input type="checkbox" data-chk="' + id + '"' + (on ? ' checked' : '') + '><span>' + AR(i) + '</span></label>';
    }
    return h + '</div><p class="progress-label" data-circ="' + key + '" data-n="' + n + '" data-label="' + E(label || 'يوم') + '"></p>';
  }
  function weekgrid(key, rows){
    var h = '<div class="tblwrap small"><table><thead><tr><th style="width:90px"></th>' + DAYS.map(function(d){ return '<th>' + d + '</th>'; }).join('') + '</tr></thead><tbody>';
    rows.forEach(function(r, ri){
      h += '<tr><td><b>' + E(r) + '</b></td>' + DAYS.map(function(d, di){ return '<td style="min-width:84px"><input type="text" data-txt="' + key + ':' + ri + ':' + di + '" /></td>'; }).join('') + '</tr>';
    });
    return h + '</tbody></table></div>';
  }
  /* جدول صفوف ديناميكي: cols = [{n:'اسم', t:'text|num|date|chk', w}] */
  function list(key, cols, opts){
    opts = opts || {};
    return '<div class="pk-list" data-list="' + key + '" data-cols=\'' + JSON.stringify(cols).replace(/'/g, '&#39;') + '\'' + (opts.sum != null ? ' data-sum="' + opts.sum + '"' : '') + (opts.date != null ? ' data-date="' + opts.date + '"' : '') + '></div>';
  }


  window.NANI_H = {card:card,form:form,chk:chk,checks:checks,steps:steps,two:two,paras:paras,ideas:ideas,circles:circles,weekgrid:weekgrid,list:list};
  var V = window.NANI_PK = window.NANI_PK || {};
  /* ---------- قسم «باقاتي» ---------- */
  var HUB = [
    ['study','📚','المذاكرة مش خناقة','بلانر أسبوعي وخطة امتحانات'],
    ['exams','📝','الامتحانات مش كابوس','عدّاد، مراجعة، غلطاتي'],
    ['ramadan','🌙','رمضان مرتب','فطار، سحور، عبادة، عيد'],
    ['budget','💰','فلوس البيت مش بتكفي؟','ميزانية بتتحسب لوحدها'],
    ['vacation','🏖️','الإجازة مش فوضى','روتين، أنشطة، شاشات'],
    ['food','🍲','٣٠ فكرة غدا وعشا','جدول الشهر والمشتريات'],
    ['clean','🧹','البيت مش مشروع تخرّج','تنضيف أسبوعي بالغرف']
  ];

  function ensureViews(){
    var main = document.querySelector('main'), brain = document.getElementById('view-brain');
    if (!main || document.getElementById('view-packs')) return;
    var hub = document.createElement('section');
    hub.className = 'view'; hub.id = 'view-packs';
    hub.innerHTML = '<h2 class="sec-title">باقاتي</h2><p class="sec-sub">كل باقاتك في مكان واحد. اختاري اللي محتاجاها دلوقتي.</p><div class="pk-hub">' +
      HUB.filter(function(h){ return !window.NANI_ACCESS || window.NANI_ACCESS === 'all' || window.NANI_ACCESS.indexOf(h[0]) > -1; }).map(function(h){ return '<button type="button" class="pk-tile" data-go="' + h[0] + '"><span class="e">' + h[1] + '</span><b>' + h[2] + '</b><small>' + h[3] + '</small></button>'; }).join('') + '</div>';
    main.insertBefore(hub, brain);
    ['exams','ramadan','budget','vacation'].forEach(function(k){
      var v = V[k]; if (!v) return; var s = document.createElement('section');
      s.className = 'view'; s.id = 'view-' + k;
      s.innerHTML = '<button type="button" class="pk-back" data-go="packs">→ باقاتي</button><h2 class="sec-title">' + v.icon + ' ' + v.name + '</h2><p class="sec-sub">' + v.sub + ' كل اللي بتكتبيه بيتحفظ على جهازك.</p><div class="pk-body">' + v.html() + '</div>';
      main.insertBefore(s, brain);
    });
    /* رجوع من المذاكرة/الأكل/التنضيف */
    ['study','food','clean'].forEach(function(k){
      var sec = document.getElementById('view-' + k);
      if (sec && !sec.querySelector('.pk-back')){
        var b = document.createElement('button'); b.type = 'button'; b.className = 'pk-back'; b.setAttribute('data-go', 'packs'); b.textContent = '→ باقاتي';
        sec.insertBefore(b, sec.firstChild);
      }
    });
    /* الشريط السفلي */
    var nav = document.querySelector('nav.bottom .in');
    if (nav){
      nav.innerHTML =
        '<button type="button" data-nav="home" class="on"><span class="ic">🏠</span>الرئيسية</button>' +
        '<button type="button" data-nav="routine"><span class="ic">🌅</span>روتيني</button>' +
        '<button type="button" data-nav="packs"><span class="ic">🧺</span>باقاتي</button>' +
        '<button type="button" data-nav="brain"><span class="ic">🧠</span>دماغي</button>';
      nav.style.gridTemplateColumns = 'repeat(4,minmax(0,1fr))';
      nav.querySelectorAll('[data-nav]').forEach(function(btn){
        btn.addEventListener('click', function(){ go(btn.getAttribute('data-nav')); });
      });
    }
  }
  function go(view){
    var navKey = ['home','routine','brain','packs'].indexOf(view) > -1 ? view : 'packs';
    document.querySelectorAll('nav.bottom [data-nav]').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-nav') === navKey); });
    document.querySelectorAll('.view').forEach(function(v){ v.classList.toggle('active', v.id === 'view-' + view); });
    window.scrollTo({top:0});
  }
  document.addEventListener('click', function(e){
    var t = e.target.closest('[data-go]');
    if (t){ go(t.getAttribute('data-go')); }
  });

  /* ---------- القوائم الديناميكية ---------- */
  function listRender(el){
    var key = el.getAttribute('data-list'), cols = JSON.parse(el.getAttribute('data-cols')), rows = S.lists[key] = S.lists[key] || [];
    var sumCol = el.getAttribute('data-sum'), dateCol = el.getAttribute('data-date');
    var h = rows.map(function(r, ri){
      return '<div class="pk-row"><div class="pk-cells">' + cols.map(function(c, ci){
        var v = r[ci] == null ? '' : r[ci], lab = '<label>' + E(c.n) + '</label>';
        if (c.t === 'chk') return '<div class="pk-cell chkc"><label class="pk-ck"><input type="checkbox" data-lr="' + ri + '" data-lc="' + ci + '"' + (v ? ' checked' : '') + '><span>' + E(c.n) + '</span></label></div>';
        var inp = c.t === 'date' ? 'type="date"' : (c.t === 'num' ? 'type="text" inputmode="decimal"' : 'type="text"');
        var extra = '';
        if (dateCol != null && ci == dateCol && v){
          var d = Math.round((new Date(v + 'T00:00:00') - new Date(new Date().toDateString())) / 864e5);
          extra = '<span class="pk-days' + (d < 0 ? ' past' : d <= 7 ? ' soon' : '') + '">' + (d < 0 ? 'عدّى' : d === 0 ? 'النهاردة!' : 'فاضل ' + AR(d) + ' يوم') + '</span>';
        }
        return '<div class="pk-cell">' + lab + '<input ' + inp + ' value="' + E(v) + '" data-lr="' + ri + '" data-lc="' + ci + '" />' + extra + '</div>';
      }).join('') + '</div><button type="button" class="pk-del" data-ldel="' + ri + '" aria-label="مسح الصف">×</button></div>';
    }).join('');
    var tot = '';
    if (sumCol != null && rows.length){
      var s = rows.reduce(function(a, r){ return a + (parseFloat(String(r[sumCol] || '').replace(/[٠-٩]/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(',', '.')) || 0); }, 0);
      tot = '<div class="pk-tot">الإجمالي: <b>' + AR(Math.round(s * 100) / 100) + '</b></div>';
    }
    el.innerHTML = h + tot + '<button type="button" class="pk-add" data-ladd="1">＋ إضافة سطر</button>';
  }
  function listNum(key, col){
    return (S.lists[key] || []).reduce(function(a, r){ return a + (parseFloat(String(r[col] || '').replace(/[٠-٩]/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(',', '.')) || 0); }, 0);
  }
  function budgetCalc(){
    var inEl = document.getElementById('bd-in'); if (!inEl) return;
    var inc = listNum('bd:inc', 1), fx = listNum('bd:fix', 1), vr = listNum('bd:var', 1);
    var sv = parseFloat(String(S.texts['bd:saving'] || '').replace(/[٠-٩]/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(',', '.')) || 0;
    var res = inc - fx - vr - sv, fmt = function(n){ return AR(Math.round(n * 100) / 100); };
    inEl.textContent = fmt(inc); document.getElementById('bd-fx').textContent = fmt(fx); document.getElementById('bd-vr').textContent = fmt(vr); document.getElementById('bd-sv').textContent = fmt(sv);
    var r = document.getElementById('bd-res'), n = document.getElementById('bd-note');
    r.className = 'pk-res ' + (res < 0 ? 'neg' : 'pos');
    r.innerHTML = (res < 0 ? 'العجز: ' : 'المتبقي: ') + '<b>' + fmt(Math.abs(res)) + '</b> جنيه';
    n.textContent = (inc === 0 && fx === 0 && vr === 0) ? 'املّي الدخل والمصاريف وهتتحسب هنا لوحدها.' : res < 0 ? 'الناتج بالسالب مش فشل. معناه إن في بند محتاج إعادة نظر. شوفي «لو الشهر ضاق» تحت.' : 'ممتاز، الشهر ماشي بتوازن. والمتبقي ممكن يروح للادخار أو الطوارئ.';
  }
  function circCount(){
    document.querySelectorAll('[data-circ]').forEach(function(p){
      var k = p.getAttribute('data-circ'), n = +p.getAttribute('data-n'), c = 0;
      for (var i = 1; i <= n; i++) if (S.checks[k + ':' + i]) c++;
      p.textContent = AR(c) + ' ' + p.getAttribute('data-label') + ' من ' + AR(n);
    });
    document.querySelectorAll('.pk-c').forEach(function(l){ var i = l.querySelector('input'); l.classList.toggle('on', i.checked); });
    var bar = document.getElementById('rmprep-0');
  }
  function listsAll(){ document.querySelectorAll('[data-list]').forEach(listRender); budgetCalc(); }

  document.addEventListener('click', function(e){
    var box = e.target.closest('[data-list]');
    if (!box) return;
    var key = box.getAttribute('data-list'), cols = JSON.parse(box.getAttribute('data-cols'));
    if (e.target.closest('[data-ladd]')){ S.lists[key].push(cols.map(function(){ return ''; })); save(); listRender(box); var ins = box.querySelectorAll('.pk-row'); var last = ins[ins.length - 1]; var f = last && last.querySelector('input:not([type=checkbox])'); if (f) f.focus(); }
    var d = e.target.closest('[data-ldel]');
    if (d){ S.lists[key].splice(+d.getAttribute('data-ldel'), 1); save(); listRender(box); budgetCalc(); }
  });
  document.addEventListener('input', function(e){
    var t = e.target, box = t.closest && t.closest('[data-list]');
    if (box && t.hasAttribute('data-lr')){
      var key = box.getAttribute('data-list'); S.lists[key][+t.getAttribute('data-lr')][+t.getAttribute('data-lc')] = t.value; save();
      if (t.type === 'date' || box.getAttribute('data-sum') != null){
        /* لا نعيد الرسم أثناء الكتابة؛ نحدّث الإجمالي فقط */
        var totEl = box.querySelector('.pk-tot b'), sc = box.getAttribute('data-sum');
        if (sc != null && totEl) totEl.textContent = AR(Math.round(listNum(key, +sc) * 100) / 100);
        if (t.type === 'date'){ listRender(box); }
      }
      budgetCalc();
    }
    if (t.matches && t.matches('[data-bd]')) budgetCalc();
  });
  document.addEventListener('change', function(e){
    var t = e.target, box = t.closest && t.closest('[data-list]');
    if (box && t.hasAttribute('data-lr') && t.type === 'checkbox'){
      S.lists[box.getAttribute('data-list')][+t.getAttribute('data-lr')][+t.getAttribute('data-lc')] = t.checked ? 1 : ''; save();
    }
    if (t.matches && t.matches('.pk-c input')) circCount();
  });
  /* متابع رمضان: ٤ تبويبات × ٣٠ يوم */
  document.addEventListener('click', function(e){
    var b = e.target.closest('[data-rmt]'); if (!b) return;
    document.querySelectorAll('[data-rmt]').forEach(function(x){ x.classList.toggle('on', x === b); });
    rmTrack(+b.getAttribute('data-rmt'));
  });
  function rmTrack(i){
    var el = document.getElementById('rm-track-body'); if (!el) return;
    el.innerHTML = circles('rm:t' + i, 30, ['يوم صيام','يوم صلاة','يوم ورد','يوم صدقة'][i]);
    circCount();
  }

  function applyAccess(){
    var A = window.NANI_ACCESS; if (!A || A === 'all') return;
    var legacy = {study:['view-study','view-routine','view-home'], food:['view-food'], clean:['view-clean']};
    Object.keys(legacy).forEach(function(k){ if (A.indexOf(k) < 0) legacy[k].forEach(function(id){ var n = document.getElementById(id); if (n) n.remove(); }); });
    [['food','today-lunch'],['clean','today-clean']].forEach(function(x){ if (A.indexOf(x[0]) < 0){ var e = document.getElementById(x[1]); var c = e && e.closest('.card'); if (c) c.remove(); } });
    if (A.length > 1){
      /* أكتر من باقة: قسم «باقاتي» يفضل ظاهر (كروته متفلترة بالكود أصلًا في ensureViews)
         وأزرار الرجوع تفضل، والشريط الرئيسية/روتيني/باقاتي/دماغي زي ما ensureViews بناه.
         من غير باقة المذاكرة مفيش رئيسية/روتيني، فالشريط يبقى باقاتي/دماغي والبداية من باقاتي. */
      if (A.indexOf('study') < 0){
        var navM = document.querySelector('nav.bottom .in');
        if (navM){
          navM.innerHTML =
            '<button type="button" data-nav="packs" class="on"><span class="ic">🧺</span>باقاتي</button>' +
            '<button type="button" data-nav="brain"><span class="ic">🧠</span>دماغي</button>';
          navM.style.gridTemplateColumns = 'repeat(2,minmax(0,1fr))';
          navM.querySelectorAll('[data-nav]').forEach(function(btn){
            btn.addEventListener('click', function(){ go(btn.getAttribute('data-nav')); });
          });
        }
        document.querySelectorAll('.view').forEach(function(v){ v.classList.toggle('active', v.id === 'view-packs'); });
      }
      return;
    }
    var hubEl = document.getElementById('view-packs'); if (hubEl) hubEl.remove();
    document.querySelectorAll('.pk-back').forEach(function(b){ b.remove(); });
    var items = [];
    if (A.indexOf('study') > -1) items.push(['home','🏠','الرئيسية'], ['routine','🌅','روتيني'], ['study','📚','المذاكرة']);
    else A.forEach(function(k){ var h = HUB.filter(function(x){ return x[0] === k; })[0]; if (h) items.push([k, h[1], 'باقتي']); });
    items.push(['brain','🧠','دماغي']);
    var nav = document.querySelector('nav.bottom .in');
    nav.innerHTML = items.map(function(it, i){ return '<button type="button" data-nav="' + it[0] + '"' + (i ? '' : ' class="on"') + '><span class="ic">' + it[1] + '</span>' + it[2] + '</button>'; }).join('');
    nav.style.gridTemplateColumns = 'repeat(' + items.length + ',minmax(0,1fr))';
    nav.querySelectorAll('[data-nav]').forEach(function(btn){ btn.addEventListener('click', function(){
      nav.querySelectorAll('[data-nav]').forEach(function(b){ b.classList.toggle('on', b === btn); });
      document.querySelectorAll('.view').forEach(function(v){ v.classList.toggle('active', v.id === 'view-' + btn.getAttribute('data-nav')); });
      window.scrollTo({top:0});
    }); });
    document.querySelectorAll('.view').forEach(function(v){ v.classList.toggle('active', v.id === 'view-' + items[0][0]); });
  }
  function init(){
    ensureViews(); listsAll();
    rmTrack(0);
    if (typeof initTexts === 'function') initTexts(document);
    circCount(); budgetCalc(); applyAccess();
  }
  window.NANI_INIT = init;
})();

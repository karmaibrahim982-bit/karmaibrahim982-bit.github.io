/* ناني — أقسام إضافية داخل التطبيق: الامتحانات، رمضان، الميزانية، الإجازة.
   الهيكل (قرار كارما 12 ديسمبر 2026): باقة واحدة متقسمة على حياة العميلة —
   الرئيسية / البيت / الولاد / ليكي. المحتوى والبيانات زي ما هي، التنقل بس اتغير. */
(function(){
  'use strict';
  if (typeof S === 'undefined') return;
  S.lists = S.lists || {};
  function E(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function AR(n){ return String(n); }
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
  /* ---------- الأقسام: البيت / الولاد / ليكي ---------- */
  var HUB = [
    ['study','📚','الأسبوع الدراسي','بلانر أسبوعي لكل ولد باسمه'],
    ['exams','📝','عدّاد الامتحانات','مراجعة، غلطاتي، خطة الـ14 يوم'],
    ['ramadan','🌙','رمضان مرتب','فطار، سحور، عبادة، عيد'],
    ['budget','💰','فلوس البيت مش بتكفي؟','ميزانية بتتحسب لوحدها'],
    ['vacation','🏖️','الإجازة مش فوضى','روتين، أنشطة، شاشات'],
    ['food','🍲','30 فكرة غدا وعشا','جدول الشهر والمشتريات'],
    ['clean','🧹','البيت مش مشروع تخرّج','تنضيف أسبوعي بالغرف']
  ];
  var SECTIONS = [
    ['house','🏡','البيت','أكل وتنضيف ومخزون وفلوس البيت — كل اللي يخص البيت في مكان واحد.',['food','clean','budget','ramadan']],
    ['kids','🎒','الولاد','مذاكرة وامتحانات وإجازة — كل اللي يخص ولادك في مكان واحد.',['study','exams','vacation']],
    ['foryou','🌸','ليكي','روتينك ودماغك وعاداتك — الجزء اللي يخصك انتي.',[]]
  ];
  var PACK_SECTION = {food:'house',clean:'house',budget:'house',ramadan:'house',study:'kids',exams:'kids',vacation:'kids',routine:'foryou',brain:'foryou'};
  var SECTION_NAME = {house:'البيت',kids:'الولاد',foryou:'ليكي',home:'الرئيسية'};
  function owned(k){
    var A = window.NANI_ACCESS;
    return !A || A === 'all' || A.indexOf(k) > -1;
  }
  function ramadanSeason(){
    return true; /* قرار: رمضان مفتوح لكل مشتركة من أول يوم */
    try{
      var parts = new Intl.DateTimeFormat('en-u-ca-islamic', {month:'numeric', day:'numeric'}).formatToParts(new Date());
      var m = 0, d = 0;
      parts.forEach(function(p){ if (p.type === 'month') m = +p.value; if (p.type === 'day') d = +p.value; });
      return m === 9 || (m === 8 && d >= 16);
    }catch(e){
      var now = new Date(), ranges = [
        [new Date(2026,1,4), new Date(2026,2,19)],
        [new Date(2027,0,24), new Date(2027,2,8)],
        [new Date(2028,0,13), new Date(2028,1,25)]
      ];
      return ranges.some(function(r){ return now >= r[0] && now <= r[1]; });
    }
  }
  function tile(k, icon, name, sub){
    return '<button type="button" class="pk-tile" data-go="' + k + '"><span class="e">' + icon + '</span><b>' + name + '</b><small>' + sub + '</small></button>';
  }
  function sectionTiles(sec){
    if (sec[0] === 'foryou'){
      var t = '';
      if (document.getElementById('view-routine')) t += tile('routine','🌅','روتيني','صبحك وليلتك مرتبين');
      t += tile('brain','🧠','دماغي','فرّغي اللي شاغلك وبياناتك');
      if (document.getElementById('view-home')) t += tile('habits','🌸','عاداتي','حاجات صغيرة ليكي انتي');
      return t;
    }
    var t2 = HUB.filter(function(h){
      return sec[4].indexOf(h[0]) > -1 && owned(h[0]) && (h[0] !== 'ramadan' || ramadanSeason());
    }).map(function(h){ return tile(h[0], h[1], h[2], h[3]); }).join('');
    if (sec[0] === 'house'){
      t2 += tile('stock','🏠','مخزون البيت','إيه موجود وإيه قرب يخلص');
      if (owned('ramadan') && !ramadanSeason())
        t2 += '<button type="button" class="pk-tile off" data-go="ramadan-locked" aria-label="رمضان مرتب — بيفتح في رمضان"><span class="e">🌙</span><b>رمضان مرتب</b><small>بيفتح في رمضان — موجود في باقتك 🤎</small></button>';
    }
    return t2;
  }
  function sectionHasContent(sec){
    if (sec[0] === 'foryou') return true;
    if (sec[0] === 'house') return true; /* المخزون أداة عامة دايمًا موجودة */
    return sec[4].some(function(k){ return owned(k); });
  }
  function buildNav(){
    var nav = document.querySelector('nav.bottom .in');
    if (!nav) return;
    var items = [];
    if (document.getElementById('view-home')) items.push(['home','🏠','الرئيسية']);
    SECTIONS.forEach(function(sec){
      if (document.getElementById('view-' + sec[0]) && sectionHasContent(sec)) items.push([sec[0], sec[1], sec[2]]);
    });
    var active = document.querySelector('.view.active');
    var activeId = active ? active.id.replace('view-','') : (items[0] && items[0][0]);
    var navKey = PACK_SECTION[activeId] || activeId;
    nav.innerHTML = items.map(function(it){
      return '<button type="button" data-nav="' + it[0] + '"' + (it[0] === navKey ? ' class="on"' : '') + '><span class="ic">' + it[1] + '</span>' + it[2] + '</button>';
    }).join('');
    nav.style.gridTemplateColumns = 'repeat(' + items.length + ',minmax(0,1fr))';
    nav.querySelectorAll('[data-nav]').forEach(function(btn){
      btn.addEventListener('click', function(){ go(btn.getAttribute('data-nav')); });
    });
  }
  /* كارت مخزون البيت بيتنقل لقسم البيت أول ما يتبني (بيتبني في دماغي أصلًا) */
  function relocateStock(){
    var tries = 0;
    var t = setInterval(function(){
      tries++;
      var card = document.getElementById('stock-card'), house = document.getElementById('view-house');
      if (card && house && card.parentNode !== house){ house.appendChild(card); clearInterval(t); }
      if (tries > 240) clearInterval(t); /* مهلة أمان طويلة بس — البناء ممكن يتأخر مع إدخال الكود */
    }, 500);
  }
  function ensureViews(){
    var main = document.querySelector('main'), brain = document.getElementById('view-brain');
    if (!main || document.getElementById('view-house')) return;
    SECTIONS.forEach(function(sec){
      var s = document.createElement('section');
      s.className = 'view'; s.id = 'view-' + sec[0];
      s.innerHTML = '<h2 class="sec-title">' + sec[1] + ' ' + sec[2] + '</h2><p class="sec-sub">' + sec[3] + '</p><div class="pk-hub">' + sectionTiles(sec) + '</div>';
      main.insertBefore(s, brain);
    });
    ['exams','ramadan','budget','vacation'].forEach(function(k){
      var v = V[k]; if (!v) return; var s = document.createElement('section');
      s.className = 'view'; s.id = 'view-' + k;
      s.innerHTML = '<button type="button" class="pk-back" data-go="' + PACK_SECTION[k] + '">→ ' + SECTION_NAME[PACK_SECTION[k]] + '</button><h2 class="sec-title">' + v.icon + ' ' + ({exams:'عدّاد الامتحانات',ramadan:'رمضان مرتب',budget:'فلوس البيت',vacation:'الإجازة مش فوضى'}[k] || v.name) + '</h2><p class="sec-sub">' + v.sub + ' كل اللي بتكتبيه بيتحفظ على جهازك.</p><div class="pk-body">' + v.html() + '</div>';
      main.insertBefore(s, brain);
    });
    /* رجوع من المذاكرة/الأكل/التنضيف لقسمهم */
    ['study','food','clean'].forEach(function(k){
      var sec = document.getElementById('view-' + k);
      if (sec && !sec.querySelector('.pk-back')){
        var b = document.createElement('button'); b.type = 'button'; b.className = 'pk-back';
        b.setAttribute('data-go', PACK_SECTION[k]); b.textContent = '→ ' + SECTION_NAME[PACK_SECTION[k]];
        sec.insertBefore(b, sec.firstChild);
      }
    });
    /* رجوع من روتيني/دماغي لقسم ليكي */
    ['routine','brain'].forEach(function(k){
      var sec = document.getElementById('view-' + k);
      if (sec && !sec.querySelector('.pk-back')){
        var b = document.createElement('button'); b.type = 'button'; b.className = 'pk-back';
        b.setAttribute('data-go', 'foryou'); b.textContent = '→ ليكي';
        sec.insertBefore(b, sec.firstChild);
      }
    });
    buildNav();
    relocateStock();
    /* نص قديم في محتوى الإجازة المحفوظ على السيرفر بيقول «في باقاتي» — يتصلح عرضيًا */
    document.querySelectorAll('main .nani-tip, main .sub').forEach(function(el){
      if (el.textContent.indexOf('في باقاتي') > -1) el.textContent = el.textContent.replace('في باقاتي', 'في قسم الولاد');
    });
  }
  function go(view){
    if (view === 'ramadan-locked'){
      var house = document.getElementById('view-house');
      var note = document.getElementById('ramadan-note');
      if (!note && house){
        note = document.createElement('div');
        note.className = 'card'; note.id = 'ramadan-note';
        note.innerHTML = '<h3>🌙 رمضان مرتب</h3><p class="sub">بيفتح في رمضان — موجود في باقتك 🤎 هتلاقيه هنا قبل الشهر بأسبوعين بمنيو الفطار والسحور وروتين العبادة، من غير ما تدفعي حاجة زيادة.</p>';
        house.appendChild(note);
      }
      if (note){ note.scrollIntoView({behavior:'smooth', block:'center'}); note.classList.add('flash');
        setTimeout(function(){ note.classList.remove('flash'); }, 1600); }
      return;
    }
    if (view === 'stock'){
      go('house');
      setTimeout(function(){
        var c = document.getElementById('stock-card'), house = document.getElementById('view-house');
        if (c && house && c.parentNode !== house) house.appendChild(c);
        if (c){ c.scrollIntoView({behavior:'smooth', block:'start'}); c.classList.add('flash');
          setTimeout(function(){ c.classList.remove('flash'); }, 1600); }
      }, 60);
      return;
    }
    if (view === 'habits'){
      go('foryou');
      var tries = 0;
      var iv = setInterval(function(){
        tries++;
        var c = document.getElementById('mom-card'), fy = document.getElementById('view-foryou');
        if (c && fy){
          if (c.parentNode !== fy) fy.appendChild(c);
          clearInterval(iv);
          setTimeout(function(){
            c.scrollIntoView({behavior:'smooth', block:'center'});
            c.classList.add('flash');
            setTimeout(function(){ c.classList.remove('flash'); }, 1800);
          }, 80);
        }
        if (tries > 40) clearInterval(iv);
      }, 100);
      return;
    }
    var navKey = PACK_SECTION[view] || view;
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
        var inp = c.t === 'date' ? 'type="text" inputmode="numeric" placeholder="يوم/شهر/سنة" data-datecell="1"' : (c.t === 'num' ? 'type="text" inputmode="decimal"' : 'type="text"');
        var extra = '';
        if (dateCol != null && ci == dateCol && v){
          var d = Math.round((new Date(v + 'T00:00:00') - new Date(new Date().toDateString())) / 864e5);
          extra = '<span class="pk-days' + (d < 0 ? ' past' : d <= 7 ? ' soon' : '') + '">' + (d < 0 ? 'عدّى' : d === 0 ? 'النهاردة!' : (d === 1 ? 'فاضل يوم واحد' : d === 2 ? 'فاضل يومين' : 'فاضل ' + AR(d) + ' أيام')) + '</span>';
        }
        var arDate = '';
        if (c.t === 'date' && v){
          try { arDate = '<span class="pk-days">' + new Date(v + 'T00:00:00').toLocaleDateString('ar-EG-u-nu-latn', {day:'numeric', month:'long', year:'numeric'}) + '</span>'; } catch(e){}
        }
        var disp = c.t==='date' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v.split('-').reverse().map(function(x){return AR(+x);}).join('/') : v;
        return '<div class="pk-cell">' + lab + '<input ' + inp + ' value="' + E(disp) + '" data-lr="' + ri + '" data-lc="' + ci + '" />' + arDate + extra + '</div>';
      }).join('') + '</div><button type="button" class="pk-del" data-ldel="' + ri + '" aria-label="مسح الصف">×</button></div>';
    }).join('');
    var tot = '';
    if (sumCol != null && rows.length){
      var s = rows.reduce(function(a, r){ return a + (parseFloat(String(r[sumCol] || '').replace(/[٠-٩]/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(',', '.')) || 0); }, 0);
      tot = '<div class="pk-tot">الإجمالي: <b>' + AR(Math.round(s * 100) / 100) + '</b></div>';
    }
    el.innerHTML = h + tot + '<button type="button" class="pk-add" data-ladd="1">＋ ضيفي بند</button>';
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
      var key = box.getAttribute('data-list'); var val=t.value;
      if(t.hasAttribute('data-datecell')){ var dm=String(val).replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d);}).match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/); val=dm?dm[3]+'-'+String(dm[2]).padStart(2,'0')+'-'+String(dm[1]).padStart(2,'0'):''; }
      S.lists[key][+t.getAttribute('data-lr')][+t.getAttribute('data-lc')] = val; save();
      if (t.hasAttribute('data-datecell') || box.getAttribute('data-sum') != null){
        /* لا نعيد الرسم أثناء الكتابة؛ نحدّث الإجمالي فقط */
        var totEl = box.querySelector('.pk-tot b'), sc = box.getAttribute('data-sum');
        if (sc != null && totEl) totEl.textContent = AR(Math.round(listNum(key, +sc) * 100) / 100);
        if (t.hasAttribute('data-datecell') && val){ listRender(box); }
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
  /* متابع رمضان: 4 تبويبات × 30 يوم */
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
      /* أكتر من قسم: الشريط الرئيسية/البيت/الولاد/ليكي، وكل قسم بلاطاته متفلترة بالكود.
         من غير المذاكرة مفيش رئيسية/روتيني، فالبداية من أول قسم متاح. */
      buildNav();
      if (A.indexOf('study') < 0){
        var first = document.querySelector('nav.bottom [data-nav]');
        if (first) go(first.getAttribute('data-nav'));
      }
      return;
    }
    /* عميلة قسم واحد قديمة: تجربتها زي ما هي — قسمها ودماغي، من غير أقسام فاضية */
    SECTIONS.forEach(function(sec){ var el = document.getElementById('view-' + sec[0]); if (el) el.remove(); });
    document.querySelectorAll('.pk-back').forEach(function(b){ b.remove(); });
    var items = [];
    if (A.indexOf('study') > -1) items.push(['home','🏠','الرئيسية'], ['routine','🌅','روتيني'], ['study','📚','الأسبوع الدراسي']);
    else A.forEach(function(k){ var h = HUB.filter(function(x){ return x[0] === k; })[0]; if (h) items.push([k, h[1], h[2].split(' ')[0] === '30' ? 'الأكل' : h[2]]); });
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
  /* خطة الـ14 يوم مكانها عدّاد الامتحانات اللي بيوعد بيها، مش الأسبوع الدراسي */
  function moveExamPlan(){
    var study = document.getElementById('view-study'), exams = document.getElementById('view-exams');
    if (!study || !exams) return;
    var body = exams.querySelector('.pk-body'); if (!body) return;
    study.querySelectorAll('.card').forEach(function(card){
      var h3 = card.querySelector('h3');
      if (h3 && h3.textContent.indexOf('خطة الامتحانات') > -1 && card.parentNode !== body)
        body.insertBefore(card, body.firstChild);
    });
  }
  function trimBudgetRows(){
    Object.keys(S.lists || {}).forEach(function(k){
      if (k.indexOf('bd:') !== 0) return;
      var rows = S.lists[k], blank = 0, kept = [];
      rows.forEach(function(r){
        var empty = r.every(function(c){ return c === '' || c == null; });
        if (empty){ blank++; if (blank > 3) return; }
        kept.push(r);
      });
      S.lists[k] = kept;
    });
    save();
  }
  function init(){
    trimBudgetRows();
    ensureViews(); moveExamPlan(); listsAll();
    rmTrack(0);
    if (typeof initTexts === 'function') initTexts(document);
    circCount(); budgetCalc(); applyAccess();
  }
  window.NANI_INIT = init;
})();

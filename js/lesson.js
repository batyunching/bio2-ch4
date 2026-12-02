/* =========================================================
   島區課程頁（unit4-1.html～unit4-5.html 共用）
   頁面：<body data-page="unit" data-unit="4-1" data-root="./">
   區塊：① 小短劇 ② 重點卡 ③ 互動圖解 ④ 小練習 ⑤ 遊戲
   ========================================================= */
(function(){
  'use strict';
  var unit = document.body.getAttribute('data-unit'), U = C4.UNITS[unit], L = LESSONS[unit], $ = C4.$;
  document.body.style.setProperty('--uc', U.color); document.body.style.setProperty('--uc-d', U.dark);
  var game = GAME.info(U.game);
  var main = $('main');

  /* ---------- 頁首 ---------- */
  var others = Object.keys(C4.UNITS).filter(function(k){ return k !== unit; });
  main.innerHTML =
    '<section class="card mt"><div class="unit-hero"><span class="stop">' + CLAY.svg(U.who, 120, { mood:'happy' }) + '</span><div>' +
      '<span class="code">' + unit + '｜課本 ' + U.pages + '</span><h1 style="margin:.2em 0">' + U.place + '</h1><h2 class="dim" style="font-size:1.1rem;margin:0 0 .4em">' + U.name + '</h2><p>' + L.intro + '</p>' +
      '<ul class="steps" id="steps"></ul></div></div></section>' +
    sec(1, '小短劇', '<div class="theater"><div class="frames" id="frames"></div><div class="btns mt" style="justify-content:center"><button class="btn yellow" id="dramaDone" type="button">👏 看完了</button></div></div>', 'drama') +
    sec(2, '重點卡', '<p class="tip">點一下卡片翻面，全部翻過就完成這一步。</p><div class="flips" id="flips"></div>', 'cards') +
    sec(3, '互動圖解', '<div id="lab"></div>', 'lab') +
    sec(4, '小練習', '<p class="tip">隨機抽 ' + L.pick + ' 題，全部作答完成這一步。答錯的題目會收進錯題罐。</p><div id="pq"></div><div class="btns mt"><button class="btn ghost" id="pqAgain" type="button">🔄 換一組題目</button></div>', 'practice') +
    sec(5, '遊戲：' + game.name, '<div class="card tint"><div class="gc-top" style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><span class="bob">' + CLAY.token(game.glyph, 84, game.color) + '</span><div style="flex:1;min-width:220px"><h3 style="margin:0">' + game.name + '</h3><p style="margin:.3em 0">' + game.how + '</p><span class="dim">個人最高分：' + BOARD.best(game.id) + '</span></div><a class="btn" href="games/' + game.href + '">▶ 開始玩</a></div></div>' +
      (unit === '4-1' ? '<div class="card mt"><b>加碼小關：</b>演替定格動畫——把森林大火後的畫格排好順序。 <a class="btn sm green" href="games/succession.html">▶ 去排排看</a></div>' : ''), 'game') +
    '<section class="mt2 center"><div class="btns" style="justify-content:center">' + others.map(function(k){ var o = C4.UNITS[k]; return '<a class="btn ghost sm" href="' + o.page + '">' + k + ' ' + o.place + '</a>'; }).join('') + '<a class="btn sm" href="index.html">🏝 回地圖</a></div></section>';

  function sec(n, title, body, id){ return '<section class="card mt2 sec" id="s-' + id + '"><div class="sec-title"><span class="n">' + n + '</span><h2 style="margin:0">' + title + '</h2></div><div class="mt">' + body + '</div></section>'; }
  function paintSteps(){
    $('steps').innerHTML = C4.STEPS.map(function(s){ var d = C4.progress.has(unit, s.id); return '<li><a href="#s-' + s.id + '" class="' + (d ? 'done' : '') + '">' + (d ? '✔ ' : '○ ') + s.name + '</a></li>'; }).join('');
  }
  function done(step, msg){ if(C4.progress.mark(unit, step)){ C4.toast('完成「' + C4.STEPS.filter(function(s){ return s.id === step; })[0].name + '」' + (msg || '')); } paintSteps(); }
  paintSteps();

  /* ---------- ① 小短劇：定格畫格逐格出現 ---------- */
  var fr = $('frames');
  L.drama.forEach(function(d, i){
    var f = document.createElement('div'); f.className = 'frame pop-in'; f.style.animationDelay = (i * .35) + 's';
    f.innerHTML = '<span class="fno">第 ' + (i + 1) + ' 格</span><span class="stop">' + CLAY.svg(d.who, 70, { mood:d.mood, glow:d.glow }) + '</span><b>' + C4.WHO[d.who] + '</b><p>' + d.t + '</p>';
    fr.appendChild(f);
  });
  $('dramaDone').addEventListener('click', function(){ C4.squish(this); done('drama'); });

  /* ---------- ② 重點卡 ---------- */
  var flipped = {};
  $('flips').innerHTML = L.cards.map(function(c, i){
    return '<button type="button" class="flip" data-i="' + i + '" aria-label="重點卡：' + c.t + '，點一下翻面"><div class="in"><div class="f"><span class="big">' + c.t + '</span><small>課本 ' + c.s + '｜點我翻面</small></div><div class="b">' + c.b + '</div></div></button>';
  }).join('');
  $('flips').querySelectorAll('.flip').forEach(function(b){
    b.addEventListener('click', function(){
      b.classList.toggle('on'); C4.sound.play('pop'); flipped[b.getAttribute('data-i')] = 1;
      if(Object.keys(flipped).length === L.cards.length) done('cards');
    });
  });

  /* ---------- ④ 小練習 ---------- */
  function practice(){
    var box = $('pq'); box.innerHTML = '';
    var ids = C4.shuffle(L.practice).slice(0, L.pick), answered = 0, right = 0;
    ids.forEach(function(id, k){
      QK.render(box, QK.byId(id), { num:k + 1, src:'practice-' + unit, onAnswer:function(ok){
        answered++; if(ok) right++;
        if(answered === ids.length){ done('practice', '：答對 ' + right + ' / ' + ids.length); C4.talk(box.appendChild(document.createElement('div')), [{ who:right >= 4 ? 'tao' : 'gu', mood:right >= 4 ? 'wow' : 'think', t:'這組答對 <b>' + right + ' / ' + ids.length + '</b> 題。' + (right >= 4 ? '太棒了，去玩遊戲吧！' : '可以回去翻翻重點卡，再換一組題目試試。') }]); }
      } });
    });
  }
  practice();
  $('pqAgain').addEventListener('click', practice);

  /* ---------- ③ 互動圖解（每個島區不同） ---------- */
  var LAB = {
    '4-1': function(el){
      var LV = [
        { k:'個體', g:['🦢'], d:'一隻黑面琵鷺：能獨立表現生命現象的單位。' },
        { k:'族群', g:['🦢','🦢','🦢','🦢','🦢','🦢'], d:'同一時期、同一棲地的所有黑面琵鷺（同一種）。' },
        { k:'群集', g:['🦢','🦢','🦀','🦀','🐟','🌿','🌿','🐦'], d:'河口的黑面琵鷺、招潮蟹、彈塗魚、紅樹林植物……各種族群合起來。' },
        { k:'生態系', g:['🦢','🦀','🐟','🌿','☀️','💧','🪨','🌬️'], d:'群集＋陽光、水、空氣、土壤等環境因子。' },
        { k:'生物圈', g:['🌍'], d:'地球上所有生態系連結起來，範圍約海平面上下各一萬公尺。' }
      ];
      el.innerHTML = '<h3>🔍 陶陶的放大鏡：生態系的組成層次</h3><div class="mode" id="lvBtns">' + LV.map(function(l, i){ return '<button type="button" data-i="' + i + '">' + (i + 1) + '. ' + l.k + '</button>'; }).join('') + '</div>' +
        '<div class="stage mt" style="min-height:160px"><div id="lvShow" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center"></div><p class="center mt" id="lvTxt"></p></div>' +
        '<h3 class="mt2">🧮 族群大小計量器（負荷量 ＝ 30 隻）</h3><p class="tip">按按看：哪些因素讓族群變大？哪些讓族群變小？</p>' +
        '<div class="btns"><button class="btn green sm" data-d="3" type="button">出生 ＋3</button><button class="btn blue sm" data-d="2" type="button">遷入 ＋2</button><button class="btn rose sm" data-d="-3" type="button">死亡 －3</button><button class="btn yellow sm" data-d="-2" type="button">遷出 －2</button></div>' +
        '<div class="stage mt" style="min-height:120px"><div style="position:relative;height:56px;background:#EFE0C6;border-radius:999px;overflow:hidden"><div id="popBar" style="height:100%;width:40%;background:var(--u1);border-radius:999px;transition:width .3s steps(5)"></div><div style="position:absolute;top:0;bottom:0;left:75%;border-left:4px dashed var(--ink)"></div><span style="position:absolute;left:75%;top:2px;margin-left:6px;font-size:.8rem">負荷量</span></div><p class="mt" id="popTxt"></p></div>';
      function show(i){
        el.querySelectorAll('#lvBtns button').forEach(function(b, k){ b.classList.toggle('on', k === i); });
        $('lvShow').innerHTML = LV[i].g.map(function(g, k){ return '<span class="pop-in" style="animation-delay:' + k * .06 + 's">' + CLAY.token(g, i === 4 ? 110 : 58, ['#F3E8D2','#CFE8C4','#F6D9D0','#D3EAF0'][k % 4]) + '</span>'; }).join('');
        $('lvTxt').innerHTML = '<b>' + LV[i].k + '</b>：' + LV[i].d;
      }
      el.querySelectorAll('#lvBtns button').forEach(function(b){ b.addEventListener('click', function(){ show(+b.getAttribute('data-i')); C4.sound.play('pop'); }); });
      show(0);
      var n = 16;
      function paint(msg){ $('popBar').style.width = Math.min(100, n / 40 * 100) + '%'; $('popTxt').innerHTML = '目前族群大小：<b>' + n + '</b> 隻。' + (msg || ''); }
      el.querySelectorAll('[data-d]').forEach(function(b){ b.addEventListener('click', function(){
        var d = +b.getAttribute('data-d'), msg = '';
        n = Math.max(0, n + d);
        if(n > 30){ msg = '<br>⚠️ 超過負荷量了！食物和空間不夠，接下來死亡或遷出會變多，族群會被拉回負荷量附近。'; setTimeout(function(){ n = 30; paint('（資源不足，族群回到負荷量 30 隻附近，維持<b>動態的穩定</b>）'); }, 1600); }
        else msg = d > 0 ? '　族群變大了。' : '　族群變小了。';
        paint(msg);
      }); });
      paint();
    },
    '4-2': function(el){
      var R = [
        { k:'掠食', a:'旗魚', b:'沙丁魚', sa:'happy', sb:'sad', s:'＋／－' },
        { k:'競爭', a:'小花蔓澤蘭', b:'大樹', sa:'sad', sb:'sad', s:'－／－' },
        { k:'片利共生', a:'鳥巢蕨', b:'大樹', sa:'happy', sb:'think', s:'＋／0' },
        { k:'互利共生', a:'寄居蟹', b:'海葵', sa:'happy', sb:'happy', s:'＋／＋' },
        { k:'寄生', a:'吸蟲', b:'蝸牛', sa:'happy', sb:'sad', s:'＋／－' }
      ];
      el.innerHTML = '<h3>😀😐😢 表情猜關係</h3><p class="tip">點一種關係，看看雙方的表情：開心＝得到好處（＋），無表情＝不受影響（0），難過＝受害（－）。</p>' +
        '<div class="mode" id="rBtns">' + R.map(function(r, i){ return '<button type="button" data-i="' + i + '">' + r.k + '</button>'; }).join('') + '</div><div class="stage mt center" id="rShow"></div>' +
        '<p class="tip mt">小提醒：掠食和寄生的符號都是＋／－。差別在於寄生者<b>住在寄主的體內或體表</b>，長期從寄主獲得養分。</p>';
      function show(i){
        var r = R[i];
        el.querySelectorAll('#rBtns button').forEach(function(b, k){ b.classList.toggle('on', k === i); });
        $('rShow').innerHTML = '<div style="display:flex;justify-content:center;gap:30px;flex-wrap:wrap;align-items:flex-end">' +
          '<div><span class="stop">' + CLAY.svg('jiao', 100, { mood:r.sa }) + '</span><br><b>' + r.a + '</b></div><div style="font:700 2rem var(--title);align-self:center">' + r.s + '</div>' +
          '<div><span class="stop">' + CLAY.svg('ya', 100, { mood:r.sb }) + '</span><br><b>' + r.b + '</b></div></div><p class="mt"><b>' + r.k + '</b>　' + r.a + ' 和 ' + r.b + '</p>';
        C4.sound.play('pop');
      }
      el.querySelectorAll('#rBtns button').forEach(function(b){ b.addEventListener('click', function(){ show(+b.getAttribute('data-i')); }); });
      show(3);
    },
    '4-3': function(el){
      var C = [
        { n:'白茅', g:'🌾', r:'生產者', c:'#B7E38F' },
        { n:'臺灣稻蝗', g:'🦗', r:'初級消費者', c:'#F5C95C' },
        { n:'斯文豪氏攀蜥', g:'🦎', r:'次級消費者', c:'#E8875A' },
        { n:'鳳頭蒼鷹', g:'🦅', r:'三級消費者', c:'#E98C8C' }
      ];
      el.innerHTML = '<h3>🔗 點一點：食物鏈中的角色</h3><p class="tip">點每一個生物，看看牠是哪一級。箭頭代表<b>養分傳遞的方向</b>。</p>' +
        '<div class="stage" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px" id="chain"></div>' +
        '<div class="card soft mt" style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><span class="stop">' + CLAY.svg('gu', 80, {}) + '</span><div style="flex:1;min-width:220px"><b>別忘了分解者！</b>細菌、蕈類會分解每一級生物的遺體和排遺，把物質送回環境。分解者不寫在食物鏈裡，但每一條食物鏈都少不了牠們。</div></div>';
      $('chain').innerHTML = C.map(function(c, i){ return (i ? '<span style="font:700 2rem var(--title);color:var(--u3d)">→</span>' : '') + '<button type="button" class="chip" data-i="' + i + '" style="flex-direction:column;padding:8px 12px;border-radius:20px;cursor:pointer">' + CLAY.token(c.g, 56, c.c) + '<span>' + c.n + '</span><span class="dim role" style="font-size:.8rem">？</span></button>'; }).join('');
      $('chain').querySelectorAll('.chip').forEach(function(b){ b.addEventListener('click', function(){ var c = C[+b.getAttribute('data-i')]; b.querySelector('.role').textContent = c.r; b.querySelector('.role').style.color = 'var(--u3d)'; C4.squish(b); }); });
    },
    '4-4': function(el){
      el.innerHTML = '<h3>☀️ 能量計算機</h3><p class="tip">拉動滑桿，設定生產者固定的能量，看看每一級剩多少（每往上一級約剩 10%）。</p>' +
        '<label>生產者能量：<b id="eVal">10000</b> 單位<br><input type="range" id="eIn" min="1000" max="100000" step="1000" value="10000" style="width:100%"></label><div class="stage mt" id="pyr"></div>' +
        '<h3 class="mt2">🔄 碳循環圖</h3><div class="stage center">' + carbonSvg() + '</div>';
      var names = ['生產者','初級消費者','次級消費者','三級消費者','四級消費者'], cols = ['#7DBE6A','#F5C95C','#E8875A','#E98C8C','#9A6BC2'];
      function paint(){
        var v = +$('eIn').value; $('eVal').textContent = v.toLocaleString();
        var rows = names.map(function(n, i){ return { n:n, e:v / Math.pow(10, i), w:[100, 80, 60, 40, 22][i], c:cols[i] }; }).reverse();
        $('pyr').innerHTML = rows.map(function(r){ return '<div style="margin:4px auto;width:' + r.w + '%;background:' + r.c + ';border-radius:14px;padding:6px 8px;text-align:center;color:#3a2518;font-weight:700;box-shadow:inset 0 -4px 0 rgba(0,0,0,.12)">' + r.n + '：' + (r.e >= 1 ? Math.round(r.e).toLocaleString() : r.e.toFixed(2)) + '</div>'; }).join('') +
          '<p class="tip center">寬度只是示意，未依實際比例繪製。能量用不完的部分到哪裡去了？大多經呼吸作用變成<b>熱能散失</b>。</p>';
      }
      $('eIn').addEventListener('input', paint); paint();
    },
    '4-5': function(el){
      el.innerHTML = '<h3>🌧 雨量調整器：陸域生態系</h3><p class="tip">拉動雨量，再選氣溫，看看會是哪一種生態系。</p>' +
        '<label>年雨量：<b id="rVal">500</b> 毫米<br><input type="range" id="rIn" min="50" max="2500" step="50" value="500" style="width:100%"></label>' +
        '<div class="mode mt" id="tBtns"><button type="button" data-t="cold">❄️ 終年寒冷</button><button type="button" data-t="warm" class="on">🌤 溫暖或有季節變化</button></div><div class="stage mt center" id="biome"></div>' +
        '<h3 class="mt2">🌊 潛水艇：海洋分區</h3><p class="tip">拉動深度，看看潛水艇在哪一區（大洋區）。</p>' +
        '<label>深度：<b id="dVal">0</b> 公尺<br><input type="range" id="dIn" min="0" max="4000" step="50" value="0" style="width:100%"></label><div class="stage mt center" id="zone"></div>';
      var temp = 'warm';
      function biome(){
        var r = +$('rIn').value, b; $('rVal').textContent = r;
        if(temp === 'cold') b = ['凍原','🐻‍❄️','地衣、蘚苔','雪兔、北極熊、旅鼠，動物多有厚皮毛和脂肪層。','#D3EAF0'];
        else if(r < 250) b = ['沙漠','🌵','仙人掌等耐旱植物','跳鼠、蠍子、駱駝；晝夜溫差大。','#F6E2B3'];
        else if(r <= 750) b = ['草原','🦓','草本植物','斑馬、長頸鹿快速奔跑，草原犬鼠穴居，獵豹行動敏捷。','#E7EFC0'];
        else b = ['森林','🌳','高大的樹木','昆蟲、鳥類、哺乳類，物種十分豐富。','#CFE8C4'];
        $('biome').innerHTML = '<span class="pop-in" style="display:inline-block">' + CLAY.token(b[1], 110, b[4]) + '</span><h3>' + b[0] + '</h3><p>生產者：<b>' + b[2] + '</b><br>' + b[3] + '</p>';
      }
      function zone(){
        var d = +$('dIn').value, z; $('dVal').textContent = d;
        z = d <= 200 ? ['透光層','🐋','陽光較充足，生產者是浮游藻類，有鬼蝠魟、鯊魚等大型消費者。','#9ED3DF'] : ['深海層','🦑','光線難以到達，沒有行光合作用的生產者；動物吃生物屍體碎片，許多有發光器。','#3F8AA0'];
        $('zone').innerHTML = '<span class="pop-in" style="display:inline-block">' + CLAY.token(z[1], 100, z[3]) + '</span><h3>大洋區・' + z[0] + '</h3><p>' + z[2] + '</p><p class="tip">靠近陸地、深度 200 公尺內的是「淺海區」（包含大陸棚）；漲退潮之間是「潮間帶」。</p>';
      }
      $('rIn').addEventListener('input', biome); $('dIn').addEventListener('input', zone);
      el.querySelectorAll('#tBtns button').forEach(function(b){ b.addEventListener('click', function(){ temp = b.getAttribute('data-t'); el.querySelectorAll('#tBtns button').forEach(function(x){ x.classList.toggle('on', x === b); }); biome(); }); });
      biome(); zone();
    }
  };
  function carbonSvg(){
    var F = 'font-family="Zen Maru Gothic, Noto Sans TC, sans-serif" font-weight="700"';
    function box(x, y, w, t, c){ return '<rect x="' + (x - w / 2) + '" y="' + (y - 22) + '" width="' + w + '" height="44" rx="20" fill="' + c + '" stroke="#4A3426" stroke-width="2"/><text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" font-size="16" fill="#4A3426" ' + F + '>' + t + '</text>'; }
    function lab(x, y, t){ return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="13" fill="#8A4A2A" ' + F + '>' + t + '</text>'; }
    return '<svg viewBox="0 0 560 300" style="max-width:560px;width:100%" role="img" aria-label="碳循環：大氣二氧化碳經光合作用進入生產者，經食物網到消費者；呼吸作用與分解作用放回二氧化碳；遺體形成化石燃料，燃燒產生二氧化碳">' +
      '<defs><marker id="ca" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#4A3426"/></marker></defs>' +
      '<g stroke="#4A3426" stroke-width="2.4" fill="none" marker-end="url(#ca)">' +
      '<path d="M200 52 Q120 70 110 116"/><path d="M150 140 H330"/><path d="M380 116 Q370 70 320 52"/><path d="M130 162 Q140 200 210 226"/><path d="M380 162 Q370 200 310 226"/><path d="M260 202 Q270 120 262 66"/><path d="M480 238 Q540 120 346 34"/><path d="M326 244 Q360 258 392 258"/></g>' +
      box(260, 40, 170, '大氣中的二氧化碳', '#D3EAF0') + box(100, 140, 110, '生產者', '#B7E38F') + box(390, 140, 110, '消費者', '#F5C95C') + box(260, 236, 130, '生物遺體', '#E9C9A0') + box(450, 260, 110, '化石燃料', '#C9A46A') +
      lab(120, 84, '光合作用') + lab(200, 128, '食物網傳遞') + lab(400, 84, '呼吸作用') + lab(212, 192, '分解作用') + lab(512, 140, '燃燒') + '</svg>';
  }
  LAB[unit]($('lab'));
})();

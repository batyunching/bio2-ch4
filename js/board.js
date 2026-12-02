/* =========================================================
   黏土遊樂場：班級排行榜＋遊戲共用小工具（BOARD、GAME）
   雲端：leaderboards/b2ch4-<遊戲>/<班級>/<班級-座號> = { s:分數, at:時間 }
   沒登入（例如在自己電腦雙擊開啟）時只記錄個人最高分。
   ========================================================= */
(function(){
  'use strict';
  function acct(){ return window.BIO_ACCOUNT && BIO_ACCOUNT.user ? BIO_ACCOUNT : null; }
  function db(){ return window.firebase && firebase.database ? firebase.database() : null; }
  function ready(){ return window.BIO_ACCOUNT && BIO_ACCOUNT.ready ? BIO_ACCOUNT.ready.catch(function(){}) : Promise.resolve(); }

  var BOARD = {
    best: function(game){ return C4.store.get('best-' + game, 0); },
    submit: function(game, score){
      score = Math.max(0, Math.min(9999, Math.round(score)));
      var prev = BOARD.best(game), isNew = score > prev;
      if(isNew) C4.store.set('best-' + game, score);
      var plays = C4.store.get('plays', {}); plays[game] = (plays[game] || 0) + 1; C4.store.set('plays', plays);
      return ready().then(function(){
        var A = acct(), D = db(); if(!A || !A.sid || !D || !isNew) return isNew;
        var cls = A.sid.split('-')[0];
        return D.ref('leaderboards/b2ch4-' + game + '/' + cls + '/' + A.sid).set({ s:score, at:firebase.database.ServerValue.TIMESTAMP }).then(function(){ return isNew; }, function(){ return isNew; });
      });
    },
    top: function(game, el){
      el.innerHTML = '<li class="dim">讀取中…</li>';
      return ready().then(function(){
        var A = acct(), D = db(), cls = A && A.sid ? A.sid.split('-')[0] : '';
        if(!A || !D || !cls){ el.innerHTML = '<li class="dim">登入學生帳號後，就能看到全班排行榜。你的最高分：<b>' + BOARD.best(game) + '</b></li>'; return; }
        return D.ref('leaderboards/b2ch4-' + game + '/' + cls).orderByChild('s').limitToLast(10).get().then(function(s){
          var v = s.val() || {}, ids = Object.keys(v).sort(function(a, b){ return v[b].s - v[a].s; });
          el.innerHTML = ids.length ? ids.map(function(id, i){ var me = A.sid === id; return '<li' + (me ? ' class="me"' : '') + '><span>' + (i === 0 ? '👑 ' : (i + 1) + '. ') + parseInt(id.split('-')[1], 10) + ' 號' + (me ? '（我）' : '') + '</span><b>' + v[id].s + '</b></li>'; }).join('') : '<li class="dim">還沒有人上榜，快來當第一名！</li>';
        }, function(){ el.innerHTML = '<li class="dim">排行榜暫時讀不到（請老師確認資料庫規則）。</li>'; });
      });
    }
  };

  /* 遊戲清單（遊樂場入口頁、課程頁、徽章都用這份） */
  var GAMES = [
    { id:'capture',    unit:'4-1', href:'capture.html',    name:'陶陶的捉放大作戰', sub:'4-1 族群大小的估算', badge:'g-capture',    who:'tao',  glyph:'🐟', color:'#E8875A', how:'用捉放法數池塘裡的黏土小魚、用樣區法數草地上的小花，再選出最適合的調查方法。' },
    { id:'relation',   unit:'4-2', href:'relation.html',   name:'關係黏黏樂',       sub:'4-2 生物間的交互作用', badge:'g-relation',   who:'jiao', glyph:'🦀', color:'#E98C8C', how:'把一對對生物黏進正確的關係罐：掠食、競爭、片利共生、互利共生、寄生，再救救農場。' },
    { id:'foodweb',    unit:'4-3', href:'foodweb.html',    name:'食物網捏捏工坊',   sub:'4-3 食物鏈與食物網', badge:'g-foodweb',    who:'jiao', glyph:'🦅', color:'#7DBE6A', how:'用黏土條把「被吃的」接到「吃的」，捏出食物鏈，數一數食物網，再讓一種生物消失看看。' },
    { id:'energy',     unit:'4-4', href:'energy.html',     name:'能量疊疊樂',       sub:'4-4 能量流動與碳循環', badge:'g-energy',     who:'ya',   glyph:'☀️', color:'#F5C95C', how:'把黏土塊疊成能量金字塔、算出每一層的能量，再把碳循環的箭頭拼回去。' },
    { id:'travel',     unit:'4-5', href:'travel.html',     name:'生態系旅行社',     sub:'4-5 生態系的類型', badge:'g-travel',     who:'tao',  glyph:'🧳', color:'#6BB5C9', how:'讀客人的旅行日記線索，猜出他去了哪一個生態系；線索翻得越少，分數越高。' },
    { id:'succession', unit:'4-1', href:'succession.html', name:'演替定格動畫',     sub:'加碼小關｜4-1 群集的演替', badge:'g-succession', who:'ya',   glyph:'🌲', color:'#A07850', how:'把森林大火後的黏土畫格排對順序，排好就會播放成一段定格動畫。' }
  ];
  function gameInfo(id){ return GAMES.filter(function(g){ return g.id === id; })[0]; }

  /* 遊戲結束：送分數、發徽章、顯示排行榜 */
  function finish(opt){
    var g = gameInfo(opt.game), score = Math.round(opt.score), el = opt.el;
    var badge = C4.badges.info(g.badge), pass = !opt.practice && (opt.pass != null ? opt.pass : score >= 100);
    var earned = pass && C4.badges.add(g.badge, badge.name);
    if(opt.practice) opt.msg = (opt.msg || '') + '<br><span class="dim">練習模式不上排行榜、不發徽章。準備好了就切換到「挑戰模式」吧！</span>';
    if(score > 0 || pass) C4.progress.mark(g.unit, 'game');
    el.hidden = false;
    el.innerHTML = '<div class="card mt"><div class="end-card"><div class="end-score center"><span class="dim">本回合分數</span><b>' + score + '</b><span class="dim" id="endBest"></span></div>' +
      '<div><div id="endTalk"></div>' + (opt.extra || '') +
      '<div class="btns mt"><button class="btn" id="endAgain" type="button">▶ 再玩一次</button><a class="btn ghost" href="index.html">◀ 回遊樂場</a><a class="btn ghost" href="../' + C4.UNITS[g.unit].page + '">📘 回 ' + g.unit + ' 島區</a></div></div>' +
      (pass || C4.badges.has(g.badge) ? '<div class="end-badge"><span class="pop-in" style="display:inline-block">' + CLAY.svg('medal', 96, { color:badge.color, text:badge.text }) + '</span>' + badge.name + '</div>' : '') + '</div></div>';
    C4.talk(el.querySelector('#endTalk'), [{ who:opt.who || g.who, mood:pass ? 'wow' : 'happy', t:(opt.msg || '') + (earned ? '<br><b>啵！得到「' + badge.name + '」黏土徽章！</b>' : (!pass && !C4.badges.has(g.badge) ? '<br>' + (opt.passHint || '拿到 100 分以上') + '就能得到「' + badge.name + '」。' : '')) }]);
    el.querySelector('#endAgain').addEventListener('click', function(){ el.hidden = true; if(opt.again) opt.again(); window.scrollTo({ top:0, behavior:'smooth' }); });
    C4.sound.play(pass ? 'win' : 'ok');
    if(opt.practice){ el.querySelector('#endBest').textContent = '練習模式'; el.scrollIntoView({ behavior:'smooth', block:'start' }); return; }
    BOARD.submit(g.id, score).then(function(isNew){
      var b = el.querySelector('#endBest'); if(b) b.innerHTML = isNew ? '🎉 新的個人紀錄！' : '個人最高分：' + BOARD.best(g.id);
      if(opt.board) BOARD.top(g.id, opt.board);
    });
    el.scrollIntoView({ behavior:'smooth', block:'start' });
  }

  /* 遊戲頁頂端：標題、說明、排行榜 */
  function hero(el, id, extra){
    var g = gameInfo(id);
    el.innerHTML = '<section class="card mt"><div class="game-hero"><span class="gh-ic stop">' + CLAY.svg(g.who, 96, { mood:'wow' }) + '</span>' +
      '<div><span class="gh-code">黏土遊樂場｜' + g.sub + '</span><h1>' + g.name + '</h1><p>' + (extra || g.how) + '</p></div>' +
      '<div class="gh-board"><h3>🏅 班級排行榜</h3><ol class="board" id="lb"></ol></div></div></section>';
    BOARD.top(id, el.querySelector('#lb'));
    return el.querySelector('#lb');
  }

  /* 練習／挑戰模式切換：練習模式有提示、不計分；挑戰模式計分上排行榜 */
  function mode(el, onChange){
    var m = C4.store.get('mode', 'challenge');
    el.innerHTML = '<div class="mode" role="group" aria-label="遊戲模式"><button type="button" data-m="practice">🧸 練習模式（有提示、不計分）</button><button type="button" data-m="challenge">🏆 挑戰模式（計分、上排行榜）</button></div>';
    function paint(){ el.querySelectorAll('button').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-m') === m); b.setAttribute('aria-pressed', b.getAttribute('data-m') === m); }); }
    el.querySelectorAll('button').forEach(function(b){ b.addEventListener('click', function(){ m = b.getAttribute('data-m'); C4.store.set('mode', m); paint(); if(onChange) onChange(m); }); });
    paint();
    return { get:function(){ return m; }, practice:function(){ return m === 'practice'; } };
  }

  window.BOARD = BOARD;
  window.GAME = { list:GAMES, info:gameInfo, finish:finish, hero:hero, mode:mode };
})();

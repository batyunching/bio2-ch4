/* =========================================================
   下冊第4章 生物與環境的交互作用｜黏土生態島 — 共用程式（C4）
   每個頁面：<body data-page="home" data-root="./">（games/ 內的頁面 data-root="../"）
   帳號與雲端同步由總入口的 account.js 負責（data-chapter="b2ch4" data-prefix="b2ch4."）
   ========================================================= */
(function(){
  'use strict';
  var PORTAL_URL = 'https://batyunching.github.io/bio/';

  /* ★ 首頁的學生使用教學影片：影片做好後，把 YouTube 影片 ID 填在這裡。空白時首頁會顯示「影片準備中」。 */
  var VIDEO_ID = '';

  /* ---------- 五個島區：南一版 下冊 第4章 生物與環境的交互作用 ---------- */
  var UNITS = {
    '4-1': { n:1, name:'生物圈的組成',       place:'數數草原',   page:'unit4-1.html', who:'tao',  pages:'P.116～124', color:'var(--u1)', dark:'var(--u1d)', hex:'#E8875A', game:'capture',  medal:'草原徽章' },
    '4-2': { n:2, name:'生物間的交互作用',   place:'黏黏珊瑚灣', page:'unit4-2.html', who:'jiao', pages:'P.125～128', color:'var(--u2)', dark:'var(--u2d)', hex:'#E98C8C', game:'relation', medal:'珊瑚徽章' },
    '4-3': { n:3, name:'食物鏈與食物網',     place:'捏捏森林',   page:'unit4-3.html', who:'jiao', pages:'P.129～131', color:'var(--u3)', dark:'var(--u3d)', hex:'#7DBE6A', game:'foodweb',  medal:'森林徽章' },
    '4-4': { n:4, name:'能量的流動與物質循環', place:'陽光金字塔', page:'unit4-4.html', who:'ya',   pages:'P.132～133', color:'var(--u4)', dark:'var(--u4d)', hex:'#F5C95C', game:'energy',   medal:'陽光徽章' },
    '4-5': { n:5, name:'生態系的類型',       place:'環島旅行碼頭', page:'unit4-5.html', who:'gu',  pages:'P.134～143', color:'var(--u5)', dark:'var(--u5d)', hex:'#6BB5C9', game:'travel',   medal:'旅行徽章' }
  };
  var STEPS = [
    { id:'drama',    name:'小短劇' },
    { id:'cards',    name:'重點卡' },
    { id:'practice', name:'小練習' },
    { id:'game',     name:'遊戲' }
  ];
  var WHO = { tao:'陶陶', ya:'芽芽', jiao:'嚼嚼', gu:'菇婆' };

  /* ---------- localStorage（b2ch4. 開頭的資料會由 account.js 同步到雲端） ---------- */
  var PREFIX = 'b2ch4.';
  var store = {
    get: function(key, fallback){
      try{ var v = localStorage.getItem(PREFIX + key); return v === null ? fallback : JSON.parse(v); }
      catch(e){ return fallback; }
    },
    set: function(key, val){ try{ localStorage.setItem(PREFIX + key, JSON.stringify(val)); return true; }catch(e){ return false; } },
    remove: function(key){ try{ localStorage.removeItem(PREFIX + key); }catch(e){} }
  };

  /* ---------- 學習進度：每個島區 4 個步驟 ---------- */
  var progress = {
    all: function(){ return store.get('steps', {}); },
    mark: function(unit, step){
      var p = progress.all(), l = p[unit] || [];
      if(l.indexOf(step) >= 0) return false;
      l.push(step); p[unit] = l; store.set('steps', p);
      if(l.length === STEPS.length){ var u = UNITS[unit]; badges.add('unit-' + unit, u.medal); }
      return true;
    },
    has: function(unit, step){ return (progress.all()[unit] || []).indexOf(step) >= 0; },
    unit: function(unit){ return { done:(progress.all()[unit] || []).length, total:STEPS.length }; },
    total: function(){ var d = 0; Object.keys(UNITS).forEach(function(u){ d += progress.unit(u).done; }); return { done:d, total:Object.keys(UNITS).length * STEPS.length }; }
  };

  /* ---------- 黏土徽章（13 枚） ---------- */
  var BADGE_LIST = [
    { id:'unit-4-1', name:'草原徽章', how:'4-1 四個步驟都完成', color:'#E8875A', text:'數' },
    { id:'unit-4-2', name:'珊瑚徽章', how:'4-2 四個步驟都完成', color:'#E98C8C', text:'黏' },
    { id:'unit-4-3', name:'森林徽章', how:'4-3 四個步驟都完成', color:'#7DBE6A', text:'網' },
    { id:'unit-4-4', name:'陽光徽章', how:'4-4 四個步驟都完成', color:'#E3AE3A', text:'能' },
    { id:'unit-4-5', name:'旅行徽章', how:'4-5 四個步驟都完成', color:'#6BB5C9', text:'旅' },
    { id:'g-capture', name:'估算高手', how:'捉放大作戰 100 分以上', color:'#D9774B', text:'估' },
    { id:'g-relation', name:'關係達人', how:'關係黏黏樂 100 分以上', color:'#D46F7E', text:'係' },
    { id:'g-foodweb', name:'食物網工匠', how:'食物網捏捏工坊 100 分以上', color:'#5FA853', text:'鏈' },
    { id:'g-energy', name:'能量建築師', how:'能量疊疊樂 100 分以上', color:'#D9A21B', text:'塔' },
    { id:'g-travel', name:'金牌導遊', how:'生態系旅行社 100 分以上', color:'#4E9DB4', text:'遊' },
    { id:'g-succession', name:'演替導演', how:'演替定格動畫排對順序', color:'#8C6239', text:'替' },
    { id:'quiz', name:'闖關勇士', how:'闖關總複習答對 80% 以上', color:'#9A6BC2', text:'闖' },
    { id:'mender', name:'錯題清道夫', how:'在錯題罐重練答對 5 題', color:'#7D6A5C', text:'罐' }
  ];
  var badges = {
    list: function(){ return store.get('badges', []); },
    has: function(id){ return badges.list().indexOf(id) >= 0; },
    add: function(id, name){
      var l = badges.list(); if(l.indexOf(id) >= 0) return false;
      l.push(id); store.set('badges', l); sound.play('win');
      setTimeout(function(){ toast('啵！得到黏土徽章：' + name); }, 700);
      return true;
    },
    info: function(id){ return BADGE_LIST.filter(function(b){ return b.id === id; })[0]; }
  };

  /* ---------- 作答紀錄與錯題罐 ---------- */
  function record(qid, unit, correct, src){
    var a = store.get('answers', []);
    a.push({ q:qid || '', u:unit || '', ok:correct ? 1 : 0, s:src || '', t:Date.now() });
    if(a.length > 500) a = a.slice(a.length - 500);
    store.set('answers', a);
    var m = store.get('mastery', {}), r = m[unit] || { n:0, ok:0 };
    r.n++; if(correct) r.ok++; m[unit] = r; store.set('mastery', m);
  }
  var wrongJar = {
    list: function(){ return store.get('wrongjar', []); },
    add: function(id){ var l = wrongJar.list(); if(l.indexOf(id) < 0){ l.push(id); store.set('wrongjar', l); } },
    remove: function(id){ store.set('wrongjar', wrongJar.list().filter(function(x){ return x !== id; })); }
  };

  /* ---------- 原創黏土音效（瀏覽器即時合成，預設關閉）：「啵」「噗」「咕溜」 ---------- */
  var actx = null;
  var sound = {
    on: function(){ return store.get('sound', false); },
    toggle: function(){ store.set('sound', !sound.on()); paintSound(); toast(sound.on() ? '🔊 黏土音效開啟' : '🔇 黏土音效關閉'); if(sound.on()) sound.play('pop'); },
    play: function(kind){
      if(!sound.on()) return;
      try{
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        if(actx.state === 'suspended') actx.resume();
        var t = actx.currentTime;
        var seq = { pop:[[520, 260, .09]], ok:[[440, 660, .08],[660, 990, .12]], ng:[[220, 140, .22]], squish:[[300, 120, .12]], win:[[523, 784, .1],[659, 988, .1],[784, 1318, .22]], sel:[[700, 500, .05]] }[kind] || [[440, 300, .06]];
        seq.forEach(function(n){
          var o = actx.createOscillator(), g = actx.createGain();
          o.type = 'sine'; o.frequency.setValueAtTime(n[0], t); o.frequency.exponentialRampToValueAtTime(n[1], t + n[2]);
          g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.2, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + n[2]);
          o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + n[2] + .03); t += n[2] * .8;
        });
      }catch(e){}
    }
  };
  function paintSound(){ document.querySelectorAll('.sound-btn').forEach(function(b){ b.setAttribute('aria-pressed', sound.on()); b.textContent = sound.on() ? '🔊 音效' : '🔇 音效'; }); }

  /* ---------- 小工具 ---------- */
  function $(id){ return document.getElementById(id); }
  function shuffle(a){ a = a.slice(); for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  var toastTimer = 0;
  function toast(msg){
    var t = document.querySelector('.toast');
    if(!t){ t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.hidden = false; t.classList.remove('pop-in'); void t.offsetWidth; t.classList.add('pop-in');
    clearTimeout(toastTimer); toastTimer = setTimeout(function(){ t.hidden = true; }, 2600);
  }
  /* 角色對話：lines = [{ who:'tao', mood:'happy', t:'文字（可含 HTML）', r:true }] */
  function talk(el, lines){
    if(typeof el === 'string') el = $(el);
    if(!el) return;
    el.classList.add('talk');
    el.innerHTML = lines.map(function(l){
      return '<div class="line' + (l.r ? ' r' : '') + '"><div class="who"><span class="stop">' + CLAY.svg(l.who, 72, { mood:l.mood, glow:l.glow }) + '</span>' + (WHO[l.who] || '') + '</div><div class="say">' + l.t + '</div></div>';
    }).join('');
  }
  function squish(el){ el.classList.remove('squash'); void el.offsetWidth; el.classList.add('squash'); }

  /* ---------- 頂端導覽列 ---------- */
  function header(){
    var b = document.body, page = b.getAttribute('data-page') || '', root = b.getAttribute('data-root') || './';
    var links = [
      ['home', 'index.html', '🏝 生態島'],
      ['games', 'games/index.html', '🎮 遊樂場'],
      ['quiz', 'quiz.html', '🏆 闖關總複習'],
      ['jar', 'mistakes.html', '🫙 錯題罐']
    ];
    var bar = document.createElement('header'); bar.className = 'topbar';
    bar.innerHTML = '<div class="wrap"><a class="brand" href="' + root + 'index.html">' + CLAY.svg('island', 44) + '<span>黏土生態島<small>下冊 第4章 生物與環境的交互作用</small></span></a>' +
      '<nav class="nav" aria-label="主選單">' + links.map(function(l){ return '<a href="' + root + l[1] + '"' + (page === l[0] ? ' class="on" aria-current="page"' : '') + '>' + l[2] + '</a>'; }).join('') +
      '<button type="button" class="icon-btn sound-btn" aria-pressed="false">🔇 音效</button></nav></div>';
    b.insertBefore(bar, b.firstChild);
    bar.querySelector('.sound-btn').addEventListener('click', sound.toggle);
    paintSound();
    var f = document.createElement('footer'); f.className = 'foot wrap';
    f.innerHTML = '黏土生態島｜國中自然 生物 下冊 第4章｜角色與圖案皆為本站原創 ・ <a href="' + PORTAL_URL + '">回生物學習網站總入口</a>';
    b.appendChild(f);
    /* 所有黏土按鈕：按下去「噗」一下 */
    document.addEventListener('pointerdown', function(e){ var t = e.target.closest && e.target.closest('.btn, .opt, .chip'); if(t){ sound.play('squish'); } });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', header); else header();

  window.C4 = {
    PORTAL_URL:PORTAL_URL, VIDEO_ID:VIDEO_ID, UNITS:UNITS, STEPS:STEPS, WHO:WHO, BADGE_LIST:BADGE_LIST,
    store:store, progress:progress, badges:badges, record:record, wrongJar:wrongJar, sound:sound,
    $:$, shuffle:shuffle, esc:esc, toast:toast, talk:talk, squish:squish
  };
})();

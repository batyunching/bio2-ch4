/* =========================================================
   黏土生態島地圖（首頁）— 全部原創、程式繪製
   ISLAND.svg() 回傳整張地圖的 SVG：森林、草原、河流、湖泊、高山、
   向日葵田、珊瑚礁、碼頭與燈塔，還有會動的小動物（定格動畫風）。
   座標：viewBox 0 0 1600 1000（地圖 16:10）
   ========================================================= */
(function(){
  'use strict';
  var H = 'url(#ih)';
  var seed = 7;
  function rnd(){ seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }

  /* 小工具：每個形狀都疊一層亮面漸層，看起來像捏出來的黏土 */
  function C(x, y, r, col){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + col + '"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + H + '"/>'; }
  function E(x, y, rx, ry, col, rot){ var t = rot ? ' transform="rotate(' + rot + ' ' + x + ' ' + y + ')"' : ''; return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + col + '"' + t + '/><ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + H + '"' + t + '/>'; }
  function P(d, col){ return '<path d="' + d + '" fill="' + col + '"/><path d="' + d + '" fill="' + H + '"/>'; }
  function L(d, col, w){ return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function SH(rx, op){ return '<ellipse cx="0" cy="2" rx="' + rx + '" ry="' + rx * .26 + '" fill="#2F4A22" opacity="' + (op || .2) + '"/>'; }
  function at(x, y, s, inner, cls, delay){
    var st = delay != null ? ' style="animation-delay:' + delay + 's"' : '';
    return '<g transform="translate(' + x + ' ' + y + ')' + (s && s !== 1 ? ' scale(' + s + ')' : '') + '">' + (cls ? '<g class="a ' + cls + '"' + st + '>' + inner + '</g>' : inner) + '</g>';
  }
  var EYE = '#2B1D14';

  /* ---------- 植物 ---------- */
  function tree(col){ return SH(36) + P('M-7 0 Q-5 -30 -6 -46 L6 -46 Q5 -30 7 0Z', '#8A5A3B') + C(-21, -58, 24, col) + C(21, -60, 24, col) + C(0, -84, 30, col) + '<circle cx="-8" cy="-92" r="6" fill="#fff" opacity=".25"/>'; }
  function fruitTree(col, fr){ return tree(col) + '<circle cx="-14" cy="-64" r="5" fill="' + fr + '"/><circle cx="16" cy="-70" r="5" fill="' + fr + '"/><circle cx="2" cy="-96" r="5" fill="' + fr + '"/>'; }
  function pine(col){ return SH(28) + P('M-5 0 L-5 -20 L5 -20 L5 0Z', '#7A5236') + P('M0 -96 Q20 -66 38 -26 Q0 -16 -38 -26 Q-20 -66 0 -96Z', col) + P('M0 -124 Q16 -98 30 -66 Q0 -58 -30 -66 Q-16 -98 0 -124Z', col); }
  function bush(col){ return SH(30) + C(-16, -14, 16, col) + C(15, -13, 16, col) + C(0, -25, 18, col); }
  function flower(col){ return L('M0 0 Q2 -12 0 -22', '#4F8F3E', 3) + C(-6, -26, 5, col) + C(6, -26, 5, col) + C(0, -32, 5, col) + C(-4, -20, 5, col) + C(4, -20, 5, col) + C(0, -25, 4, '#F5C95C'); }
  function grass(col){ return L('M-6 0 Q-9 -12 -14 -20 M0 0 Q0 -16 2 -26 M6 0 Q10 -12 15 -18', col || '#5E9E45', 4); }
  function sunflower(){ var s = L('M0 0 Q3 -30 0 -60', '#4F8F3E', 5) + E(-9, -30, 9, 4, '#5FA052', -25) + E(9, -40, 9, 4, '#5FA052', 25); for(var i = 0; i < 10; i++){ var a = i * Math.PI / 5; s += E(Math.cos(a) * 13, -70 + Math.sin(a) * 13, 8, 4.5, '#F5C531', i * 36); } return s + C(0, -70, 9, '#8A5A3B'); }
  function mushroom(col){ return SH(14) + P('M-5 0 Q-6 -10 -4 -16 L4 -16 Q6 -10 5 0Z', '#FFF3DF') + P('M-18 -14 Q-16 -34 0 -34 Q16 -34 18 -14 Q0 -10 -18 -14Z', col) + '<circle cx="-7" cy="-24" r="3" fill="#fff"/><circle cx="6" cy="-27" r="2.5" fill="#fff"/>'; }
  function lily(){ return P('M0 0 m-22 0 a22 12 0 1 0 44 0 a22 12 0 1 0 -44 0Z', '#6DB35C') + '<path d="M0 0 L20 -5 L20 4Z" fill="#7CC6D9"/>'; }
  function lotus(){ return lily() + E(-6, -8, 5, 10, '#F4A6B8', -25) + E(6, -8, 5, 10, '#F4A6B8', 25) + E(0, -10, 5, 11, '#F7BFCB'); }
  function reed(){ return L('M0 0 Q-2 -26 -4 -48 M6 0 Q8 -22 12 -40', '#6E9A4A', 3) + E(-4, -52, 3.5, 9, '#8A5A3B') + E(12, -44, 3.5, 9, '#8A5A3B'); }
  function mangrove(){ return L('M-14 0 Q-8 -14 0 -18 M14 0 Q8 -14 0 -18 M-4 0 Q-2 -10 0 -18', '#7A5236', 3) + C(-12, -30, 13, '#4E9447') + C(12, -30, 13, '#4E9447') + C(0, -40, 15, '#5FA052'); }

  /* ---------- 動物 ---------- */
  function rabbit(){ return SH(18) + E(0, -14, 18, 13, '#F4EDE4') + C(-17, -17, 5, '#fff') + E(11, -44, 4, 13, '#F4EDE4', -10) + E(20, -43, 4, 13, '#F4EDE4', 12) + C(16, -27, 11, '#F4EDE4') + '<circle cx="20" cy="-28" r="2.2" fill="' + EYE + '"/><circle cx="26" cy="-24" r="2" fill="#E98C8C"/>'; }
  function deer(){ return SH(34) + L('M-18 -26 L-20 0 M-8 -26 L-7 0 M12 -26 L12 0 M22 -28 L24 0', '#8A5A3B', 5) + E(0, -34, 30, 15, '#C98A52') + P('M16 -42 L28 -70 L40 -66 L30 -36Z', '#C98A52') + E(40, -72, 13, 8, '#C98A52', 15) + E(28, -82, 4, 8, '#B87A44', -30) +
      L('M34 -80 l-4 -16 m1 7 l-9 -5 M42 -79 l3 -16 m-1 7 l9 -4', '#7A5236', 3) + '<circle cx="-12" cy="-38" r="3" fill="#fff" opacity=".8"/><circle cx="-2" cy="-42" r="2.6" fill="#fff" opacity=".8"/><circle cx="8" cy="-36" r="2.6" fill="#fff" opacity=".8"/><circle cx="43" cy="-74" r="2" fill="' + EYE + '"/><circle cx="52" cy="-70" r="2.4" fill="#3B2F2A"/>'; }
  function butterfly(col){ return '<g class="a i-flap">' + E(-8, -4, 9, 11, col, -20) + E(8, -4, 9, 11, col, 20) + E(-6, 8, 6, 7, col, 20) + E(6, 8, 6, 7, col, -20) + '</g>' + L('M0 -10 L0 12', '#4A3426', 3); }
  function bird(){ return '<g class="a i-flap">' + L('M-14 0 Q-7 -9 0 0 Q7 -9 14 0', '#4A3426', 3.5) + '</g>'; }
  function hawk(){ return '<g class="a i-flap">' + P('M0 0 Q-20 -14 -46 -6 Q-24 -2 -8 8Z', '#8A5A3B') + P('M0 0 Q20 -14 46 -6 Q24 -2 8 8Z', '#8A5A3B') + '</g>' + E(0, 4, 8, 16, '#A06A42') + C(0, -12, 7, '#F4EDE4') + '<path d="M-2 -8 L0 -2 L2 -8Z" fill="#F5C95C"/>'; }
  function heron(){ return SH(16) + L('M-4 -30 L-6 0 M4 -30 L6 0', '#7A6A5A', 3) + E(0, -42, 18, 12, '#E9EEF2', -15) + L('M12 -48 Q22 -70 14 -84', '#E9EEF2', 7) + C(16, -86, 7, '#E9EEF2') + '<path d="M22 -88 L40 -84 L22 -82Z" fill="#E8B04A"/><circle cx="17" cy="-88" r="1.8" fill="' + EYE + '"/>'; }
  function duck(col){ return E(0, 0, 16, 9, col) + C(12, -10, 8, col) + '<path d="M19 -11 L28 -9 L19 -6Z" fill="#E8875A"/><circle cx="14" cy="-12" r="1.8" fill="' + EYE + '"/>'; }
  function frog(){ return E(0, -8, 14, 10, '#7DBE6A') + C(-7, -18, 5, '#7DBE6A') + C(7, -18, 5, '#7DBE6A') + '<circle cx="-7" cy="-19" r="2" fill="' + EYE + '"/><circle cx="7" cy="-19" r="2" fill="' + EYE + '"/>' + L('M-6 -6 q6 4 12 0', '#3F7F48', 2); }
  function fish(col, st){ return E(0, 0, 15, 8, col) + P('M12 0 L25 -9 L25 9Z', col) + (st ? L('M-4 -7 L-4 7 M4 -7 L4 7', st, 3) : '') + '<circle cx="-8" cy="-2" r="2" fill="' + EYE + '"/>'; }
  function crab(){ return SH(18) + L('M-14 -6 l-10 6 M-12 -2 l-10 8 M14 -6 l10 6 M12 -2 l10 8', '#C8503C', 3) + E(0, -8, 17, 11, '#E25F48') + C(-22, -20, 7, '#E25F48') + C(22, -20, 7, '#E25F48') + L('M-6 -18 l-2 -8 M6 -18 l2 -8', '#C8503C', 2.5) + '<circle cx="-8" cy="-27" r="3" fill="' + EYE + '"/><circle cx="8" cy="-27" r="3" fill="' + EYE + '"/>'; }
  function turtle(){ return E(-20, -10, 9, 5, '#8CB86A', -30) + E(20, -10, 9, 5, '#8CB86A', 30) + E(-18, 10, 8, 5, '#8CB86A', 30) + E(18, 10, 8, 5, '#8CB86A', -30) + C(0, -24, 8, '#8CB86A') + E(0, 0, 20, 17, '#5E8C4A') + L('M-8 -8 L8 -8 L12 4 L0 12 L-12 4Z', '#4B7A3B', 2) + '<circle cx="-3" cy="-27" r="1.8" fill="' + EYE + '"/><circle cx="3" cy="-27" r="1.8" fill="' + EYE + '"/>'; }
  function whale(){ return P('M-60 0 Q-40 -34 10 -30 Q50 -26 60 0Z', '#5D86A8') + '<circle cx="-30" cy="-14" r="3" fill="' + EYE + '"/>' + '<g class="a i-spout">' + L('M0 -34 Q-4 -52 -14 -60 M0 -34 Q0 -56 0 -64 M0 -34 Q4 -52 14 -60', '#E8F7FB', 4) + '</g>'; }
  function bee(){ return E(0, 0, 7, 5, '#F5C531') + L('M-2 -4 L-2 4 M2 -4 L2 4', '#4A3426', 2) + '<g class="a i-flap">' + E(0, -7, 4, 6, '#fff') + '</g>'; }

  /* ---------- 海洋 ---------- */
  function coral(col){ return L('M0 0 L0 -26 M0 -12 L-13 -26 M0 -16 L13 -30 M-13 -26 L-17 -38 M13 -30 L19 -40 M0 -26 L2 -40', col, 9) + L('M-2 -2 L-2 -24 M-3 -14 L-14 -27', '#fff', 2.5).replace('stroke="#fff"', 'stroke="#fff" stroke-opacity=".35"'); }
  function fanCoral(col){ return P('M0 0 Q-34 -10 -30 -40 Q0 -60 30 -40 Q34 -10 0 0Z', col) + L('M0 0 L-20 -38 M0 0 L0 -50 M0 0 L20 -38', '#fff', 2).replace('stroke="#fff"', 'stroke="#fff" stroke-opacity=".4"'); }
  function brainCoral(col){ return P('M-22 0 Q-24 -24 0 -26 Q24 -24 22 0Z', col) + L('M-14 -6 q4 -6 8 0 t8 0 t8 0 M-12 -16 q4 -6 8 0 t8 0', '#000', 2).replace('stroke="#000"', 'stroke="#000" stroke-opacity=".12"'); }
  function weed(){ return L('M0 0 Q-9 -14 0 -28 Q9 -42 0 -56', '#3E9A6A', 6); }
  function anemone(){ var s = ''; for(var i = -3; i <= 3; i++) s += L('M0 0 L' + i * 7 + ' ' + (-20 + Math.abs(i) * 3), '#F28FB0', 5); return s + E(0, 0, 14, 6, '#E06B92'); }
  function boat(){ return P('M-44 0 L44 0 L32 20 L-32 20Z', '#C0623C') + L('M2 0 L2 -66', '#7A5236', 4) + P('M6 -64 L6 -8 L40 -8Z', '#FFF6E6') + P('M-2 -60 L-2 -8 L-30 -8Z', '#F5C95C') + '<path d="M2 -66 L18 -72 L2 -76Z" fill="#E25F48"/>'; }
  function lighthouse(){ return SH(36) + P('M-32 0 Q-30 -16 0 -18 Q30 -16 32 0Z', '#8F8C86') + P('M-18 -14 L-12 -110 L12 -110 L18 -14Z', '#FFF6E6') + P('M-16.5 -40 L-15 -60 L15 -60 L16.5 -40Z', '#E25F48') + P('M-14 -80 L-13 -96 L13 -96 L14 -80Z', '#E25F48') +
      P('M-16 -110 L16 -110 L16 -128 L-16 -128Z', '#4A3426') + '<g class="a i-blink"><circle cx="0" cy="-119" r="22" fill="#FFE98A" opacity=".55"/></g>' + C(0, -119, 8, '#FFE07A') + P('M-20 -128 Q0 -146 20 -128Z', '#C0623C'); }
  function pier(){ var s = ''; for(var i = 0; i < 9; i++) s += P('M-22 ' + (i * 13) + ' L22 ' + (i * 13) + ' L22 ' + (i * 13 + 10) + ' L-22 ' + (i * 13 + 10) + 'Z', i % 2 ? '#B9875A' : '#C9976A'); return L('M-24 4 L-24 122 M24 4 L24 122', '#7A5236', 6) + s; }
  function cloud(){ return '<g opacity=".92">' + C(-40, 0, 26, '#FFFFFF') + C(0, -14, 34, '#FFFFFF') + C(40, 0, 26, '#FFFFFF') + E(0, 10, 66, 16, '#FFFFFF') + '</g>'; }
  function blocks(){ /* 能量金字塔：黏土方塊疊起來 */
    var rows = [['#6CC07A', 120], ['#F5C95C', 88], ['#E8875A', 56], ['#E25F48', 26]], s = SH(70, .18);
    rows.forEach(function(r, i){ var w = r[1], y = -i * 24; s += P('M' + (-w / 2) + ' ' + y + ' L' + (w / 2) + ' ' + y + ' L' + (w / 2 - 3) + ' ' + (y - 22) + ' L' + (-w / 2 + 3) + ' ' + (y - 22) + 'Z', r[0]); });
    return s;
  }
  function mountain(){ return SH(150, .15) + P('M-150 0 Q-80 -120 -10 -200 Q20 -228 46 -196 Q110 -110 150 0Z', '#7DA968') + P('M30 -200 Q60 -160 150 0 L60 0 Q70 -90 30 -200Z', '#6A955A') +
      P('M-40 -166 Q-12 -214 14 -222 Q34 -220 52 -186 Q30 -176 18 -186 Q2 -170 -14 -180 Q-26 -164 -40 -166Z', '#FFFDF6') +
      P('M-150 0 Q-140 -60 -100 -96 Q-60 -40 -40 0Z', '#8DB977'); }
  function waves(){ return L('M-14 0 q7 -8 14 0 t14 0', '#fff', 3).replace('stroke="#fff"', 'stroke="#fff" stroke-opacity=".6"'); }
  function fox(){ return SH(26) + L('M-14 -12 L-16 0 M-4 -12 L-4 0 M10 -12 L10 0 M18 -12 L20 0', '#5A3A28', 4) + P('M-22 -20 Q-46 -30 -52 -12 Q-40 -10 -22 -14Z', '#E07A3A') + '<circle cx="-50" cy="-15" r="5" fill="#fff"/>' + E(0, -20, 24, 11, '#E07A3A') + P('M18 -26 L26 -46 L32 -30Z', '#E07A3A') + E(30, -28, 13, 9, '#E07A3A') + P('M38 -30 L50 -26 L38 -22Z', '#F4EDE4') + '<circle cx="32" cy="-31" r="2" fill="' + EYE + '"/><circle cx="50" cy="-26" r="2" fill="#3B2F2A"/>'; }

  var ISLE = 'M140 420 C110 280 220 150 400 130 C520 112 600 140 700 115 C820 92 960 112 1080 100 C1240 90 1400 140 1460 260 C1510 360 1470 460 1490 560 C1510 680 1460 800 1380 860 C1300 920 1140 900 1020 910 C900 925 760 905 640 920 C500 935 360 900 260 860 C160 820 118 720 150 620 C165 550 150 500 140 420Z';
  function ring(s){ return ' transform="translate(800 510) scale(' + s + ') translate(-800 -510)"'; }

  function svg(){
    seed = 7;
    var o = '<svg class="mapbg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>' +
      '<filter id="mw" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="14"/></filter>' +
      '<radialGradient id="ih" cx="34%" cy="26%" r="74%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3b2416" stop-opacity=".22"/></radialGradient>' +
      '<radialGradient id="isea" cx="50%" cy="48%" r="70%"><stop offset="0" stop-color="#A9DEE8"/><stop offset="1" stop-color="#78BED0"/></radialGradient>' +
      '<radialGradient id="ilag" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#B7EDE6"/><stop offset="1" stop-color="#7CD0CB"/></radialGradient></defs>';

    /* 海與島的地面（靜態，用不規則濾鏡做出手捏的邊） */
    o += '<rect width="1600" height="1000" fill="url(#isea)"/>';
    var wv = ''; for(var i = 0; i < 26; i++){ var wx = rnd() * 1600, wy = rnd() * 1000; if(wx > 110 && wx < 1500 && wy > 90 && wy < 930) continue; wv += at(wx | 0, wy | 0, 1, waves(), 'i-wave', (rnd() * 2).toFixed(1)); }
    o += wv;
    o += '<g filter="url(#mw)">' +
      '<path d="' + ISLE + '" fill="#B9E6EC"' + ring(1.05) + '/>' +
      '<path d="' + ISLE + '" fill="#5C8F4A" opacity=".25" transform="translate(0 14)"/>' +
      '<path d="' + ISLE + '" fill="#EAD6A2"/>' +
      '<path d="' + ISLE + '" fill="#9ED07A"' + ring(.94) + '/>' +
      '<ellipse cx="330" cy="400" rx="230" ry="190" fill="#B9DE8E"/>' +
      '<path d="M480 170 C560 120 900 120 960 200 C1000 300 960 470 860 500 C720 540 520 500 470 400 C430 320 420 220 480 170Z" fill="#79B35F"/>' +
      '<ellipse cx="1320" cy="330" rx="180" ry="130" fill="#E6D68A"/>' +
      '<path d="M1140 870 C1130 760 1230 690 1350 690 C1450 690 1505 760 1495 840 C1485 905 1400 940 1300 940 C1200 940 1145 915 1140 870Z" fill="url(#ilag)"/>' +
      '<path d="' + ISLE + '" fill="' + H + '"' + ring(.94) + '/>' +
      '</g>';
    /* 步道、河流、湖 */
    o += L('M320 410 Q470 300 690 340 Q930 400 1150 310 Q1360 470 1250 650 Q900 880 520 810 Q330 700 320 410', '#E3C98F', 10).replace('stroke-linecap="round"', 'stroke-linecap="round" stroke-dasharray="4 20" opacity=".9"');
    var RIV1 = 'M960 300 C958 380 900 420 880 470 C862 520 846 552 820 580', RIV2 = 'M760 662 C735 735 700 790 692 850 C688 890 700 925 692 980';
    o += L(RIV1, '#7CC6D9', 26) + L(RIV2, '#7CC6D9', 30) + '<g class="i-flow">' + L(RIV1, '#fff', 4).replace('stroke="#fff"', 'stroke="#fff" stroke-opacity=".6" stroke-dasharray="8 34"') + L(RIV2, '#fff', 4).replace('stroke="#fff"', 'stroke="#fff" stroke-opacity=".6" stroke-dasharray="8 34"') + '</g>';
    o += E(790, 612, 128, 66, '#8FD0DE') + '<ellipse cx="770" cy="600" rx="80" ry="34" fill="#fff" opacity=".18"/>';
    for(i = 0; i < 40; i++){ var tx = 160 + rnd() * 1280, ty = 160 + rnd() * 700; o += '<path d="M' + (tx | 0) + ' ' + (ty | 0) + ' a22 16 0 0 1 44 0" fill="none" stroke="#000" stroke-opacity=".05" stroke-width="2" stroke-linecap="round"/>'; }

    /* 會依深度排序的物件 */
    var it = [];
    function add(x, y, s, inner, cls, delay){ it.push({ y:y, s:at(x, y, s, inner, cls, delay) }); }
    /* 4-3 捏捏森林 */
    [[540,200,.9,'#5FA052'],[592,252,1.1,'#4E9447'],[528,306,1,'#6DB35C'],[574,366,1.15,'#4E9447'],[536,436,.95,'#5FA052'],[628,470,1,'#6DB35C'],
     [822,186,1,'#4E9447'],[866,248,.9,'#6DB35C'],[836,330,1.1,'#5FA052'],[880,400,1,'#4E9447'],[796,450,.9,'#6DB35C'],[712,478,.95,'#5FA052'],[652,168,.8,'#6DB35C'],[760,152,.85,'#5FA052']]
      .forEach(function(t, k){ add(t[0], t[1], t[2], tree(t[3]), 'i-sway', (k % 5) * .4); });
    [[470,250,.8],[486,390,.9],[910,330,.95],[930,440,.85],[606,150,.7]].forEach(function(t, k){ add(t[0], t[1], t[2], pine('#3F7F48'), 'i-sway', k * .3); });
    add(660, 530, 1, mushroom('#D9573F')); add(688, 540, .8, mushroom('#E8875A')); add(948, 500, .9, mushroom('#D9573F'));
    add(620, 520, 1, P('M-34 0 L30 -4 L32 -20 L-32 -16Z', '#8A5A3B') + E(32, -12, 6, 9, '#C9976A'));
    add(900, 470, .8, fox(), 'i-sniff');
    /* 高山與向日葵田（4-4 陽光金字塔） */
    add(990, 330, 1, mountain());
    add(1080, 150, .9, pine('#3F7F48'), 'i-sway'); add(1110, 190, .7, pine('#3F7F48'), 'i-sway', .6);
    [[1290,330],[1322,352],[1354,322],[1386,346],[1304,404],[1342,414],[1392,398],[1424,380]].forEach(function(t, k){ add(t[0], t[1], .9, sunflower(), 'i-sway', k * .25); });
    add(1420, 270, 1, blocks());
    add(1336, 300, 1, bee(), 'i-buzz'); add(1396, 330, 1, bee(), 'i-buzz', .7);
    /* 4-1 數數草原 */
    add(196, 540, .95, deer()); add(240, 590, .7, deer());
    add(452, 340, 1, rabbit(), 'i-hop'); add(484, 482, .9, rabbit(), 'i-hop', 1.1); add(190, 286, .8, rabbit(), 'i-hop', .5);
    for(i = 0; i < 42; i++){ var fx = 150 + rnd() * 380, fy = 190 + rnd() * 420; if(fx > 220 && fx < 420 && fy > 200 && fy < 480) continue; add(fx | 0, fy | 0, .8 + rnd() * .4, rnd() < .5 ? flower(['#F28FB0', '#FFFFFF', '#F5C531', '#B59BE0'][i % 4]) : grass(), 'i-sway', (rnd() * 2).toFixed(1)); }
    for(i = 0; i < 30; i++){ var gx = 160 + rnd() * 1300, gy = 200 + rnd() * 680; add(gx | 0, gy | 0, .7 + rnd() * .4, grass(rnd() < .5 ? '#5E9E45' : '#4F8F3E')); }
    add(1000, 560, 1, bush('#5FA052')); add(1060, 620, .9, bush('#6DB35C')); add(560, 640, .9, bush('#6DB35C')); add(990, 700, .9, fruitTree('#5FA052', '#E25F48'), 'i-sway');
    add(1110, 470, .9, fruitTree('#6DB35C', '#F5C95C'), 'i-sway', .5); add(300, 700, 1, fruitTree('#5FA052', '#E98C8C'), 'i-sway', .2);
    /* 湖 */
    add(720, 606, 1, lily()); add(840, 630, 1, lotus()); add(780, 642, .9, lily()); add(860, 590, .8, lily());
    add(780, 640, 1, frog(), 'i-hop', .3); add(740, 590, 1, duck('#FFF6E6'), 'i-paddle'); add(820, 600, .8, duck('#C98A52'), 'i-paddle', 1.2);
    add(910, 650, 1, heron()); add(668, 640, 1, reed(), 'i-sway'); add(912, 590, .9, reed(), 'i-sway', .5);
    add(650, 905, 1, mangrove()); add(738, 902, .9, mangrove()); add(612, 890, .7, mangrove());
    /* 4-2 黏黏珊瑚灣 */
    add(1384, 770, 1.35, coral('#F28F6B')); add(1440, 830, 1.35, fanCoral('#E86A92')); add(1352, 890, 1.35, coral('#F5C95C')); add(1190, 890, 1.35, brainCoral('#C7A0E0'));
    add(1460, 770, 1.35, coral('#E86A92')); add(1240, 916, 1, weed(), 'i-sway'); add(1268, 920, .8, weed(), 'i-sway', .6); add(1470, 880, .9, weed(), 'i-sway', .3);
    add(1300, 930, 1.35, anemone(), 'i-sway', .8); add(1420, 916, 1.35, brainCoral('#F28F6B'));
    add(1400, 870, 1.35, turtle(), 'i-swim'); add(1450, 720, 1, fish('#F5C531', '#4A7FC1'), 'i-swim', 1); add(1180, 820, .8, fish('#E86A92'), 'i-swim', 2);
    add(1100, 830, 1, crab(), 'i-side');
    /* 4-5 環島旅行碼頭 */
    add(196, 790, 1, lighthouse()); add(130, 820, .8, P('M-30 0 Q-24 -24 0 -22 Q26 -24 30 0Z', '#8F8C86'));
    it.sort(function(a, b){ return a.y - b.y; });
    o += it.map(function(x){ return x.s; }).join('');

    /* 海上（在島外，畫在最上面也不會擋到） */
    o += '<g transform="translate(410 870) rotate(28)">' + pier() + '</g>';
    o += at(250, 940, 1, boat(), 'i-bob'); o += at(1545, 930, .7, boat(), 'i-bob', 1);
    o += at(64, 470, 1, whale(), 'i-bob', .5);
    [[1550, 520], [1000, 975], [70, 230]].forEach(function(f, k){ o += at(f[0], f[1], 1, fish(['#F28F6B', '#F5C531', '#E86A92'][k]), 'i-jump', k * 1.7); });
    for(i = 0; i < 5; i++) o += at(1320 + i * 34, 900 - (i % 2) * 40, 1, '<circle r="5" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/>', 'i-bubble', i * .6);
    /* 天空：太陽、雲、鳥群、老鷹、蝴蝶 */
    o += at(1540, 64, 1, '<g class="a i-spin">' + L('M0 -78 L0 -62 M0 78 L0 62 M-78 0 L-62 0 M78 0 L62 0 M-55 -55 L-44 -44 M55 55 L44 44 M-55 55 L-44 44 M55 -55 L44 -44', '#F5C95C', 8) + '</g>' + C(0, 0, 48, '#F7CF57'));
    o += at(300, 70, 1, cloud(), 'i-drift'); o += at(1120, 52, .8, cloud(), 'i-drift', 4); o += at(1460, 960, .6, cloud(), 'i-drift', 2);
    o += '<g class="a i-fly">' + at(0, 150, 1, bird()) + at(-30, 136, .8, bird()) + at(-34, 170, .8, bird()) + at(-64, 124, .7, bird()) + at(-66, 182, .7, bird()) + '</g>';
    o += at(700, 120, .9, '<g class="a i-soar">' + hawk() + '</g>');
    [[440, 250, '#F28FB0'], [176, 380, '#F5C531'], [1240, 420, '#B59BE0'], [960, 620, '#6BB5C9'], [560, 560, '#F28F6B']].forEach(function(b, k){ o += at(b[0], b[1], 1, butterfly(b[2]), 'i-flut', k * .9); });
    return o + '</svg>';
  }
  window.ISLAND = { svg:svg };
})();

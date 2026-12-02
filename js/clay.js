/* =========================================================
   下冊第4章 生物與環境的交互作用｜黏土生態島 — 原創黏土素材（CLAY）
   全部角色與圖案都是本站原創、用程式繪製的 SVG，沒有使用任何外部圖片或既有作品角色。
   角色：陶陶（嚮導）、芽芽（生產者）、嚼嚼（消費者）、菇婆（分解者）
   用法：CLAY.svg('tao', 120, { mood:'happy' })
         CLAY.token('🐟', 64, '#6BB5C9')   黏土圓章（生物小圖示）
   ========================================================= */
(function(){
  'use strict';
  var uid = 0;
  function nid(p){ uid++; return p + uid; }

  /* 共用 defs：黏土邊緣微微不規則＋亮面陰影 */
  function defs(id){
    return '<defs>' +
      '<filter id="' + id + 'w" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="' + (uid % 9 + 1) + '"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter>' +
      '<radialGradient id="' + id + 'h" cx="34%" cy="26%" r="72%"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3b2416" stop-opacity=".22"/></radialGradient>' +
      '</defs>';
  }
  function shade(d, id){ return '<path d="' + d + '" fill="url(#' + id + 'h)"/>'; }
  function shadow(cx, cy, rx){ return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + (rx * .16) + '" fill="#4A3426" opacity=".18"/>'; }
  /* 指紋：幾條淡淡的弧線，像手捏過的痕跡 */
  function thumb(cx, cy, r, col){
    var s = '';
    for(var i = 0; i < 4; i++){ var rr = r - i * r / 4.2; s += '<path d="M' + (cx - rr) + ' ' + cy + ' a' + rr + ' ' + rr * .78 + ' 0 0 1 ' + rr * 2 + ' 0" fill="none" stroke="' + (col || '#000') + '" stroke-opacity=".10" stroke-width="1.6" stroke-linecap="round"/>'; }
    return s;
  }
  function eyes(x1, x2, y, mood, s){
    s = s || 1;
    if(mood === 'happy') return '<path d="M' + (x1 - 6 * s) + ' ' + y + ' q' + 6 * s + ' ' + (-7 * s) + ' ' + 12 * s + ' 0 M' + (x2 - 6 * s) + ' ' + y + ' q' + 6 * s + ' ' + (-7 * s) + ' ' + 12 * s + ' 0" stroke="#2B1D14" stroke-width="' + 3.2 * s + '" fill="none" stroke-linecap="round"/>';
    if(mood === 'sad') return '<ellipse cx="' + x1 + '" cy="' + (y + 2) + '" rx="' + 4.5 * s + '" ry="' + 5 * s + '" fill="#2B1D14"/><ellipse cx="' + x2 + '" cy="' + (y + 2) + '" rx="' + 4.5 * s + '" ry="' + 5 * s + '" fill="#2B1D14"/><path d="M' + (x1 - 7 * s) + ' ' + (y - 9 * s) + ' l' + 10 * s + ' ' + 3 * s + ' M' + (x2 + 7 * s) + ' ' + (y - 9 * s) + ' l' + (-10 * s) + ' ' + 3 * s + '" stroke="#2B1D14" stroke-width="' + 2.4 * s + '" stroke-linecap="round"/>';
    var r = mood === 'wow' ? 7 : 6;
    return '<ellipse cx="' + x1 + '" cy="' + y + '" rx="' + r * s + '" ry="' + (r + 1.5) * s + '" fill="#2B1D14"/><ellipse cx="' + x2 + '" cy="' + y + '" rx="' + r * s + '" ry="' + (r + 1.5) * s + '" fill="#2B1D14"/>' +
      '<circle cx="' + (x1 + 2 * s) + '" cy="' + (y - 3 * s) + '" r="' + 2.3 * s + '" fill="#fff"/><circle cx="' + (x2 + 2 * s) + '" cy="' + (y - 3 * s) + '" r="' + 2.3 * s + '" fill="#fff"/>';
  }
  function mouth(cx, y, mood, s){
    s = s || 1;
    if(mood === 'wow') return '<ellipse cx="' + cx + '" cy="' + (y + 3) + '" rx="' + 6 * s + '" ry="' + 7 * s + '" fill="#7A2E24"/>';
    if(mood === 'sad') return '<path d="M' + (cx - 8 * s) + ' ' + (y + 6) + ' q' + 8 * s + ' ' + (-8 * s) + ' ' + 16 * s + ' 0" stroke="#2B1D14" stroke-width="' + 3 * s + '" fill="none" stroke-linecap="round"/>';
    if(mood === 'think') return '<path d="M' + (cx - 7 * s) + ' ' + (y + 3) + ' h' + 14 * s + '" stroke="#2B1D14" stroke-width="' + 3 * s + '" stroke-linecap="round"/>';
    return '<path d="M' + (cx - 10 * s) + ' ' + y + ' q' + 10 * s + ' ' + 11 * s + ' ' + 20 * s + ' 0" stroke="#2B1D14" stroke-width="' + 3 * s + '" fill="#C2413A" stroke-linecap="round"/>';
  }
  function cheeks(x1, x2, y, col){ return '<ellipse cx="' + x1 + '" cy="' + y + '" rx="7" ry="4.5" fill="' + (col || '#F28C7C') + '" opacity=".55"/><ellipse cx="' + x2 + '" cy="' + y + '" rx="7" ry="4.5" fill="' + (col || '#F28C7C') + '" opacity=".55"/>'; }
  function wrap(size, inner, label, vb){
    return '<svg class="clay-svg" viewBox="' + (vb || '0 0 120 120') + '" width="' + size + '" height="' + size + '" role="img" aria-label="' + label + '">' + inner + '</svg>';
  }

  var ART = {
    /* 陶陶：陶土橘的圓滾小探險家，臉上一個大拇指印，背著放大鏡和樣區框 */
    tao: function(o){
      var id = nid('t'), m = o.mood || 'happy', body = 'M60 30 C90 28 104 50 102 76 C100 100 82 110 60 110 C36 110 18 100 18 76 C18 50 30 32 60 30Z';
      return defs(id) + shadow(60, 113, 40) +
        '<g filter="url(#' + id + 'w)">' +
        '<rect x="80" y="44" width="30" height="30" rx="3" fill="none" stroke="#8C5A3C" stroke-width="5" transform="rotate(14 95 59)"/>' +
        '<path d="M30 102 q-6 10 4 12 h14 q4 -6 -2 -12Z" fill="#B85E36"/><path d="M76 102 q-4 10 6 12 h14 q6 -6 -4 -12Z" fill="#B85E36"/>' +
        '<path d="' + body + '" fill="#E8875A"/>' + shade(body, id) +
        thumb(60, 84, 22, '#5a2b14') +
        '<path d="M22 70 q-14 4 -12 18" stroke="#E8875A" stroke-width="10" fill="none" stroke-linecap="round"/>' +
        '<circle cx="12" cy="90" r="9" fill="none" stroke="#5B4636" stroke-width="4"/><circle cx="12" cy="90" r="6" fill="#CFEFF5" opacity=".8"/><path d="M18 96 l8 8" stroke="#5B4636" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M28 40 Q60 6 92 40 Q60 30 28 40Z" fill="#6E8B3D"/><path d="M24 42 q36 -14 72 0" stroke="#55702c" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        '<circle cx="60" cy="18" r="5" fill="#F5C95C"/></g>' +
        eyes(47, 73, 62, m) + mouth(60, 76, m) + cheeks(36, 84, 74);
    },
    /* 芽芽：苔蘚綠的水滴形小人，頭頂兩片嫩葉，曬太陽時葉子會發光 */
    ya: function(o){
      var id = nid('y'), m = o.mood || 'happy', body = 'M60 34 C78 50 98 66 98 84 C98 102 82 112 60 112 C38 112 22 102 22 84 C22 66 42 50 60 34Z';
      return defs(id) + shadow(60, 114, 36) +
        (o.glow ? '<circle cx="60" cy="22" r="26" fill="#FFF3A6" opacity=".55"/>' : '') +
        '<g filter="url(#' + id + 'w)">' +
        '<path d="M60 38 C60 28 60 22 60 16" stroke="#4F9A45" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        '<path d="M60 24 C46 26 34 18 32 4 C46 4 58 10 60 24Z" fill="#9AD67F"/><path d="M60 20 C72 22 86 14 88 0 C74 0 62 8 60 20Z" fill="#B7E38F"/>' +
        '<path d="' + body + '" fill="#7DBE6A"/>' + shade(body, id) + thumb(60, 98, 18, '#1f4a17') +
        '<path d="M26 86 q-12 -2 -14 -12" stroke="#7DBE6A" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M94 86 q12 -2 14 -12" stroke="#7DBE6A" stroke-width="9" fill="none" stroke-linecap="round"/>' +
        '</g>' + eyes(48, 72, 76, m, .9) + mouth(60, 88, m, .8) + cheeks(38, 82, 88);
    },
    /* 嚼嚼：奶油黃的圓胖小獸，有一張大嘴和短尾巴，總是在吃東西 */
    jiao: function(o){
      var id = nid('j'), m = o.mood || 'happy', body = 'M60 26 C96 24 110 52 108 78 C106 102 86 112 60 112 C34 112 12 102 12 78 C12 52 26 28 60 26Z';
      return defs(id) + shadow(60, 115, 44) +
        '<g filter="url(#' + id + 'w)">' +
        '<path d="M104 92 q16 -2 12 -16" stroke="#E0A93C" stroke-width="9" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="30" cy="30" rx="10" ry="14" fill="#E0A93C" transform="rotate(-20 30 30)"/><ellipse cx="90" cy="30" rx="10" ry="14" fill="#E0A93C" transform="rotate(20 90 30)"/>' +
        '<path d="' + body + '" fill="#F5C95C"/>' + shade(body, id) + thumb(60, 100, 24, '#6b4a0c') +
        '<ellipse cx="36" cy="110" rx="12" ry="6" fill="#E0A93C"/><ellipse cx="84" cy="110" rx="12" ry="6" fill="#E0A93C"/>' +
        '</g>' + eyes(44, 76, 56, m) +
        (m === 'happy' ? '<path d="M38 74 q22 26 44 0 Z" fill="#7A2E24" stroke="#2B1D14" stroke-width="3" stroke-linejoin="round"/><path d="M46 76 h8 v6 h-8z M66 76 h8 v6 h-8z" fill="#fff"/>' : mouth(60, 76, m, 1.2)) +
        cheeks(30, 90, 70) + (o.food ? '<circle cx="92" cy="86" r="9" fill="#7DBE6A"/><path d="M92 77 q4 -6 8 -4" stroke="#4F9A45" stroke-width="3" fill="none"/>' : '');
    },
    /* 菇婆：米白色的蘑菇奶奶，傘蓋上有捏出來的斑點，拄著樹枝拐杖 */
    gu: function(o){
      var id = nid('g'), m = o.mood || 'happy', cap = 'M12 60 C12 28 34 12 60 12 C86 12 108 28 108 60 C92 66 28 66 12 60Z', stem = 'M38 60 C36 84 34 104 40 110 H80 C86 104 84 84 82 60Z';
      return defs(id) + shadow(60, 114, 36) +
        '<g filter="url(#' + id + 'w)">' +
        '<path d="M100 66 L106 114" stroke="#8C5A3C" stroke-width="6" stroke-linecap="round"/><path d="M103 80 l8 -6" stroke="#8C5A3C" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="' + stem + '" fill="#F3E8D2"/>' + shade(stem, id) + thumb(60, 100, 14, '#6b5233') +
        '<path d="' + cap + '" fill="#C7674A"/>' + shade(cap, id) +
        '<ellipse cx="38" cy="34" rx="8" ry="6" fill="#F6E7CF"/><ellipse cx="66" cy="24" rx="6" ry="5" fill="#F6E7CF"/><ellipse cx="86" cy="42" rx="7" ry="5.5" fill="#F6E7CF"/><ellipse cx="56" cy="48" rx="5" ry="4" fill="#F6E7CF"/>' +
        '<path d="M44 60 q16 8 32 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>' +
        '</g>' +
        '<circle cx="49" cy="77" r="8" fill="none" stroke="#5B4636" stroke-width="2.2"/><circle cx="71" cy="77" r="8" fill="none" stroke="#5B4636" stroke-width="2.2"/><path d="M57 77 h6" stroke="#5B4636" stroke-width="2.2"/>' +
        eyes(49, 71, 78, m, .6) + mouth(60, 92, m, .7) + cheeks(40, 80, 90, '#E9A08A');
    },
    /* 小道具 */
    sun: function(){ var id = nid('s'); var r = ''; for(var i = 0; i < 10; i++){ var a = i * Math.PI / 5; r += '<ellipse cx="' + (60 + Math.cos(a) * 44) + '" cy="' + (60 + Math.sin(a) * 44) + '" rx="9" ry="6" fill="#F7B547" transform="rotate(' + (a * 180 / Math.PI) + ' ' + (60 + Math.cos(a) * 44) + ' ' + (60 + Math.sin(a) * 44) + ')"/>'; }
      return defs(id) + '<g filter="url(#' + id + 'w)">' + r + '<circle cx="60" cy="60" r="30" fill="#F9D560"/>' + shade('M30 60 a30 30 0 1 0 60 0 a30 30 0 1 0 -60 0', id) + '</g>' + eyes(50, 70, 58, 'happy', .7) + mouth(60, 68, 'happy', .6); },
    island: function(){ var id = nid('i'), d = 'M8 78 C8 54 34 42 60 44 C88 42 112 54 112 78 C112 96 88 104 60 104 C32 104 8 96 8 78Z';
      return defs(id) + '<g filter="url(#' + id + 'w)"><ellipse cx="60" cy="96" rx="54" ry="14" fill="#6BB5C9"/><path d="' + d + '" fill="#8CC56E"/>' + shade(d, id) +
        '<path d="M36 60 C36 40 44 30 50 30 C56 30 62 40 62 60Z" fill="#4F9A45"/><rect x="46" y="58" width="6" height="12" fill="#8C5A3C"/><circle cx="82" cy="62" r="10" fill="#C7674A"/><rect x="80" y="66" width="5" height="8" fill="#F3E8D2"/></g>'; },
    jar: function(o){ var id = nid('r'), d = 'M30 34 H90 C96 50 100 70 96 92 C94 104 84 110 60 110 C36 110 26 104 24 92 C20 70 24 50 30 34Z';
      return defs(id) + shadow(60, 113, 38) + '<g filter="url(#' + id + 'w)"><path d="' + d + '" fill="' + (o.color || '#E9C9A0') + '"/>' + shade(d, id) + '<rect x="26" y="22" width="68" height="16" rx="7" fill="#B98A5E"/>' + thumb(60, 92, 18, '#4a2b14') + '</g>' +
        (o.text ? '<text x="60" y="84" text-anchor="middle" font-size="' + (o.text.length > 2 ? 15 : 22) + '" font-weight="700" fill="#4A3426" font-family="Zen Maru Gothic, Noto Sans TC, sans-serif">' + o.text + '</text>' : ''); },
    medal: function(o){ var id = nid('m'), c = o.color || '#E8875A';
      return defs(id) + '<g filter="url(#' + id + 'w)"><path d="M40 8 L52 46 L36 50Z M80 8 L68 46 L84 50Z" fill="#6BB5C9"/><circle cx="60" cy="72" r="38" fill="' + c + '"/>' + shade('M22 72 a38 38 0 1 0 76 0 a38 38 0 1 0 -76 0', id) + thumb(60, 84, 22, '#000') + '</g>' +
        '<text x="60" y="82" text-anchor="middle" font-size="30" font-weight="700" fill="#fff" font-family="Zen Maru Gothic, Noto Sans TC, sans-serif">' + (o.text || '★') + '</text>'; }
  };
  var LABELS = { tao:'陶陶', ya:'芽芽', jiao:'嚼嚼', gu:'菇婆', sun:'太陽', island:'黏土生態島', jar:'黏土罐', medal:'黏土徽章' };

  function svg(name, size, o){
    o = o || {}; var f = ART[name]; if(!f) return '';
    return wrap(size || 100, f(o), o.label || LABELS[name] || name);
  }

  /* 黏土圓章：一顆捏扁的彩色黏土＋生物小圖示（emoji） */
  function token(glyph, size, color, label){
    var id = nid('k'), d = 'M60 10 C92 9 110 30 110 60 C110 92 90 110 60 110 C28 111 10 90 10 60 C10 30 30 11 60 10Z';
    return wrap(size || 64, defs(id) + '<g filter="url(#' + id + 'w)"><path d="' + d + '" fill="' + (color || '#EFE3CF') + '"/>' + shade(d, id) + thumb(60, 86, 26, '#000') + '</g>' +
      '<text x="60" y="78" text-anchor="middle" font-size="54" font-family="Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif">' + glyph + '</text>', label || '');
  }

  window.CLAY = { svg:svg, token:token, names:LABELS };
})();

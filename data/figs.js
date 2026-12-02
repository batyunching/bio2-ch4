/* 題目用的自繪圖（本站原創 SVG，依題意重新繪製，未使用書本圖片） */
(function(){
  'use strict';
  var F = 'font-family="Zen Maru Gothic, Noto Sans TC, sans-serif"';
  function arrow(id){ return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#4A3426"/></marker></defs>'; }
  function node(x, y, t, c){ return '<g><ellipse cx="' + x + '" cy="' + y + '" rx="' + (12 + t.length * 9) + '" ry="20" fill="' + c + '" stroke="#4A3426" stroke-width="2"/><text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" font-size="17" font-weight="700" fill="#4A3426" ' + F + '>' + t + '</text></g>'; }
  function line(x1, y1, x2, y2, id){ return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#4A3426" stroke-width="2.2" marker-end="url(#' + id + ')"/>'; }

  window.FIGS = {
    /* 伯勞鳥數量：甲上升、乙平穩（小小上下波動）、丙下降 */
    shrike: '<svg viewBox="0 0 420 220" role="img" aria-label="伯勞鳥數量變化圖：甲時期上升，乙時期平穩，丙時期下降">' +
      '<rect x="0" y="0" width="420" height="220" rx="16" fill="#FFF8EC"/>' +
      '<line x1="50" y1="180" x2="400" y2="180" stroke="#4A3426" stroke-width="2"/><line x1="50" y1="180" x2="50" y2="20" stroke="#4A3426" stroke-width="2"/>' +
      '<text x="18" y="100" font-size="13" fill="#4A3426" ' + F + ' transform="rotate(-90 18 100)" text-anchor="middle">個體數</text><text x="390" y="204" font-size="13" fill="#4A3426" ' + F + ' text-anchor="end">時間</text>' +
      '<path d="M50 170 C90 168 120 140 150 70 C160 52 170 50 180 52 Q205 46 225 54 T270 52 T300 56 C330 60 350 120 390 150" fill="none" stroke="#E8875A" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="170" y1="30" x2="170" y2="180" stroke="#8A6E58" stroke-dasharray="5 5"/><line x1="300" y1="30" x2="300" y2="180" stroke="#8A6E58" stroke-dasharray="5 5"/>' +
      '<text x="110" y="40" text-anchor="middle" font-size="20" font-weight="700" fill="#4A3426" ' + F + '>甲</text><text x="235" y="40" text-anchor="middle" font-size="20" font-weight="700" fill="#4A3426" ' + F + '>乙</text><text x="350" y="40" text-anchor="middle" font-size="20" font-weight="700" fill="#4A3426" ' + F + '>丙</text></svg>',

    'web-lion': '<svg viewBox="0 0 440 260" role="img" aria-label="食物網：草被斑馬、羚羊、兔子吃；獅子吃斑馬、羚羊、兔子；狐狸吃兔子">' + arrow('wl') +
      '<rect width="440" height="260" rx="16" fill="#FFF8EC"/>' +
      line(220, 214, 92, 148, 'wl') + line(220, 214, 220, 148, 'wl') + line(220, 214, 348, 148, 'wl') +
      line(92, 108, 190, 58, 'wl') + line(220, 108, 220, 64, 'wl') + line(330, 110, 250, 58, 'wl') + line(370, 110, 392, 64, 'wl') +
      node(220, 230, '草', '#B7E38F') + node(92, 128, '斑馬', '#F5C95C') + node(220, 128, '羚羊', '#F5C95C') + node(348, 128, '兔子', '#F5C95C') +
      node(220, 42, '獅子', '#E98C8C') + node(392, 44, '狐狸', '#E98C8C') + '</svg>',

    pyramid: '<svg viewBox="0 0 420 220" role="img" aria-label="能量金字塔，由上到下為甲、乙、丙、丁">' +
      '<rect width="420" height="220" rx="16" fill="#FFF8EC"/>' +
      '<path d="M180 20 H240 L250 60 H170Z" fill="#E98C8C" stroke="#4A3426" stroke-width="2"/><path d="M170 62 H250 L270 104 H150Z" fill="#F5C95C" stroke="#4A3426" stroke-width="2"/>' +
      '<path d="M150 106 H270 L300 150 H120Z" fill="#E8875A" stroke="#4A3426" stroke-width="2"/><path d="M120 152 H300 L340 200 H80Z" fill="#7DBE6A" stroke="#4A3426" stroke-width="2"/>' +
      '<text x="210" y="47" text-anchor="middle" font-size="18" font-weight="700" fill="#4A3426" ' + F + '>甲</text><text x="210" y="90" text-anchor="middle" font-size="18" font-weight="700" fill="#4A3426" ' + F + '>乙</text>' +
      '<text x="210" y="135" text-anchor="middle" font-size="18" font-weight="700" fill="#4A3426" ' + F + '>丙</text><text x="210" y="183" text-anchor="middle" font-size="18" font-weight="700" fill="#4A3426" ' + F + '>丁</text></svg>',

    ocean: '<svg viewBox="0 0 440 240" role="img" aria-label="海洋分區圖：甲為靠近陸地、深度200公尺內的區域；乙為大洋上層；丙為大洋200公尺以下；丁為潮間帶">' +
      '<rect width="440" height="240" rx="16" fill="#FFF8EC"/>' +
      '<path d="M0 60 H440 V240 H0Z" fill="#BFE3EC"/><path d="M150 60 H440 V120 H150Z" fill="#9ED3DF"/><path d="M150 120 H440 V240 H150Z" fill="#3F8AA0"/>' +
      '<path d="M0 40 L40 48 L60 70 L150 112 L170 240 H0Z" fill="#C9A46A" stroke="#4A3426" stroke-width="2"/>' +
      '<line x1="40" y1="56" x2="70" y2="56" stroke="#4A3426" stroke-dasharray="4 3"/><line x1="0" y1="60" x2="440" y2="60" stroke="#3F8AA0" stroke-width="2"/>' +
      '<line x1="150" y1="120" x2="440" y2="120" stroke="#fff" stroke-dasharray="6 5"/><text x="432" y="114" text-anchor="end" font-size="12" fill="#2F6E80" ' + F + '>200 公尺</text>' +
      '<text x="58" y="44" text-anchor="middle" font-size="18" font-weight="700" fill="#4A3426" ' + F + '>丁</text><text x="110" y="88" text-anchor="middle" font-size="18" font-weight="700" fill="#4A3426" ' + F + '>甲</text>' +
      '<text x="300" y="96" text-anchor="middle" font-size="18" font-weight="700" fill="#4A3426" ' + F + '>乙</text><text x="300" y="190" text-anchor="middle" font-size="18" font-weight="700" fill="#fff" ' + F + '>丙</text>' +
      '<text x="90" y="134" font-size="11" fill="#4A3426" ' + F + '>大陸棚</text></svg>',

    web5: '<svg viewBox="0 0 440 280" role="img" aria-label="食物網：甲被乙和丙吃；乙、丙被丁吃；乙、丙、丁被戊吃">' + arrow('w5') +
      '<rect width="440" height="280" rx="16" fill="#FFF8EC"/>' +
      line(200, 234, 130, 184, 'w5') + line(240, 234, 310, 184, 'w5') + line(130, 146, 200, 108, 'w5') + line(310, 146, 240, 108, 'w5') +
      line(110, 144, 190, 50, 'w5') + line(330, 144, 250, 50, 'w5') + line(220, 86, 220, 64, 'w5') +
      node(220, 252, '甲', '#B7E38F') + node(120, 166, '乙', '#F5C95C') + node(320, 166, '丙', '#F5C95C') + node(220, 106, '丁', '#E8875A') + node(220, 44, '戊', '#E98C8C') +
      '<text x="20" y="30" font-size="12" fill="#8A6E58" ' + F + '>總能量：甲 10000、乙 900、丙 1000、丁 150、戊 180</text></svg>'
  };
})();

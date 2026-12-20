/* HI盃の歴史：絵の部品。すべてこのアプリのために描いた SVG。
   色は、深い緑・生成り・銀・金・クレーコートの赤茶にそろえている。 */
window.HI_ART = (function () {
  'use strict';

  var GOLD = '#d9b85c', CREAM = '#f5efdf', CLAY = '#b5532f', G = '#14402f', G2 = '#1f5a43', G3 = '#2a7a58';

  function n(v) { return Math.round(v * 10) / 10; }
  // 刻印のないカップ（HIカップ以外のカップに使う）
  function cupP(x, y, w) { return '<use href="#cupPlainSym" x="' + x + '" y="' + y + '" width="' + w + '" height="' + n(w * 140 / 120) + '"/>'; }
  function cup(x, y, w) { return '<use href="#cupSym" x="' + x + '" y="' + y + '" width="' + w + '" height="' + n(w * 140 / 120) + '"/>'; }
  function star(x, y, s, fill, op) {
    var a = s * 0.24;
    return '<path d="M' + x + ' ' + (y - s) + 'L' + n(x + a) + ' ' + n(y - a) + 'L' + (x + s) + ' ' + y + 'L' + n(x + a) + ' ' + n(y + a) +
      'L' + x + ' ' + (y + s) + 'L' + n(x - a) + ' ' + n(y + a) + 'L' + (x - s) + ' ' + y + 'L' + n(x - a) + ' ' + n(y - a) + 'z" fill="' + (fill || GOLD) + '" opacity="' + (op || 1) + '"/>';
  }
  function waves(y, op) {
    var d = 'M-10 ' + y;
    for (var i = 0; i < 9; i++) d += 'q10 -5 20 0t20 0';
    return '<path d="' + d + '" fill="none" stroke="' + CREAM + '" stroke-width="1.5" opacity="' + op + '"/>';
  }

  /* 月桂樹。120×120 の枠の中に、左右 2 本の枝を描く */
  function laurel(color) {
    var cx = 60, cy = 60, r = 46;
    function pt(a, rr) { var t = a * Math.PI / 180; return n(cx + rr * Math.cos(t)) + ' ' + n(cy + rr * Math.sin(t)); }
    function leaf(a, rr, rot) {
      var p = pt(a, rr).split(' ');
      return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="8.5" ry="3.3" transform="rotate(' + n(rot) + ' ' + p[0] + ' ' + p[1] + ')"/>';
    }
    var s = '<path d="M' + pt(100, r) + 'A' + r + ' ' + r + ' 0 0 1 ' + pt(250, r) + '" fill="none" stroke="' + color + '" stroke-width="1.5" stroke-linecap="round"/>';
    for (var i = 0; i < 10; i++) {
      var a = 106 + i * 15;
      s += leaf(a, r + 5.5, a + 90 - 34) + leaf(a + 6, r - 5.5, a + 90 + 34);
    }
    return '<g fill="' + color + '">' + s + '<g transform="translate(120 0) scale(-1 1)">' + s + '</g></g>';
  }

  /* ---------- 7 話の挿絵（320×140） ---------- */
  function scene(inner, label) {
    return '<svg class="art" viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + label + '">' + inner + '</svg>';
  }

  var SCENES = [
    // 1 海を渡った銀のカップ：ロンドンの街なみと、日本へ向かう船
    function () {
      return scene(
        '<rect width="320" height="140" fill="#17493a"/>' +
        '<circle cx="262" cy="36" r="31" fill="#f1dc9a" opacity=".13"/><circle cx="262" cy="36" r="19" fill="#f1dc9a"/>' +
        star(96, 22, 4, '#f1dc9a', 0.7) + star(140, 40, 3, '#f1dc9a', 0.5) + star(196, 18, 3, '#f1dc9a', 0.6) +
        '<path d="M0 98V74h12V62h9v12h9V44h5l3-14 3 14h5v30h9V66h14v8h9V58h11v16h13v-6h10v30z" fill="#0f3327"/>' +
        '<circle cx="38" cy="52" r="3.5" fill="#f1dc9a"/>' +
        '<g fill="#f1dc9a" opacity=".55"><rect x="15" y="68" width="3" height="4"/><rect x="62" y="72" width="3" height="4"/><rect x="69" y="72" width="3" height="4"/><rect x="89" y="64" width="3" height="4"/><rect x="89" y="72" width="3" height="4"/></g>' +
        '<rect y="98" width="320" height="42" fill="#1f6a55"/>' + waves(109, 0.35) + waves(121, 0.25) + waves(132, 0.18) +
        '<g fill="' + CREAM + '" opacity=".32"><circle cx="196" cy="56" r="6"/><circle cx="208" cy="46" r="8"/><circle cx="224" cy="38" r="10"/></g>' +
        '<rect x="176" y="66" width="9" height="18" fill="' + CLAY + '"/><rect x="194" y="66" width="9" height="18" fill="' + CLAY + '"/>' +
        '<rect x="176" y="66" width="9" height="4" fill="#2a2420"/><rect x="194" y="66" width="9" height="4" fill="#2a2420"/>' +
        '<rect x="166" y="83" width="52" height="10" rx="1" fill="' + CREAM + '"/>' +
        '<g fill="' + G + '"><circle cx="174" cy="88" r="1.6"/><circle cx="183" cy="88" r="1.6"/><circle cx="192" cy="88" r="1.6"/><circle cx="201" cy="88" r="1.6"/><circle cx="210" cy="88" r="1.6"/></g>' +
        '<path d="M232 93V70" stroke="' + CREAM + '" stroke-width="1.5"/><path d="M232 70l10 4-10 4z" fill="' + GOLD + '"/>' +
        '<path d="M136 93h116l-12 15h-90z" fill="' + CREAM + '"/><path d="M140 98h108l-3 4H143z" fill="' + CLAY + '"/>' +
        cup(140, 69, 21),
        'ロンドンの街を背に、カップを乗せて海を渡る船の絵');
    },
    // 2 染井の夏、8人の決戦：木立に囲まれたコートとクラブハウス
    function () {
      return scene(
        '<rect width="320" height="140" fill="#dbe8d2"/>' +
        '<circle cx="270" cy="28" r="26" fill="#e9c453" opacity=".22"/><circle cx="270" cy="28" r="15" fill="#e9c453"/>' +
        '<g fill="' + G2 + '"><circle cx="18" cy="54" r="19"/><circle cx="52" cy="48" r="23"/><circle cx="92" cy="56" r="17"/><circle cx="228" cy="54" r="19"/><circle cx="264" cy="50" r="21"/><circle cx="302" cy="56" r="19"/></g>' +
        '<g fill="#2a6e52" opacity=".7"><circle cx="34" cy="58" r="13"/><circle cx="246" cy="60" r="13"/><circle cx="286" cy="60" r="12"/></g>' +
        '<rect x="140" y="40" width="44" height="22" fill="' + CREAM + '"/><path d="M134 41l28-14 28 14z" fill="' + CLAY + '"/>' +
        '<rect x="157" y="48" width="10" height="14" fill="' + G2 + '"/><rect x="145" y="46" width="7" height="7" fill="' + G2 + '" opacity=".6"/><rect x="172" y="46" width="7" height="7" fill="' + G2 + '" opacity=".6"/>' +
        '<rect y="62" width="320" height="78" fill="' + G3 + '"/>' +
        '<path d="M66 138L108 70h104l42 68z" fill="#2f8a63" stroke="' + CREAM + '" stroke-width="1.7"/>' +
        '<path d="M98.200 86h123.600M77.100 120h165.800M160 86v34" stroke="' + CREAM + '" stroke-width="1.4" fill="none"/>' +
        '<rect x="87" y="93" width="146" height="10" fill="#fff" opacity=".28"/>' +
        '<path d="M87 93h146" stroke="#fff" stroke-width="2.2"/><path d="M87 93v11M233 93v11" stroke="' + CREAM + '" stroke-width="2.4"/>' +
        '<path d="M112 116Q150 14 204 46" fill="none" stroke="' + G + '" stroke-width="1.4" stroke-dasharray="3 5" opacity=".55"/>' +
        '<circle cx="204" cy="46" r="5.5" fill="#e3e455" stroke="#a9ad2a" stroke-width="1"/>',
        '木立とクラブハウスに囲まれた、夏のテニスコートの絵');
    },
    // 3 カップを守った人：箱の中で光るカップ
    function () {
      return scene(
        '<rect width="320" height="140" fill="#10261f"/>' +
        '<circle cx="160" cy="58" r="78" fill="#e9c453" opacity=".07"/><circle cx="160" cy="58" r="52" fill="#e9c453" opacity=".1"/><circle cx="160" cy="58" r="30" fill="#e9c453" opacity=".12"/>' +
        star(98, 30, 6) + star(226, 40, 5, GOLD, 0.8) + star(244, 18, 3.5, GOLD, 0.7) + star(72, 62, 3, GOLD, 0.6) +
        '<path d="M106 62h108v62H106z" fill="#4d331c"/><rect x="112" y="66" width="96" height="30" fill="#2f2012"/>' +
        cup(132, 20, 56) +
        '<path d="M58 126l30-58 13 6-30 58z" fill="#7a5330"/><path d="M62 124l28-53" stroke="#5c3d22" stroke-width="1.2"/>' +
        '<path d="M98 86h124v42H98z" fill="#8a5f36"/><path d="M98 100h124M98 114h124" stroke="#6d4a2a" stroke-width="1.3"/>' +
        '<g fill="#5c3d22"><circle cx="104" cy="93" r="1.4"/><circle cx="216" cy="93" r="1.4"/><circle cx="104" cy="121" r="1.4"/><circle cx="216" cy="121" r="1.4"/></g>' +
        '<path d="M98 84q21 12 41 0t41 0 42 0v9q-21 12-42 0t-41 0-41 0z" fill="' + CLAY + '"/>' +
        '<path d="M98 88q21 12 41 0t41 0 42 0" fill="none" stroke="#d98a66" stroke-width="1" opacity=".7"/>',
        '木の箱の中で、布に包まれて光るカップの絵');
    },
    // 4 9年の空白、57歳の優勝：ネットの向こうにのぼる朝日
    function () {
      var rays = '';
      for (var i = 0; i <= 8; i++) {
        var t = (180 + i * 22.5) * Math.PI / 180;
        rays += '<path d="M' + n(160 + 50 * Math.cos(t)) + ' ' + n(92 + 50 * Math.sin(t)) + 'L' + n(160 + 74 * Math.cos(t)) + ' ' + n(92 + 74 * Math.sin(t)) + '"/>';
      }
      var mesh = '';
      for (var x = 66; x < 266; x += 12) mesh += 'M' + x + ' 100v14';
      return scene(
        '<rect width="320" height="140" fill="#f3e3b3"/><rect width="320" height="44" fill="#f8efd4"/>' +
        '<circle cx="160" cy="92" r="62" fill="#e9c453" opacity=".25"/>' +
        '<g stroke="#e2b84e" stroke-width="4" stroke-linecap="round" opacity=".85">' + rays + '</g>' +
        '<circle cx="160" cy="92" r="40" fill="#e9c453"/><circle cx="160" cy="92" r="28" fill="#f3de96"/>' +
        '<rect y="92" width="320" height="48" fill="' + G3 + '"/>' +
        '<path d="M30 140L118 92M290 140L202 92M160 92v48" stroke="' + CREAM + '" stroke-width="1.5" opacity=".75" fill="none"/>' +
        '<rect x="54" y="100" width="212" height="14" fill="#fff" opacity=".26"/>' +
        '<path d="' + mesh + '" stroke="#fff" stroke-width=".8" opacity=".45"/>' +
        '<path d="M54 100h212" stroke="#fff" stroke-width="2.6"/>' +
        '<rect x="50" y="97" width="4.500" height="24" fill="' + CREAM + '"/><rect x="265.500" y="97" width="4.500" height="24" fill="' + CREAM + '"/>' +
        '<path d="M92 104Q150 -6 232 36" fill="none" stroke="' + G + '" stroke-width="1.4" stroke-dasharray="3 5" opacity=".5"/>' +
        '<circle cx="232" cy="36" r="6" fill="#e3e455" stroke="#a9ad2a" stroke-width="1"/>',
        'テニスコートのネットの向こうに、朝日がのぼる絵');
    },
    // 5 HIに重ねた、もう一つの意味：横につながる人たち
    function () {
      var s = '';
      [50, 105, 160, 215, 270].forEach(function (x) {
        s += '<circle cx="' + x + '" cy="72" r="20" fill="' + CREAM + '" stroke="' + GOLD + '" stroke-width="2.6"/>' +
          '<circle cx="' + x + '" cy="66" r="5.5" fill="' + G2 + '"/><path d="M' + (x - 10) + ' 84c0-10 20-10 20 0z" fill="' + G2 + '"/>';
      });
      return scene(
        '<rect width="320" height="140" fill="' + G + '"/>' +
        '<text x="160" y="122" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" font-style="italic" font-weight="700" font-size="150" fill="' + CREAM + '" opacity=".07">HI</text>' +
        '<path d="M14 72h292" stroke="' + GOLD + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M14 28h292M14 116h292" stroke="' + GOLD + '" stroke-width="1" stroke-dasharray="2 7" opacity=".45"/>' + s,
        '一本の線で横につながる、5人の人の絵');
    },
    // 6 岩崎家3代、カップのリレー：リボンでつながる 4 つのカップ
    function () {
      var s = '', yrs = ['1922', '1972', '1983', '2014'], who = ['彦彌太様', '操子様', '寛彌様', '美智子様'];
      [30, 100, 170, 240].forEach(function (x, i) {
        s += (i ? cupP : cup)(x, 22, 50) +
          '<text x="' + (x + 25) + '" y="103" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="14" fill="' + G + '">' + yrs[i] + '</text>' +
          '<text x="' + (x + 25) + '" y="120" text-anchor="middle" font-size="10.500" fill="#56635c">' + who[i] + '</text>';
      });
      return scene(
        '<rect width="320" height="140" fill="#f3ead0"/>' +
        '<path d="M-10 58C50 30 110 84 160 54S270 30 330 58" fill="none" stroke="' + CLAY + '" stroke-width="11" opacity=".9"/>' +
        '<path d="M-10 58C50 30 110 84 160 54S270 30 330 58" fill="none" stroke="#e7b9a2" stroke-width="1.2"/>' + s,
        'リボンでつながる、4つのカップの絵');
    },
    // 7 100年、そして2世紀目へ：月桂樹に囲まれた「100」
    function () {
      return scene(
        '<rect width="320" height="140" fill="' + G + '"/>' +
        '<circle cx="160" cy="70" r="74" fill="' + G2 + '" opacity=".55"/>' +
        '<g transform="translate(94 4) scale(1.1)">' + laurel(GOLD) + '</g>' +
        '<text x="160" y="82" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" font-weight="700" font-size="40" fill="' + CREAM + '">100</text>' +
        '<text x="160" y="99" text-anchor="middle" font-family="Georgia, serif" font-size="9" letter-spacing="3" fill="' + GOLD + '">YEARS</text>' +
        star(40, 34, 7) + star(66, 100, 5, GOLD, 0.8) + star(266, 38, 7) + star(288, 98, 5, GOLD, 0.8) + star(244, 116, 3.5, GOLD, 0.6) + star(22, 78, 3.5, GOLD, 0.6),
        '月桂樹に囲まれた「100」の絵');
    }
  ];

  /* ---------- 物語の 1 枚ごとの絵（320×120） ---------- */
  var LIGHT = '#dbe8d2', SAND = '#f3ead0', NIGHT = '#10261f', YEL = '#f4e3a6', INK = '#2a2420', SILVER = '#c9ced3', WOOD = '#8a5f36', DEEP = '#0f3327';
  var SER = "Georgia, 'Times New Roman', serif";
  var JP = "'Hiragino Mincho ProN', 'Yu Mincho', 'Noto Serif JP', serif";

  function spotSvg(inner, label) {
    return '<svg class="art" viewBox="0 0 320 120" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + label + '">' + inner + '</svg>';
  }
  function bg(c) { return '<rect width="320" height="120" fill="' + c + '"/>'; }
  function box(x, y, w, h, c, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '"' + (extra || '') + '/>'; }
  function dot(x, y, r, c, extra) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"' + (extra || '') + '/>'; }
  function line(d, c, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"' + (extra || '') + '/>'; }
  function shape(d, c, extra) { return '<path d="' + d + '" fill="' + c + '"' + (extra || '') + '/>'; }
  function tx(x, y, t, size, fill, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="' + (o.f || JP) + '" font-size="' + size + '" font-weight="' + (o.w || 700) + '"' +
      (o.i ? ' font-style="italic"' : '') + (o.ls ? ' letter-spacing="' + o.ls + '"' : '') + (o.op ? ' opacity="' + o.op + '"' : '') + ' fill="' + fill + '">' + t + '</text>';
  }
  // 立っている人。足もとが (x, y)
  function fig(x, y, s, c) {
    return dot(x, n(y - 33 * s), n(6.5 * s), c) +
      shape('M' + n(x - 9 * s) + ' ' + y + 'L' + n(x - 6 * s) + ' ' + n(y - 20 * s) + 'Q' + x + ' ' + n(y - 29 * s) + ' ' + n(x + 6 * s) + ' ' + n(y - 20 * s) + 'L' + n(x + 9 * s) + ' ' + y + 'z', c);
  }
  function crowd(x0, step, count, y, s, c, skip) {
    var out = '';
    for (var i = 0; i < count; i++) { var x = x0 + i * step; if (!skip || !skip(x)) out += fig(x, y, s, c); }
    return out;
  }
  // ラケット。面のまん中が (x, y)
  function racket(x, y, s, rot, c) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')">' +
      '<path d="M-7 -9h14M-10 -3h20M-10 3h20M-7 9h14M-5 -12v24M0 -14v28M5 -12v24" stroke="' + c + '" stroke-width=".6" opacity=".55"/>' +
      '<ellipse rx="11" ry="14" fill="none" stroke="' + c + '" stroke-width="2.2"/>' +
      '<path d="M0 14v6" stroke="' + c + '" stroke-width="2.2"/>' +
      '<rect x="-2.2" y="19" width="4.4" height="17" rx="2" fill="' + CLAY + '"/></g>';
  }
  function ball(x, y, r) { return dot(x, y, r, '#e3e455', ' stroke="#a9ad2a" stroke-width="1"'); }
  function ribbon(y, label, size) {
    return shape('M100 ' + y + 'h-16l8 12-8 12h16z', '#8a3f22') + shape('M220 ' + y + 'h16l-8 12 8 12h-16z', '#8a3f22') +
      box(98, y, 124, 24, CLAY) + tx(160, y + 17, label, size, CREAM);
  }
  function near(c, d) { return function (x) { return Math.abs(x - c) < d; }; }

  var SPOTS = [
    [ // 第1話
      function () {
        return spotSvg(bg(LIGHT) + dot(264, 26, 14, '#e9c453') + box(0, 94, 320, 26, G3) + line('M0 94h320', CREAM, 1.5) +
          racket(112, 50, 1.9, -28, G) + line('M148 34Q178 8 203 33', G, 1.4, ' stroke-dasharray="3 5" opacity=".55"') + ball(210, 40, 9) + fig(258, 106, 1.2, G2),
          'ラケットとボール、テニスの好きな青年の絵');
      },
      function () {
        var aw = '';
        for (var i = 0; i < 8; i++) aw += box(86 + i * 18.5, 20, 18.5, 17, i % 2 ? CREAM : CLAY);
        return spotSvg(bg('#17493a') + star(250, 20, 4, YEL, 0.7) + star(22, 24, 3, YEL, 0.6) + star(296, 40, 3, YEL, 0.5) +
          shape('M26 120V52h5l5-18 5 18h5v68z', DEEP) + dot(36, 62, 4, YEL) +
          dot(274, 50, 15, YEL, ' opacity=".18"') + line('M274 110V58', DEEP, 3) + dot(274, 50, 7, YEL) +
          box(90, 30, 140, 76, DEEP) + box(98, 42, 124, 58, YEL) + aw + tx(160, 14, 'LONDON', 9.5, GOLD, { f: SER, ls: 4 }) +
          cup(138, 46, 44) + star(196, 54, 5, '#fff') + box(0, 106, 320, 14, '#0c2a20'),
          'ロンドンの店の窓に飾られた、銀のカップの絵');
      },
      function () {
        return spotSvg(bg(SAND) + dot(160, 56, 38, GOLD, ' opacity=".22"') +
          crowd(20, 20, 15, 74, 0.8, '#4a8d70', near(160, 22)) + crowd(30, 20, 14, 92, 0.9, G2, near(160, 26)) + crowd(20, 24, 12, 116, 1.05, G, near(160, 36)) +
          box(132, 86, 56, 34, CLAY) + box(126, 82, 68, 6, '#8a3f22') + cup(139, 34, 42),
          'カップを囲んで集まった、おおぜいの人の絵');
      },
      function () {
        function coin(x, y) { return dot(x, y, 7, GOLD, ' stroke="#a8822f" stroke-width="1.5"') + dot(x, y, 3.5, 'none', ' stroke="#a8822f" stroke-width="1"'); }
        return spotSvg(bg(G) + dot(160, 70, 62, G2, ' opacity=".6"') +
          line('M150 6v8M172 16v9M136 22v8', YEL, 1.4, ' opacity=".6"') + coin(150, 24) + coin(172, 36) + coin(136, 40) +
          shape('M118 62Q118 108 160 108T202 62z', INK) + shape('M118 62h84v9q-42 6-84 0z', CLAY) +
          '<ellipse cx="160" cy="62" rx="62" ry="10" fill="#3a322c"/><ellipse cx="160" cy="62" rx="41" ry="6" fill="#15110e"/>' + coin(160, 58) +
          star(60, 34, 5) + star(258, 30, 6) + star(276, 84, 3.5, GOLD, 0.7) + star(44, 88, 3.5, GOLD, 0.7),
          'さかさにした帽子に、寄付のコインが入っていく絵');
      }
    ],
    [ // 第2話
      function () {
        function court(x) {
          return box(x, 20, 44, 80, '#2f8a63', ' stroke="' + CREAM + '" stroke-width="1.4"') +
            line('M' + (x + 6) + ' 20v80M' + (x + 38) + ' 20v80M' + (x + 6) + ' 40h32M' + (x + 6) + ' 80h32M' + (x + 22) + ' 40v40', CREAM, 0.9) +
            line('M' + (x - 2) + ' 60h48', '#fff', 2);
        }
        return spotSvg(bg(G3) + dot(10, 112, 13, G) + dot(190, 114, 10, G) + dot(308, 12, 12, G) + dot(310, 110, 10, G) +
          '<rect x="24" y="22" width="150" height="76" rx="38" fill="none" stroke="' + CLAY + '" stroke-width="14"/>' +
          '<rect x="17" y="15" width="164" height="90" rx="45" fill="none" stroke="' + CREAM + '" stroke-width=".8" opacity=".7"/>' +
          '<rect x="24" y="22" width="150" height="76" rx="38" fill="none" stroke="' + CREAM + '" stroke-width=".8" opacity=".7"/>' +
          '<rect x="31" y="29" width="136" height="62" rx="31" fill="#2f8a63" stroke="' + CREAM + '" stroke-width=".8"/>' +
          tx(99, 65, '400m', 14, CREAM, { f: SER }) + court(204) + court(260),
          '400メートルのトラックとテニスコートを、上から見た絵');
      },
      function () {
        var cs = [G, CLAY, G2, '#8a6431', G, CLAY, G2, '#8a6431'], s = '';
        for (var i = 0; i < 8; i++) s += fig(34 + i * 36, 108, 1.2, cs[i]) + tx(34 + i * 36, 102, i + 1, 9, CREAM, { f: SER });
        return spotSvg(bg(LIGHT) + box(0, 56, 320, 18, G, ' opacity=".1"') + line('M0 56h320', G, 1.6, ' opacity=".6"') +
          box(0, 100, 320, 20, G3) + line('M0 100h320', CREAM, 1.5) + s,
          'コートに並んだ、8人の選手の絵');
      },
      function () {
        return spotSvg(bg('#f3e3b3') + dot(160, 44, 48, '#f8efd4') +
          star(60, 30, 6) + star(262, 36, 6) + star(238, 16, 3.5) + star(84, 60, 3) +
          box(76, 92, 56, 28, G2) + box(188, 98, 56, 22, G2) + box(132, 78, 56, 42, G) +
          tx(160, 108, '1', 22, GOLD, { f: SER }) + tx(104, 113, '2', 14, CREAM, { f: SER }) + tx(216, 115, '3', 13, CREAM, { f: SER }) +
          fig(104, 92, 0.8, G3) + fig(216, 98, 0.8, G3) +
          line('M155 62L150 44M165 62L170 44', CLAY, 3.5) + fig(160, 78, 0.85, CLAY) + cup(146, 8, 28),
          '表彰台のいちばん上で、カップをかかげる優勝者の絵');
      },
      function () {
        return spotSvg(bg(NIGHT) + dot(222, 66, 46, GOLD, ' opacity=".12"') +
          '<circle cx="98" cy="66" r="44" fill="none" stroke="' + CREAM + '" stroke-width="1.4" stroke-dasharray="3 6" opacity=".4"/>' +
          '<g opacity=".28">' + cup(70, 34, 56) + '</g>' + cup(194, 34, 56) +
          tx(160, 84, '?', 56, GOLD, { f: SER }) + star(160, 22, 4, GOLD, 0.7) + star(290, 26, 4, GOLD, 0.6) + star(28, 30, 3.5, GOLD, 0.6),
          'うすく消えかけたカップと、いまのカップ、そのあいだの「？」の絵');
      }
    ],
    [ // 第3話
      function () {
        function city(x, y, name, size) { return dot(x, y, 21, G, ' stroke="' + GOLD + '" stroke-width="2.5"') + tx(x, y + 5, name, size, CREAM); }
        return spotSvg(bg(SAND) +
          '<ellipse cx="160" cy="64" rx="112" ry="38" fill="none" stroke="' + CLAY + '" stroke-width="2.6" stroke-dasharray="2 8" stroke-linecap="round"/>' +
          shape('M168 96l-12 6 12 6z', CLAY) + cup(145, 50, 30) +
          city(50, 62, '神戸', 13) + city(160, 24, '名古屋', 11) + city(270, 62, '東京', 13),
          '東京・名古屋・神戸を、大会がめぐる絵');
      },
      function () {
        return spotSvg(bg('#e6a871') + box(0, 0, 320, 34, '#cf7f52') + box(0, 34, 320, 16, '#dc9662') +
          dot(160, 84, 46, '#f3de96', ' opacity=".35"') + dot(160, 84, 32, '#f3de96') +
          box(0, 84, 320, 36, '#123a2b') + line('M30 120L118 84M290 120L202 84M160 84v36', CREAM, 1.4, ' opacity=".5"') +
          box(54, 91, 212, 13, '#fff', ' opacity=".16"') + line('M54 91h212', CREAM, 2.4) + box(50, 88, 4.5, 22, CREAM) + box(265.5, 88, 4.5, 22, CREAM) +
          '<rect x="116" y="10" width="88" height="28" rx="14" fill="#123a2b" opacity=".9"/>' + tx(160, 29, '第20回', 14, GOLD),
          '夕日がしずむコートと、第20回の札の絵');
      },
      function () {
        return spotSvg(bg('#2b3b36') + box(0, 96, 320, 24, '#22302c') +
          dot(54, 46, 4.5, 'none', ' stroke="' + SILVER + '" stroke-width="2.4"') + shape('M34 86q0-36 20-36t20 36z', SILVER) + '<rect x="28" y="84" width="52" height="7" rx="3.5" fill="#aab1b6"/>' + dot(54, 95, 4, '#aab1b6') +
          '<rect x="96" y="62" width="46" height="32" rx="6" fill="' + SILVER + '"/><rect x="91" y="56" width="56" height="7" rx="3.5" fill="#aab1b6"/>' + dot(119, 52, 4, '#aab1b6') + line('M96 72h-7M142 72h7', '#aab1b6', 3.5) +
          shape('M158 50h38q0 28-19 30-19-2-19-30z', SILVER) + box(174, 79, 6, 10, '#aab1b6') + '<rect x="162" y="88" width="30" height="6" rx="2" fill="#aab1b6"/>' +
          line('M164 56q1 14 8 20', '#fff', 2, ' opacity=".6"') +
          line('M208 72h24', GOLD, 3.5) + shape('M230 63l14 9-14 9z', GOLD) +
          box(254, 52, 54, 44, WOOD) + line('M254 66h54M254 81h54', '#6d4a2a', 1.3) + box(250, 48, 62, 6, '#6d4a2a'),
          '鐘やなべ、銀のカップが、箱へ集められていく絵');
      },
      function () {
        return spotSvg(bg(NIGHT) + dot(272, 26, 13, YEL) + star(40, 24, 4, YEL, 0.7) + star(88, 14, 3, YEL, 0.5) + star(226, 16, 3, YEL, 0.6) +
          dot(160, 84, 62, GOLD, ' opacity=".1"') + dot(58, 98, 22, '#17493a') + dot(264, 100, 19, '#17493a') +
          box(96, 52, 128, 62, '#e9e1cc') + shape('M84 54l76-36 76 36z', CLAY) +
          box(126, 62, 68, 46, YEL, ' stroke="#8a6431" stroke-width="2.5"') + cup(142, 64, 36) + star(184, 72, 4, '#fff') +
          box(0, 114, 320, 6, '#0c1c17'),
          '夜の家の窓の中で、守られて光るカップの絵');
      }
    ],
    [ // 第4話
      function () {
        var s = '', xs = [50, 105, 160, 215, 270];
        xs.forEach(function (x, i) {
          s += dot(x, 60, 20, '#39504a', ' stroke="#7d8f88" stroke-width="2.2"') + box(x - 7, 50, 14, 19, '#aab6b0') +
            box(x - 4, 53, 3, 3, '#39504a') + box(x + 1, 53, 3, 3, '#39504a') + box(x - 4, 59, 3, 3, '#39504a') + box(x + 1, 59, 3, 3, '#39504a');
          if (i < 4) s += line('M' + (x + 20) + ' 60h7M' + (x + 28) + ' 60h7', '#7d8f88', 2.5) + line('M' + (x + 25) + ' 51l5 18', CLAY, 2.6);
        });
        return spotSvg(bg('#24332f') + line('M14 24h292M14 96h292', '#7d8f88', 1, ' stroke-dasharray="2 7" opacity=".4"') + s,
          'つながりの線が切れた、5つの会社の絵');
      },
      function () {
        return spotSvg(bg(LIGHT) + dot(276, 22, 13, '#e9c453') + dot(14, 46, 22, G2) + dot(306, 50, 20, G2) +
          box(0, 64, 320, 56, '#b9d3ae') + box(30, 48, 260, 16, '#fff', ' opacity=".5"') + line('M30 48h260', G, 1.8) + box(27, 45, 4, 22, G) + box(289, 45, 4, 22, G) +
          crowd(30, 20, 14, 88, 0.75, '#3f8467') + crowd(40, 20, 13, 102, 0.85, G2) + crowd(28, 24, 12, 117, 1, G),
          '直されたコートに集まった、39人の絵');
      },
      function () {
        return spotSvg(bg('#f3e3b3') + dot(166, 44, 58, '#f8efd4') + box(0, 98, 320, 22, G3) +
          star(232, 22, 5) + star(262, 46, 3.5) + star(84, 30, 4) +
          box(118, 14, 4, 86, '#8a6431') + dot(120, 12, 4.5, GOLD) +
          shape('M122 20q22-8 44 0t44 0v40q-22 8-44 0t-44 0z', G) + tx(166, 49, 'H.I.', 22, CREAM, { f: SER, i: 1 }) +
          fig(56, 104, 1, G2) + fig(82, 104, 0.9, CLAY) + fig(238, 104, 1, G2) + fig(264, 104, 0.9, G) + fig(290, 104, 1, CLAY),
          'H.I.の旗がふたたび上がり、人が集まる絵');
      },
      function () {
        var fl = '', cs = [GOLD, CLAY, CREAM];
        for (var i = 0; i < 11; i++) {
          var t = (20 + i * 28) / 320, x = 20 + i * 28, y = n(12 + 52 * t * (1 - t));
          fl += shape('M' + (x - 8) + ' ' + y + 'h16l-8 16z', cs[i % 3]);
        }
        return spotSvg(bg(G) + line('M0 12Q160 38 320 12', CREAM, 1.2) + fl +
          racket(58, 80, 1.3, -20, CREAM) + ball(88, 104, 6) + racket(262, 80, 1.3, 20, CREAM) + ball(232, 104, 6) +
          shape('M146 96l-10 24h16l8-16z', CLAY) + shape('M174 96l10 24h-16l-8-16z', CLAY) +
          dot(160, 76, 31, CREAM, ' stroke="' + GOLD + '" stroke-width="3"') + dot(160, 76, 25.5, 'none', ' stroke="' + GOLD + '" stroke-width=".9"') +
          tx(160, 68, '復活', 10, '#73581a') + tx(160, 89, '第1回', 17, G),
          '旗かざりの下の、「復活 第1回」のメダルの絵');
      },
      function () {
        return spotSvg(bg(SAND) + dot(160, 52, 48, '#f8efd4') + star(108, 22, 5) + star(214, 26, 5) + star(232, 96, 3.5) + star(90, 96, 3.5) +
          line('M138 88L152 66', G, 4) + line('M182 88L168 66', CLAY, 4) + fig(132, 114, 1.25, G) + fig(188, 114, 1.25, CLAY) + cupP(142, 22, 36) +
          '<rect x="22" y="42" width="64" height="28" rx="14" fill="' + CLAY + '"/>' + tx(54, 61, '57歳', 14, CREAM) +
          '<rect x="232" y="42" width="70" height="28" rx="14" fill="' + G + '"/>' + tx(267, 61, '100才', 14, GOLD),
          '二人でカップをかかげるペアの絵');
      }
    ],
    [ // 第5話
      function () {
        var heads = '';
        for (var i = 0; i < 11; i++) heads += dot(20 + i * 28, 119, 10, '#0c2a20');
        return spotSvg(bg(G) + dot(160, 60, 70, G2, ' opacity=".5"') + line('M100 0v8M220 0v8', CREAM, 1.2) +
          box(90, 8, 140, 24, CREAM, ' rx="3"') + tx(160, 25, '復活10周年', 13.5, G) +
          fig(160, 98, 1.5, CREAM) + heads +
          line('M178 68L186 52', SILVER, 2.2) + dot(187, 50, 4, SILVER) +
          shape('M134 72h52l-6 48h-40z', WOOD) + box(130, 68, 60, 6, '#6d4a2a'),
          '演台に立って、挨拶をする人の絵');
      },
      function () {
        return spotSvg(bg(SAND) +
          tx(104, 26, 'Hikoyata', 12.5, '#73581a', { f: SER, i: 1, w: 400 }) + tx(216, 26, 'Iwasaki', 12.5, '#73581a', { f: SER, i: 1, w: 400 }) +
          line('M104 32v6M216 32v6M104 91v4M216 91v4', GOLD, 1.6) +
          tx(104, 86, 'H', 66, G, { f: SER }) + tx(216, 86, 'I', 66, G, { f: SER }) + star(160, 62, 7) +
          tx(104, 109, 'Horizontal', 13, CLAY, { f: SER, i: 1 }) + tx(216, 109, 'Integration', 13, CLAY, { f: SER, i: 1 }),
          'H と I の文字に、名前と Horizontal Integration の両方が重なる絵');
      },
      function () {
        var s = '', xs = [40, 100, 160, 220, 280], hs = [50, 66, 44, 72, 56];
        xs.forEach(function (x, i) {
          var top = 110 - hs[i];
          s += box(x - 17, top, 34, hs[i], '#e9e1cc');
          for (var y = top + 8; y < 72; y += 12) s += box(x - 10, y, 7, 6, G2) + box(x + 3, y, 7, 6, G2);
        });
        var nodes = '';
        xs.forEach(function (x) { nodes += dot(x, 86, 6.5, GOLD, ' stroke="' + G + '" stroke-width="2"'); });
        return spotSvg(bg(G) + star(70, 22, 4, GOLD, 0.7) + star(190, 20, 5, GOLD, 0.8) + star(252, 14, 3.5, GOLD, 0.6) + star(130, 30, 3, GOLD, 0.6) +
          s + box(0, 110, 320, 10, '#0c2a20') + line('M12 86h296', GOLD, 4) + shape('M12 78l-10 8 10 8z', GOLD) + shape('M308 78l10 8-10 8z', GOLD) + nodes,
          '5つの会社の建物を、一本の横の線がつなぐ絵');
      },
      function () {
        return spotSvg(bg(LIGHT) + dot(160, 28, 34, '#e9c453', ' opacity=".22"') + dot(160, 28, 19, '#e9c453') +
          box(0, 92, 320, 28, G3) + line('M0 92h320', CREAM, 1.5) +
          racket(78, 72, 1.1, -22, G2) + racket(242, 72, 1.1, 22, G2) +
          box(158, 70, 4, 38, G) + dot(160, 69, 3, G) +
          line('M128 80L158 62', G, 4.5) + line('M192 80L162 62', CLAY, 4.5) +
          fig(118, 108, 1.3, G) + fig(202, 108, 1.3, CLAY) + dot(160, 61, 5.5, CREAM, ' stroke="' + GOLD + '" stroke-width="2"'),
          'ネットをはさんで、握手をする二人の選手の絵');
      }
    ],
    [ // 第6話
      function () {
        var ticks = '';
        for (var i = 0; i < 15; i++) ticks += dot(48 + i * 14, 14, 3.6, GOLD);
        return spotSvg(bg('#2f8a63') + ticks + tx(280, 19, '15回', 12, CREAM) +
          line('M70 120L120 30h80l50 90M160 30v90', CREAM, 1.3, ' opacity=".7"') +
          box(60, 34, 200, 12, '#fff', ' opacity=".25"') + line('M60 34h200', '#fff', 2.2) + ball(196, 58, 4.5) +
          shape('M142 98q0-24 18-24t18 24z', DEEP) + dot(160, 66, 9, DEEP) +
          '<ellipse cx="160" cy="60" rx="14" ry="3.6" fill="' + CREAM + '"/>' + shape('M151 60q0-10 9-10t9 10z', CREAM) + line('M151 58h18', CLAY, 2) +
          box(92, 96, 136, 7, WOOD) + box(102, 103, 5, 17, '#6d4a2a') + box(213, 103, 5, 17, '#6d4a2a'),
          'ベンチに座って、コートの試合を見守る人の絵');
      },
      function () {
        return spotSvg(bg(SAND) + dot(160, 46, 44, '#f8efd4') + racket(118, 50, 1.5, -35, G2) + racket(202, 50, 1.5, 35, G2) +
          cupP(138, 14, 44) + ribbon(84, '女子ダブルス', 13) + star(60, 30, 5) + star(262, 34, 5),
          '2本のラケットとカップ、「女子ダブルス」のリボンの絵');
      },
      function () {
        return spotSvg(bg(G) + dot(160, 40, 44, G2) + star(92, 24, 5) + star(230, 20, 5) + star(250, 52, 3.5, GOLD, 0.7) + star(70, 54, 3.5, GOLD, 0.7) +
          cupP(138, 12, 44) +
          '<rect x="60" y="78" width="78" height="30" rx="15" fill="none" stroke="' + CREAM + '" stroke-width="1.5" opacity=".6"/>' + tx(99, 99, '130才', 15, CREAM, { op: 0.75 }) +
          line('M148 93h16', GOLD, 3.5) + shape('M162 85l12 8-12 8z', GOLD) +
          '<rect x="182" y="78" width="78" height="30" rx="15" fill="' + GOLD + '"/>' + tx(221, 99, '140才', 15, G),
          'カップと、「130才」から「140才」へ変わる札の絵');
      },
      function () {
        var cf = '', cs = [GOLD, CLAY, G2, '#c9ced3'], ps = [[40, 20], [70, 50], [28, 70], [96, 22], [250, 18], [284, 44], [236, 60], [296, 78], [58, 92], [270, 96]];
        ps.forEach(function (p, i) { cf += '<rect x="' + p[0] + '" y="' + p[1] + '" width="6" height="10" rx="1.5" fill="' + cs[i % 4] + '" transform="rotate(' + (i * 37) + ' ' + p[0] + ' ' + p[1] + ')"/>'; });
        return spotSvg(bg(SAND) + dot(160, 46, 44, '#f8efd4') + cf + racket(106, 48, 1.5, -24, G2) +
          line('M186 30Q204 12 220 30', G, 1.4, ' stroke-dasharray="3 5" opacity=".55"') + ball(224, 38, 8) +
          cupP(138, 14, 44) + ribbon(84, '女子シングルス', 12),
          'ラケットとカップ、「女子シングルス」のリボンの絵');
      }
    ],
    [ // 第7話
      function () {
        return spotSvg(bg(SAND) +
          box(30, 28, 60, 78, G, ' rx="3"') + box(30, 28, 9, 78, DEEP) + box(48, 40, 34, 4, GOLD) + box(48, 49, 24, 3, CREAM, ' opacity=".6"') + cup(54, 60, 24) +
          '<rect x="112" y="24" width="66" height="28" rx="4" fill="none" stroke="#a79f8a" stroke-width="1.4" stroke-dasharray="4 4"/>' + tx(145, 43, 'H.I.', 14, '#8a8472', { f: SER }) +
          '<rect x="112" y="68" width="66" height="28" rx="4" fill="none" stroke="#a79f8a" stroke-width="1.4" stroke-dasharray="4 4"/>' + tx(145, 87, 'H.I.盃', 14, '#8a8472') +
          line('M182 38Q202 38 210 54M182 82Q202 82 210 66', CLAY, 2.2) + shape('M208 51l13 9-13 9z', CLAY) +
          '<rect x="228" y="38" width="78" height="44" rx="6" fill="' + G + '" stroke="' + GOLD + '" stroke-width="2.5"/>' + tx(267, 68, 'HI盃', 22, CREAM),
          '記念誌と、「H.I.」「H.I.盃」が「HI盃」にそろう絵');
      },
      function () {
        var s = '', ys = ['1988', '2019', '2020', '2021'];
        ys.forEach(function (y, i) {
          var x = 22 + i * 72;
          s += '<rect x="' + x + '" y="66" width="60" height="42" rx="6" fill="#e9e1cc"/>' + shape('M' + x + ' 77v-5a6 6 0 0 1 6-6h48a6 6 0 0 1 6 6v5z', '#7d8f88') +
            dot(x + 16, 66, 2.5, '#31443f') + dot(x + 44, 66, 2.5, '#31443f') + tx(x + 30, 99, y, 15, '#31443f', { f: SER });
        });
        return spotSvg(bg('#31443f') + dot(142, 28, 13, '#aab6b0') + dot(162, 22, 17, '#aab6b0') + dot(183, 30, 12, '#aab6b0') + '<rect x="130" y="28" width="64" height="14" rx="7" fill="#aab6b0"/>' +
          line('M142 47l-3 8M156 47l-3 8M170 47l-3 8M184 47l-3 8', '#aab6b0', 2) + s,
          '雨雲と、大会を開けなかった4つの年の絵');
      },
      function () {
        var seats = '';
        [30, 48, 66, 84].forEach(function (y) {
          [14, 34, 54, 74, 234, 254, 274, 294].forEach(function (x) { seats += '<rect x="' + x + '" y="' + y + '" width="13" height="12" rx="3" fill="none" stroke="#3d5850" stroke-width="1.5"/>'; });
        });
        return spotSvg(bg(NIGHT) + seats +
          '<rect x="104" y="20" width="112" height="72" rx="5" fill="#0c1c17" stroke="' + SILVER + '" stroke-width="2.5"/>' + box(110, 26, 100, 60, G3) +
          line('M122 86L144 42h32l22 44M160 42v44', CREAM, 1, ' opacity=".8"') + line('M132 64h56', '#fff', 1.8) + ball(174, 52, 3.5) +
          '<rect x="114" y="30" width="36" height="14" rx="3" fill="' + CLAY + '"/>' + dot(121, 37, 2.5, '#fff') + tx(136, 40.5, 'LIVE', 8.5, '#fff', { f: 'Arial, sans-serif' }) +
          shape('M92 96h136l8 10H84z', SILVER) + box(140, 99, 40, 2.5, '#8b9399'),
          'だれもいない客席と、試合を映すパソコンの画面の絵');
      },
      function () {
        return spotSvg(bg(G) + star(36, 30, 6) + star(288, 34, 6) + star(300, 84, 3.5, GOLD, 0.7) + star(26, 84, 3.5, GOLD, 0.7) +
          box(78, 56, 164, 58, DEEP) + shape('M66 40L160 10l94 30z', CREAM) + box(66, 38, 188, 19, CLAY) + tx(160, 52, '100周年', 12.5, CREAM) +
          box(72, 57, 4, 57, CREAM) + box(244, 57, 4, 57, CREAM) +
          box(96, 64, 40, 44, CREAM, ' stroke="' + GOLD + '" stroke-width="3"') + dot(116, 80, 7, G2) + shape('M104 105q0-16 12-16t12 16z', G2) +
          box(146, 70, 20, 3, CREAM, ' opacity=".5"') + box(146, 78, 14, 3, CREAM, ' opacity=".35"') +
          box(180, 92, 36, 22, CREAM) + cup(182, 56, 32) + box(0, 114, 320, 6, '#0c2a20'),
          '写真とカップをかざった、100周年のメモリアルブースの絵');
      },
      function () {
        return spotSvg(bg('#f3e3b3') + box(0, 0, 320, 40, '#f8efd4') + dot(288, 88, 54, '#e9c453', ' opacity=".3"') + dot(288, 88, 34, '#e9c453', ' opacity=".55"') +
          line('M30 88H214', G, 3) + line('M222 88H292', G, 3, ' stroke-dasharray="2 8"') + shape('M294 79l15 9-15 9z', G) +
          dot(30, 88, 6.5, GOLD, ' stroke="' + G + '" stroke-width="2"') + dot(218, 88, 6.5, GOLD, ' stroke="' + G + '" stroke-width="2"') +
          tx(34, 108, '1922', 12, G, { f: SER }) + tx(218, 108, '2026', 12, G, { f: SER }) +
          tx(36, 72, 'ロンドン', 10.5, CLAY) + tx(124, 76, '通算95回', 13, CLAY) + cup(200, 28, 36) + star(262, 40, 6) + star(290, 22, 4, GOLD, 0.8),
          '1922年から2026年へ、そしてその先へのびる線とカップの絵');
      }
    ]
  ];

  /* ---------- 飾り ---------- */
  // 月桂樹に囲まれたカップ（ホームのいちばん上、認定証の鍵の画面）
  function emblem() {
    return '<svg viewBox="0 0 120 120" role="img" aria-label="月桂樹に囲まれた銀のカップ">' + laurel(GOLD) + cup(29, 19, 62) + '</svg>';
  }
  // 月桂樹だけ（点数のまわり）
  function wreath() {
    return '<svg class="wreath" viewBox="0 0 120 120" aria-hidden="true">' + laurel('#b08d3c') + '</svg>';
  }
  // 回数のメダル。num が無いときはカップを出す
  function medal(top, num) {
    var inner = num
      ? '<circle cx="60" cy="60" r="31" fill="#fffdf6" stroke="' + GOLD + '" stroke-width="2.5"/><circle cx="60" cy="60" r="26.500" fill="none" stroke="' + GOLD + '" stroke-width=".8"/>' +
        '<text x="60" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#73581a">' + top + '</text>' +
        '<text x="60" y="74" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" font-weight="700" font-size="' + (String(num).length > 2 ? 24 : 28) + '" fill="' + G + '">' + num + '</text>'
      : cup(36, 26, 48);
    return '<svg class="medal" viewBox="0 0 120 120" aria-hidden="true">' + laurel(GOLD) + inner + '</svg>';
  }

  // カップごとの歴史で使う絵。hi＝H.I. の刻印つき、plain＝刻印なし、flag＝優勝旗
  function trophy(kind) {
    if (kind === 'flag') {
      return '<svg viewBox="0 0 120 140" aria-hidden="true"><rect x="24" y="16" width="7" height="116" rx="3.5" fill="#8a6431"/><circle cx="27.5" cy="14" r="8" fill="' + GOLD + '"/>' +
        '<path d="M31 24q20-9 38 0t36 0v54q-18 9-36 0t-38 0z" fill="' + CLAY + '"/>' +
        '<path d="M31 33q20-9 38 0t36 0M31 69q20-9 38 0t36 0" fill="none" stroke="' + GOLD + '" stroke-width="3.5"/>' +
        '<circle cx="68" cy="51" r="9" fill="none" stroke="' + CREAM + '" stroke-width="3"/></svg>';
    }
    return '<svg viewBox="0 0 120 140" aria-hidden="true"><use href="#' + (kind === 'hi' ? 'cupSym' : 'cupPlainSym') + '"/></svg>';
  }

  var ICONS = {
    cup: '<path d="M8 4.5h8v4.5a4 4 0 0 1-8 0zM8 6H5.2a2.7 2.7 0 0 0 3 3.5M16 6h2.8a2.7 2.7 0 0 1-3 3.5M12 13v3.5M9.5 16.5h5v3h-5zM8 19.5h8"/>',
    year: '<rect x="4" y="5.500" width="16" height="14.500" rx="2"/><path d="M4 10h16M8.500 3.500v4M15.500 3.500v4M8 14h2M12 14h2M16 14h.5M8 17h2M12 17h2"/>',
    pair: '<circle cx="8.500" cy="8.500" r="3"/><circle cx="16" cy="9.500" r="2.500"/><path d="M3 19c.6-3.300 2.800-5 5.500-5s4.900 1.700 5.500 5M14.500 14.300c.5-.2 1-.3 1.500-.3 2.300 0 4.100 1.500 4.600 4.200"/>',
    quiz: '<circle cx="12" cy="12" r="8.500"/><path d="M9.600 9.700c.2-1.400 1.200-2.200 2.500-2.200 1.400 0 2.500.9 2.500 2.200 0 1.900-2.500 2-2.500 3.900"/><circle cx="12.100" cy="16.600" r=".7" fill="currentColor" stroke="none"/>',
    order: '<path d="M4.500 6.500h5M4.500 12h9M4.500 17.500h14.500"/><path d="M14 4.500l2.500 2-2.500 2M17.500 10l2.500 2-2.500 2" opacity=".75"/>',
    rally: '<ellipse cx="9.5" cy="9" rx="5.2" ry="6.4" transform="rotate(-32 9.5 9)"/><path d="M12.8 14.3l5.4 6.2M6.2 6.4l6.4 5.4M8.4 4.6l4.6 7.6"/><circle cx="18.6" cy="5.6" r="1.7" fill="currentColor" stroke="none"/>',
    who: '<circle cx="10" cy="8" r="3.400"/><path d="M3.500 20c.8-3.800 3.400-5.800 6.500-5.800 1.400 0 2.700.4 3.800 1.200"/><path d="M16.300 14.400c.2-1.100.9-1.700 1.900-1.700s1.800.7 1.800 1.700c0 1.400-1.800 1.500-1.800 2.900"/><circle cx="18.200" cy="19.800" r=".6" fill="currentColor" stroke="none"/>'
  };
  function icon(name, cls) {
    return '<span class="ic' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><svg viewBox="0 0 24 24">' + ICONS[name] + '</svg></span>';
  }

  return {
    scene: function (i) { return SCENES[i](); },
    spot: function (i, j) { return SPOTS[i] && SPOTS[i][j] ? SPOTS[i][j]() : ''; },
    emblem: emblem, wreath: wreath, medal: medal, icon: icon, trophy: trophy
  };
})();

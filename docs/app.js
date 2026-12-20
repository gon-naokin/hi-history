/* HI盃の歴史：動きの部分。中身のデータは data.js にある。 */
(function () {
  'use strict';

  var D = window.HI;
  var A = window.HI_ART;
  var N = D.STORY.length;      // 物語の数＝カップの数
  var LAST = 2026;             // データがある最後の年
  var SERIF = '"Hiragino Mincho ProN","Yu Mincho","YuMincho","Noto Serif JP",serif';

  /* ================= 小さな道具 ================= */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function cupSvg(cls, label) {
    return '<svg class="cup' + (cls ? ' ' + cls : '') + '" viewBox="0 0 120 140" ' +
      (label ? 'role="img" aria-label="' + label + '"' : 'aria-hidden="true"') + '><use href="#cupSym"/></svg>';
  }
  var toastTimer = null;
  function toast(msg) {
    var el = $('#toast');
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-on'); }, 2600);
  }
  function focusTop(el) {
    window.scrollTo(0, 0);
    if (el) { try { el.focus({ preventScroll: true }); } catch (e) { /* 古いブラウザは何もしない */ } }
  }

  /* ================= 記録（この端末の中だけ） ================= */
  var KEY = 'hi-history-v2';
  function blank() {
    return { cups: [0, 0, 0, 0, 0, 0, 0], best: { quiz: null, order: null, who: null, rally: null }, rv: 4, kind: 'birth', year: null, a1: null, a2: null, name: '' };
  }
  var S = blank();
  (function load() {
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!raw || typeof raw !== 'object') return;
      if (Array.isArray(raw.cups)) for (var i = 0; i < N; i++) S.cups[i] = raw.cups[i] ? 1 : 0;
      ['quiz', 'order', 'who', 'rally'].forEach(function (k) {
        if (k === 'rally' && raw.rv !== 4) return;   // 前の決まり（タイミングで打つ形）での記録は使わない
        if (raw.best && typeof raw.best[k] === 'number') S.best[k] = raw.best[k];
      });
      if (raw.kind === 'join') S.kind = 'join';
      ['year', 'a1', 'a2'].forEach(function (k) { if (typeof raw[k] === 'number') S[k] = raw[k]; });
      if (typeof raw.name === 'string') S.name = raw.name.slice(0, 16);
    } catch (e) { /* 読めなければ、はじめから */ }
  })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* 保存できなくても続ける */ } }
  function cupCount() { return S.cups.filter(Boolean).length; }

  var RANKS = [[0, 'はじめての観客'], [1, '染井コートの見物人'], [3, '復活を見とどけた人'], [5, 'HI精神の語り手'], [7, 'HI盃ものしり']];
  function rankOf(n) { var r = RANKS[0]; RANKS.forEach(function (x) { if (n >= x[0]) r = x; }); return r; }
  function nextRank(n) { for (var i = 0; i < RANKS.length; i++) if (RANKS[i][0] > n) return RANKS[i]; return null; }

  /* ================= 画面の切り替え ================= */
  var VIEWS = { home: 'HI盃の歴史', story: '7つの物語', you: 'あなたとHI盃', play: 'あそぶ', cert: 'ものしり認定証', ref: 'しらべる' };
  var RENDER = {};
  var pending = null;

  function route() {
    var p = (location.hash.slice(1) || 'home').split('-');
    var tab = VIEWS[p[0]] ? p[0] : 'home';
    var arg = VIEWS[p[0]] ? (p[1] || '') : '';
    var opts = pending || {}; pending = null;

    $$('.view').forEach(function (v) { v.classList.toggle('is-active', v.id === 'view-' + tab); });
    var navTab = tab === 'cert' ? 'home' : tab;
    $$('.nav a').forEach(function (a) {
      if (a.dataset.tab === navTab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.title = tab === 'home' ? 'HI盃の歴史' : VIEWS[tab] + '｜HI盃の歴史';
    RENDER[tab](arg, opts);

    var target = opts.sec ? document.getElementById(opts.sec) : null;
    if (target) target.scrollIntoView({ block: 'start' }); else window.scrollTo(0, 0);
  }
  function go(hash, opts) {
    pending = opts || null;
    if (location.hash === '#' + hash) route(); else location.hash = hash;
  }
  window.addEventListener('hashchange', route);
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-go]');
    if (!el) return;
    ev.preventDefault();
    go(el.dataset.go, { sec: el.dataset.sec, era: el.dataset.era });
  });

  /* ================= ホーム ================= */
  var GAMES = [
    { id: 'quiz', tone: '', n: 'HI盃クイズ', d: '24問の中から10問。4つの中から答えを選びます。', max: 10 },
    { id: 'order', tone: 'gold', n: '年代ならべ', d: '4つのできごとを、古い順に並べます。全5回。', max: 5 },
    { id: 'who', tone: 'clay', n: 'ヒントで人物当て', d: 'ヒントが少ないうちに当てるほど高得点。全5問。', max: 15 },
    { id: 'rally', tone: '', n: '歴史ラリー', d: 'ボールの年のできごとを3択で打ち返すと、HI盃の歴史が出てきます。' + D.RALLY.length + 'の歴史から、毎回20球。', max: 40 }
  ];
  function gameTiles() {
    return GAMES.map(function (g) {
      var b = S.best[g.id];
      return '<a class="tile" href="#play-' + g.id + '">' + A.icon(g.id, g.tone) + '<span><b>' + g.n + '</b><span class="d">' + g.d + '</span>' +
        (b !== null ? '<span class="best">これまでの最高　' + b + ' / ' + g.max + '</span>' : '') +
        '</span><span class="go" aria-hidden="true">›</span></a>';
    }).join('');
  }
  function firstOpen() { var i = S.cups.indexOf(0); return i < 0 ? 0 : i; }

  // 棚のカップを押すと出る説明。手に入れる前は、物語の答えにふれないよう、さわりだけを出す
  var shelfSel = -1;
  function shelfInfo() {
    if (shelfSel < 0) return '<p class="shelf-hint">カップを押すと、そのカップの説明が出ます。</p>';
    var i = shelfSel, ch = D.STORY[i], got = !!S.cups[i];
    return '<div class="shelf-info"><div class="si-art' + (got ? '' : ' off') + '">' + A.scene(i) + '</div><div class="si-txt">' +
      '<p class="si-k">第' + (i + 1) + '話のカップ　' + ch.span + '</p>' +
      '<div class="si-head"><h3>' + ch.cup + '</h3><span class="tag' + (got ? ' gold' : '') + '">' + (got ? '手に入れました' : 'まだです') + '</span></div>' +
      '<p class="si-d">' + (got ? ch.about : ch.hook + ' 物語を読んで1問に答えると、このカップが手に入ります。') + '</p>' +
      '<a class="si-go" href="#story-' + (i + 1) + '">' + (got ? '物語「' + ch.t + '」をもう一度読む' : '物語「' + ch.t + '」を読む') + ' ›</a>' +
      '<p class="si-note">棚のカップは、このアプリの中だけの記念です。大会で贈られている本物のカップは、<a href="#ref-cups">カップの歴史</a>で見られます。</p>' +
      '</div></div>';
  }
  $('#shelfCard').addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-shelf]');
    if (!b) return;
    var i = +b.dataset.shelf;
    shelfSel = shelfSel === i ? -1 : i;
    $$('#shelfCard [data-shelf]').forEach(function (x) { x.setAttribute('aria-pressed', String(+x.dataset.shelf === shelfSel)); });
    $('#shelfInfo').innerHTML = shelfInfo();
  });

  RENDER.home = function () {
    var n = cupCount(), rank = rankOf(n), nx = nextRank(n);
    var shelf = D.STORY.map(function (ch, i) {
      var got = !!S.cups[i];
      return '<button type="button" data-shelf="' + i + '"' + (got ? ' class="got"' : '') + ' aria-pressed="' + (shelfSel === i) + '"' +
        ' aria-label="第' + (i + 1) + '話「' + ch.cup + '」' + (got ? '手に入れました' : 'まだです') + '。説明を見る">' +
        cupSvg(got ? '' : 'off') + '<span class="n">' + (i + 1) + '</span></button>';
    }).join('');
    var msg, cta;
    if (n === N) {
      msg = '7つのカップがそろいました。名前入りの認定証を作れます。';
      cta = '<a class="cta gold" href="#cert">認定証を作る</a>';
    } else {
      msg = n === 0 ? '物語を1話読んで1問に答えると、カップが1つ棚に並びます。'
        : '次の称号「' + nx[1] + '」まで、あと ' + (nx[0] - n) + ' つです。';
      var i = firstOpen();
      cta = '<a class="cta" href="#story-' + (i + 1) + '">第' + (i + 1) + '話「' + D.STORY[i].t + '」を読む</a>';
    }
    $('#shelfCard').innerHTML =
      '<div class="rank-row"><span><span class="rank-label">あなたのカップ棚</span><span class="rank-name">' + rank[1] + '</span></span>' +
      '<span class="rank-count" aria-label="集めたカップ ' + n + ' / ' + N + '"><b>' + n + '</b> / ' + N + '</span></div>' +
      '<div class="shelf">' + shelf + '</div><div id="shelfInfo" aria-live="polite">' + shelfInfo() + '</div>' +
      '<p class="shelf-next">' + msg + '</p>' + cta;

    renderTane();

    var yt = S.year
      ? '<b>' + S.year + '年の HI盃を、もう一度見る</b><span class="d">' + headline(S.year).plain + '</span>'
      : '<b>あなたの年の HI盃</b><span class="d">生まれた年や入社した年を入れると、その年の大会が分かります。</span>';
    $('#youTiles').innerHTML =
      '<a class="tile" href="#you">' + A.icon('year') + '<span>' + yt + '</span><span class="go" aria-hidden="true">›</span></a>' +
      '<a class="tile" href="#you" data-go="you" data-sec="sec-age">' + A.icon('pair', 'gold') + '<span><b><span class="nb">才トーナメント</span> <span class="nb">出場チェック</span></b>' +
      '<span class="d">ペアの年齢を入れると、120才・140才に出られるかが分かります。</span></span><span class="go" aria-hidden="true">›</span></a>';

    $('#playTiles').innerHTML = gameTiles();
  };

  /* ---- 話のタネ ---- */
  var today = new Date();
  var tIdx = (today.getFullYear() * 372 + today.getMonth() * 31 + today.getDate()) % D.TRIVIA.length;
  function renderTane() { $('#taneText').textContent = D.TRIVIA[tIdx].t; }
  $('#taneNext').addEventListener('click', function () { tIdx = (tIdx + 1) % D.TRIVIA.length; renderTane(); });
  $('#taneMore').addEventListener('click', function () { var t = D.TRIVIA[tIdx]; go(t.go, { sec: t.sec, era: t.era }); });
  $('#taneShare').addEventListener('click', function () {
    var text = D.TRIVIA[tIdx].t + '\n（HI盃の歴史より）';
    if (navigator.share) { navigator.share({ text: text }).catch(function () { /* やめたときは何もしない */ }); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { toast('コピーしました。メールなどに貼り付けて送れます。'); },
        function () { toast('コピーできませんでした。'); });
    } else { toast('この端末では、送る機能が使えません。'); }
  });
  $('#resetBtn').addEventListener('click', function () {
    if (!window.confirm('集めたカップと記録を、すべて消します。よろしいですか？')) return;
    S = blank(); save(); route(); toast('記録を消しました。');
  });

  /* ================= 物語 ================= */
  var rd = { i: 0, step: 0, order: null };

  RENDER.story = function (arg) {
    var n = parseInt(arg, 10);
    var reading = n >= 1 && n <= N;
    $('#storyList').hidden = reading;
    $('#storyReader').hidden = !reading;
    if (reading) { rd = { i: n - 1, step: 0, order: null }; renderReader(); return; }
    $('#chapters').innerHTML = D.STORY.map(function (ch, i) {
      var got = !!S.cups[i];
      return '<a class="chapter' + (got ? ' got' : '') + '" href="#story-' + (i + 1) + '"><span class="ch-art">' + A.scene(i) +
        '<span class="ch-no">第' + (i + 1) + '話</span>' + (got ? '<span class="ch-flag">' + cupSvg() + 'カップ獲得</span>' : '') + '</span>' +
        '<span class="ch-body"><span class="span">' + ch.span + '</span><b>' + ch.t + '</b><span class="hook">' + ch.hook + '</span></span></a>';
    }).join('');
  };

  function renderReader() {
    var ch = D.STORY[rd.i], cards = ch.cards, total = cards.length + 2, no = rd.i + 1;
    var dots = '';
    for (var k = 0; k < total; k++) dots += '<i' + (k <= rd.step ? ' class="on"' : '') + '></i>';
    var body, nav;
    if (rd.step === 0) {
      body = '<div class="page hook"><div class="hook-art">' + A.scene(rd.i) + '</div>' +
        '<div class="hook-txt"><p class="yr">' + ch.span + '</p><h2 tabindex="-1">' + ch.hook + '</h2></div></div>';
      nav = '<div class="btns"><button class="cta" data-rd="next">読みはじめる</button></div>';
    } else if (rd.step <= cards.length) {
      var c = cards[rd.step - 1], last = rd.step === cards.length;
      var art = A.spot(rd.i, rd.step - 1);
      body = '<article class="page' + (art ? ' has-art' : '') + '">' + (art ? '<div class="pg-art">' + art + '</div>' : '') +
        '<div class="pg-txt"><span class="yr-bg" aria-hidden="true">' + c.y + '</span><p class="yr">' + c.y + '年</p>' +
        '<h2 tabindex="-1">' + c.h + '</h2><p class="txt">' + c.t + '</p></div></article>';
      nav = '<div class="btns two"><button class="cta ghost" data-rd="prev">もどる</button>' +
        '<button class="cta" data-rd="next">' + (last ? 'たしかめの1問へ' : 'つぎへ') + '</button></div>';
    } else {
      if (!rd.order) rd.order = shuffle(ch.q.a);
      body = '<h2 class="q-text" tabindex="-1">' + ch.q.q + '</h2><div class="choices">' + rd.order.map(function (a, i) {
        return '<button class="choice" data-ans="' + i + '"><span class="mk">' + 'ABCD'.charAt(i) + '</span><span>' + a + '</span></button>';
      }).join('') + '</div><div id="rdAnswer" aria-live="polite"></div>';
      nav = '<div class="btns" id="rdBack"><button class="cta ghost" data-rd="prev">物語を読み直す</button></div>';
    }
    var el = $('#storyReader');
    el.innerHTML = '<a class="back" href="#story">‹ 物語の一覧</a>' +
      '<div class="reader-head"><p class="kicker">第' + no + '話</p><h1>' + ch.t + '</h1>' +
      '<div class="dots" aria-hidden="true">' + dots + '</div></div>' +
      '<div class="reader-body">' + body + nav + '</div>';
    focusTop($('[tabindex="-1"]', el));
  }

  $('#storyReader').addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-rd]');
    if (b) { rd.step += b.dataset.rd === 'next' ? 1 : -1; renderReader(); return; }
    var c = ev.target.closest('.choice');
    if (c && !c.disabled) answerStory(c);
  });

  function answerStory(btn) {
    var ch = D.STORY[rd.i], right = ch.q.a[0];
    var ok = rd.order[+btn.dataset.ans] === right;
    var out = $('#rdAnswer');
    if (!ok) {
      btn.disabled = true; btn.classList.add('is-wrong'); $('.mk', btn).textContent = '×';
      out.innerHTML = '<div class="answer"><p class="verdict ng">ちがうようです</p><p>もう一度、選んでみてください。物語の中に答えがあります。</p></div>';
      return;
    }
    $$('#storyReader .choice').forEach(function (b) {
      b.disabled = true;
      if (b === btn) { b.classList.add('is-right'); $('.mk', b).textContent = '○'; }
      else if (!b.classList.contains('is-wrong')) b.classList.add('is-dim');
    });
    var had = !!S.cups[rd.i];
    S.cups[rd.i] = 1; save();
    var n = cupCount(), rank = rankOf(n), nextI = S.cups.indexOf(0);
    var more;
    if (n === N) more = '<a class="cta" href="#cert">認定証を作る</a>';
    else more = '<a class="cta" href="#story-' + (nextI + 1) + '">第' + (nextI + 1) + '話「' + D.STORY[nextI].t + '」へ</a>';
    $('#rdBack').hidden = true;
    out.innerHTML = '<div class="award"><div class="rays"></div>' + (had ? '' : confetti()) + cupSvg('', 'カップ') +
      '<h2>' + (had ? '正解です' : '「' + ch.cup + '」を手に入れました') + '</h2>' +
      '<p>' + ch.q.x + '</p>' +
      '<p><span class="tag gold">' + rank[1] + '</span>　集めたカップ ' + n + ' / ' + N + '</p>' +
      '<div class="btns">' + more + '<a class="cta ghost" href="#home">カップ棚を見る</a></div></div>';
    out.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  // 紙ふぶき（はじめてカップを手に入れたときと、満点のとき）
  function confetti() {
    var colors = ['#d9b85c', '#b5532f', '#1f5a43', '#f4e3a6', '#c9ced3'], s = '';
    for (var i = 0; i < 24; i++) {
      s += '<i style="left:' + Math.round(Math.random() * 96) + '%;background:' + colors[i % 5] +
        ';animation-delay:' + (Math.random() * 0.8).toFixed(2) + 's"></i>';
    }
    return '<div class="confetti" aria-hidden="true">' + s + '</div>';
  }

  /* ================= あなたとHI盃 ================= */
  var Y = D.YEARS;
  function isCancelled(y) { return Object.prototype.hasOwnProperty.call(Y.cancelled, y); }
  function isHeld(y) { return ((y >= 1923 && y <= 1942) || y >= 1952) && y <= LAST && !isCancelled(y); }
  function saiName(y) { return (y < 1958 ? '100' : y < 1963 ? '105' : y < 1978 ? '110' : y < 1998 ? '115' : '120') + '才トーナメント'; }
  function eventsIn(y) {
    var a = [];
    if ((y >= 1923 && y <= 1942) || y >= 1952) a.push('HI盃');
    if (y >= 1916 && y <= 1942) a.push('関東関西戦');
    if (y >= 1952) { a.push('東西対抗'); a.push(saiName(y)); }
    if (y >= 1972) a.push('女子ダブルス');
    if (y >= 1983) a.push(y >= 2013 ? '140才トーナメント' : y >= 2010 ? '130才トーナメント（このころ140才に）' : '130才トーナメント');
    if (y >= 2006) a.push('男子ダブルス');
    if (y >= 2014) a.push('女子シングルス');
    return a;
  }
  // その年が、大会にとってどんな年か。html は強調つき、plain は強調なし
  function headline(y) {
    var big, s = '';
    if (y < 1911) { big = '三菱庭球部が生まれる<em>' + (1911 - y) + '年前</em>'; s = '丸の内にコートができ、庭球部が誕生するのは1911年です。'; }
    else if (y < 1922) { big = 'HIカップが贈られる<em>' + (1922 - y) + '年前</em>'; s = y >= 1916 ? '関東関西戦が始まっていたころです。' : '三菱庭球部が、丸の内で活動を始めていました。'; }
    else if (y === 1922) { big = '<em>HIカップが贈られた年</em>'; s = 'ロンドンから銀のカップが届き、三菱庭球同好会が生まれました。'; }
    else if (y <= 1942) {
      big = '<em>第' + (y - 1922) + '回大会</em>の年';
      if (isCancelled(y)) s = (Y.cancelled[y] ? Y.cancelled[y] + '、' : '') + '大会は中止になりました。';
      else s = y === 1923 ? '染井コートで開かれた、最初の大会です。' : y === 1942 ? '戦前最後の大会です。' : '東京・神戸・名古屋の持ち回りで開かれていた時代です。';
    }
    else if (y <= 1951) { big = '<em>大会が中断していた年</em>'; s = '戦争と財閥解体のため、1943年から9年のあいだ、HI盃は開かれませんでした。'; }
    else {
      big = '<em>復活第' + (y - 1951) + '回大会</em>の年';
      s = '第1回から数えると、通算' + (y - 1931) + '回です。';
      if (isCancelled(y)) s += Y.cancelled[y] + '、大会は中止になりました（回数には数えられています）。';
      else s += y === 1952 ? '戦後、大会がよみがえった年です。' : y === 2023 ? 'HI盃100周年の年です。' : '';
    }
    return { html: big, plain: big.replace(/<\/?em>/g, ''), sub: s };
  }
  function eraOf(y) { return y <= 1922 ? 'dawn' : y <= 1942 ? 'pre' : y <= 1952 ? 'revival' : 'post'; }

  function yearFacts(y, kind) {
    var rows = [], i;
    // 種目
    var ev = eventsIn(y);
    if (ev.length && !isCancelled(y) && !(y >= 1943 && y <= 1951)) rows.push(['種目', '<b>' + ev.length + '種目</b>：' + ev.join('、')]);
    // 優勝者（資料で分かる年だけ）
    for (i = 0; i < Y.champions.length; i++) {
      var c = Y.champions[i];
      if (y >= c.from && y <= c.to && !isCancelled(y)) rows.push(['HI盃の優勝', '<b>' + c.n + '</b>' + (c.note ? '。' + c.note + '。' : '')]);
    }
    // できごと
    var hit = D.TIMELINE.filter(function (it) { return y >= it.from && y <= it.to; });
    if (hit.length) {
      rows.push(['この年', hit.map(function (it) { return (it.k ? '<b>' + it.k + '</b>。' : '') + it.d; }).join('<br>')]);
    } else {
      var before = null, after = null;
      D.TIMELINE.forEach(function (it) { if (it.to < y) before = it; if (it.from > y && !after) after = it; });
      var near = [];
      if (before) near.push('<b>' + before.y + '年</b>　' + before.d);
      if (after) near.push('<b>' + after.y + '年</b>　' + after.d);
      if (near.length) rows.push(['前後の年', near.join('<br>')]);
    }
    // 彦彌太様
    if (y === 1895) rows.push(['彦彌太様', '彦彌太様が生まれた年です。']);
    else if (y > 1895 && y < 1967) rows.push(['彦彌太様', 'この年、<b>' + (y - 1895) + '歳</b>になりました。']);
    else if (y === 1967) rows.push(['彦彌太様', '72歳で亡くなった年です。大会は追悼大会として開かれました。']);
    // カップ
    if (y > 1922) rows.push(['HIカップ', '贈られてから <b>' + (y - 1922) + '年</b>がたっていました。']);
    else if (y < 1922) rows.push(['HIカップ', 'ロンドンから贈られるのは、この <b>' + (1922 - y) + '年後</b>です。']);
    // それから
    var count = 0;
    for (i = y; i <= LAST; i++) if (isHeld(i)) count++;
    var since = (kind === 'join' ? 'あなたが入社してから' : 'あなたが生まれてから') + LAST + '年までに、大会は <b>' + count + '回</b>開かれました（中止の年をのぞく）。';
    if (y < LAST && LAST - y <= 100) since += kind === 'join'
      ? '<br>' + LAST + '年は、入社 <b>' + (LAST - y + 1) + '年目</b>の年です。'
      : '<br>' + LAST + '年の大会（復活第75回）は、あなたが <b>' + (LAST - y) + '歳</b>になる年の大会です。';
    rows.push(['それから', since]);
    return rows;
  }

  function renderYear() {
    var out = $('#yearOut');
    if (!S.year) { out.innerHTML = ''; return; }
    var y = S.year, h = headline(y);
    var medal = y >= 1952 ? A.medal('復活 第', y - 1951) : (y >= 1923 && y <= 1942) ? A.medal('第', y - 1922) : A.medal();
    out.innerHTML = '<div class="you-head">' + medal + '<div><p class="k">' + (S.kind === 'join' ? 'あなたが入社した' : 'あなたが生まれた') + ' ' + y + '年は</p>' +
      '<p class="big">' + h.html + '</p>' + (h.sub ? '<p class="s">' + h.sub + '</p>' : '') + '</div></div>' +
      '<ul class="facts-list">' + yearFacts(y, S.kind).map(function (r) {
        return '<li><span class="k">' + r[0] + '</span><span>' + r[1] + '</span></li>';
      }).join('') + '</ul>' +
      '<div class="btns"><a class="cta ghost" href="#ref-timeline" data-go="ref-timeline" data-era="' + eraOf(y) + '">このころの年表を見る</a></div>';
  }
  function renderKind() {
    $$('#kindSeg button').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.kind === S.kind)); });
    $('#yearLabel').textContent = (S.kind === 'join' ? '入社した年' : '生まれた年') + 'を、西暦で入れてください';
  }
  $('#kindSeg').addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return;
    S.kind = b.dataset.kind; save(); renderKind(); renderYear();
  });
  function submitYear() {
    var v = $('#yearIn').value.trim(), y = parseInt(v, 10);
    if (!/^\d{4}$/.test(v) || y < 1900 || y > LAST) {
      $('#yearErr').textContent = '1900 から ' + LAST + ' までの年を、4けたの数字で入れてください。';
      return;
    }
    $('#yearErr').textContent = '';
    S.year = y; save(); renderYear();
    $('#yearOut').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  $('#yearGo').addEventListener('click', submitYear);
  $('#yearIn').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') submitYear(); });

  function gate(sum, target, desc) {
    var ok = sum >= target;
    var wait = Math.ceil((target - sum) / 2);
    return '<div class="gate' + (ok ? ' ok' : '') + '"><b>' + target + '才トーナメント</b>' +
      '<span class="st">' + (ok ? '合計は足りています' : 'あと ' + wait + ' 年') + '</span>' +
      '<span class="meter" aria-hidden="true"><i style="width:' + Math.min(100, Math.round(sum / target * 100)) + '%"></i></span>' +
      '<span class="d">' + (ok ? desc : '合計があと ' + (target - sum) + ' 才。二人とも年を重ねて、' + wait + ' 年後に届きます。') + '</span></div>';
  }
  function renderAge() {
    var out = $('#ageOut');
    if (!S.a1 || !S.a2) { out.innerHTML = ''; return; }
    var sum = S.a1 + S.a2;
    out.innerHTML = '<div class="age-out"><p class="age-sum">二人あわせて <b>' + sum + '</b> 才</p>' +
      gate(sum, 120, '合計120才以上のペアの種目。カップは彦彌太様が贈りました。') +
      gate(sum, 140, '合計140才以上のペアの種目。カップは寛彌様が贈りました。') +
      (sum >= 100 && sum < 120 ? '<p class="note" style="margin-top:0">1952年に始まったころは「100才トーナメント」でした。その時代なら、合計は足りていました。</p>' : '') +
      '<p class="note" style="margin-top:0">ここでは、合計の年齢だけを見ています。くわしい出場資格は、大会の要項でご確認ください。</p></div>';
  }
  function submitAge() {
    var a = parseInt($('#age1').value, 10), b = parseInt($('#age2').value, 10);
    if (!(a >= 15 && a <= 110) || !(b >= 15 && b <= 110)) {
      $('#ageErr').textContent = '二人の年齢を、15 から 110 までの数字で入れてください。';
      return;
    }
    $('#ageErr').textContent = '';
    S.a1 = a; S.a2 = b; save(); renderAge();
    $('#ageOut').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  $('#ageGo').addEventListener('click', submitAge);
  ['#age1', '#age2'].forEach(function (id) {
    $(id).addEventListener('keydown', function (ev) { if (ev.key === 'Enter') submitAge(); });
  });

  RENDER.you = function () {
    renderKind();
    $('#yearIn').value = S.year || '';
    $('#age1').value = S.a1 || '';
    $('#age2').value = S.a2 || '';
    $('#yearErr').textContent = ''; $('#ageErr').textContent = '';
    renderYear(); renderAge();
  };

  /* ================= あそぶ ================= */
  var gameEl = $('#gameBody');
  var START = {};

  RENDER.play = function (arg) {
    var g = GAMES.filter(function (x) { return x.id === arg; })[0];
    $('#playMenu').hidden = !!g;
    $('#playGame').hidden = !g;
    if (!g) { $('#playTiles2').innerHTML = gameTiles(); return; }
    $('#gameTitle').textContent = g.n;
    START[g.id]();
  };

  function progress(i, total) {
    return '<div class="progress"><span>' + (i + 1) + ' / ' + total + '</span>' +
      '<div class="bar" aria-hidden="true"><i style="width:' + (i / total * 100) + '%"></i></div></div>';
  }
  function finish(id, score, review, alt) {
    var g = GAMES.filter(function (x) { return x.id === id; })[0];
    var best = S.best[id], isBest = best === null || score > best;
    if (isBest) { S.best[id] = score; save(); }
    var r = score / g.max, rank, msg;
    if (r === 1) { rank = '満点'; msg = 'おみごとでした。'; }
    else if (r >= 0.7) { rank = '歴史通'; msg = 'よくご存じです。満点まで、あと少しです。'; }
    else if (r >= 0.4) { rank = 'あと一歩'; msg = '物語を読んでから、もう一度どうぞ。'; }
    else { rank = 'これからが楽しみ'; msg = '7つの物語の中に、答えがそろっています。'; }
    if (alt) { var lv = r === 1 ? 0 : r >= 0.7 ? 1 : r >= 0.4 ? 2 : 3; rank = alt.ranks[lv]; msg = alt.msgs[lv]; }
    gameEl.innerHTML = '<div class="card result">' + (r === 1 ? confetti() : '') + '<div class="score-wrap">' + A.wreath() +
      '<p class="score">' + score + '<small>/ ' + g.max + '</small></p></div>' +
      '<p class="rank">' + rank + '</p><p>' + msg + '</p>' +
      (isBest && best !== null ? '<p><span class="tag gold">これまでの最高を更新</span></p>' : '') + '</div>' + (review || '') +
      '<div class="btns"><button class="cta" id="gAgain">もう一度あそぶ</button>' +
      '<a class="cta ghost" href="#play">ほかのゲームを見る</a>' +
      '<a class="cta ghost" href="#story">物語を読む</a></div>';
    $('#gAgain').addEventListener('click', START[id]);
    window.scrollTo(0, 0);
  }
  function nextButton(last, fn) {
    var b = $('#gNext');
    b.textContent = last ? '結果を見る' : 'つぎへ';
    b.addEventListener('click', fn);
    b.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    try { b.focus({ preventScroll: true }); } catch (e) { /* 何もしない */ }
  }

  /* ---- 歴史ラリー（年のついたボールが次々に飛んでくる。その年のできごとを3つから選ぶと打ち返せて、歴史が1つ出てくる） ---- */
  var RL_N = 20;                                  // 1回に飛んでくる球の数（1球2点まで。GAMES の max と合わせる）
  var RL_Y0 = 14, RL_Y1 = 118, RL_RING = 78, RL_LINE = 64;   // コートの中の高さ（%）。RL_LINE は手前の白い線
  var RL_HIT = (RL_RING - RL_Y0) / (RL_Y1 - RL_Y0), RL_FAST = (RL_LINE - RL_Y0) / (RL_Y1 - RL_Y0);
  var rl = null, rlRaf = 0, rlTimer = 0, rlSlow = false;
  function rallyStop() { cancelAnimationFrame(rlRaf); clearTimeout(rlTimer); rlRaf = 0; rlTimer = 0; if (rl) { rl.over = true; rl.pick = null; } }
  window.addEventListener('hashchange', rallyStop);   // ほかの画面へ移ったら、飛んでいるボールを止める
  document.addEventListener('keydown', function (ev) {   // 1・2・3 のキーでも選べる
    var k = '123'.indexOf(ev.key);
    if (k < 0 || ev.key === '' || !rl || rl.over || !rl.pick) return;
    ev.preventDefault();
    rl.pick(k);
  });

  var COURT_SVG = '<svg class="rl-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
    '<path d="M30 14L4 100M70 14L96 100M30 14h40M50 30v34" fill="none" stroke="#f5efdf" stroke-width="1.6" vector-effect="non-scaling-stroke" opacity=".7"/>' +
    '<path d="M14.9 64h70.2" fill="none" stroke="#fff" stroke-width="2.6" vector-effect="non-scaling-stroke"/>' +
    '<rect x="24" y="25.5" width="52" height="5" fill="#fff" opacity=".2"/>' +
    '<path d="M23 25.5h54" fill="none" stroke="#fff" stroke-width="2.4" vector-effect="non-scaling-stroke"/></svg>';

  // 正解のほかに、まちがいを2つ選ぶ。近い年のできごとはまぎらわしいので、5年以上はなれたものだけを使う
  function rallyChoices(f) {
    var hi = f.u === '年代' ? 14 : 5;
    var pool = D.RALLY.filter(function (x) { return !x.s && (x.y <= f.y - 5 || x.y >= f.y + hi); });
    var a = shuffle(pool.filter(function (x) { return Math.abs(x.y - f.y) <= 25; }))[0] || shuffle(pool)[0];
    var b = shuffle(pool.filter(function (x) { return x !== a && x.h !== a.h; }))[0];
    return shuffle([f, a, b]);
  }

  START.rally = function () {
    rallyStop(); rl = null;
    gameEl.innerHTML = '<div class="card rally-how"><h2 class="q-text" tabindex="-1">ボールの年のできごとを、3つの中から選びます</h2>' +
      '<ol class="rally-steps"><li>コートの向こうから、年のついたボールが飛んできます。</li>' +
      '<li>その年のできごとを、3つの中から選んで押します。</li>' +
      '<li>正解すると打ち返せて、その歴史のくわしい話が出てきます。</li></ol>' +
      '<p class="note">全' + RL_N + '球。' + D.RALLY.length + 'の歴史の中から、毎回ちがう' + RL_N + '球が、古い年の順に、次々に飛んできます。' +
      'ボールが手前の白い線をこえる前に正解すると2点、こえてからは1点です。輪まで来ると、時間切れです。</p>' +
      '<label class="switch"><input type="checkbox" id="rlSlow"' + (rlSlow ? ' checked' : '') + '> ボールをゆっくりにする</label>' +
      '<div class="btns"><button class="cta" id="rlStart">はじめる</button></div></div>';
    $('#rlStart').addEventListener('click', function () { rlSlow = $('#rlSlow').checked; rallyPlay(); });
    focusTop($('.q-text', gameEl));
  };

  function rallyPlay() {
    rallyStop();
    var n = RL_N;
    // 100個から20個を選ぶ。もとの並びが古い順なので、番号の小さい順に並べれば古い順になる
    var pick = shuffle(D.RALLY.map(function (f, i) { return i; })).slice(0, n).sort(function (a, b) { return a - b; });
    var game = rl = { list: pick.map(function (k) { return { f: D.RALLY[k], ch: null, res: '', pts: 0 }; }),
      i: -1, score: 0, combo: 0, best: 0, over: false, pick: null };
    gameEl.innerHTML =
      '<div class="rl-play" id="rlPlay"><div class="rl-hud"><span>得点 <b id="rlScore">0</b></span><span class="rl-combo" id="rlCombo"></span></div>' +
      '<div class="rl-dots" id="rlDots" aria-hidden="true">' + game.list.map(function () { return '<i></i>'; }).join('') + '</div>' +
      '<div class="rally-court" id="rlCourt" aria-hidden="true">' + COURT_SVG +
      '<span class="rl-ring"></span><span class="rl-msg" id="rlMsg">かまえて…</span></div>' +
      '<p class="rl-q" id="rlQ" aria-live="polite">&nbsp;</p>' +
      '<div class="choices rl-choices" id="rlChoices"></div>' +
      '<div class="rl-fact" id="rlFact"><p class="rl-wait">正解すると、ここにくわしい話が出てきます。</p></div></div>';
    var court = $('#rlCourt'), msg = $('#rlMsg'), fact = $('#rlFact'), dots = $$('#rlDots i'), qEl = $('#rlQ'), chEl = $('#rlChoices');
    var ball = null, lastF = 0;

    function serve() {
      if (game.over) return;
      if (ball && ball.el) ball.el.remove();
      game.i++;
      if (game.i >= n) { rallyFinish(); return; }
      var cur = game.list[game.i], f = cur.f;
      cur.ch = rallyChoices(f);
      qEl.innerHTML = '<b>' + f.y + '</b>' + (f.u || '年') + 'のできごとは、どれ？';
      chEl.innerHTML = cur.ch.map(function (c, k) {
        return '<button type="button" class="choice" data-k="' + k + '"><span class="mk">' + (k + 1) + '</span><span>' + c.h + '</span></button>';
      }).join('');
      msg.className = 'rl-msg'; msg.textContent = '';
      var el = document.createElement('span');
      el.className = 'rl-b';
      el.innerHTML = '<i>' + f.y + (f.u === '年代' ? '年代' : f.u === '年ごろ' ? 'ごろ' : '') + '</i><span class="rl-ball"></span>';
      court.appendChild(el);
      // dur は、輪に着くまでの時間。後ろの球ほど速い
      ball = { el: el, t0: performance.now(), dur: (5200 - 1800 * game.i / (n - 1)) * (rlSlow ? 1.5 : 1), x0: 30 + Math.random() * 40 };
      lastF = ball.t0;
      game.pick = answer;
      cancelAnimationFrame(rlRaf);
      rlRaf = requestAnimationFrame(frame);
    }
    function frame() {
      if (game.over || !ball) return;
      // 画面をはなれるなどして描画が止まっていたら、そのぶん時計も止めておく
      var pn = performance.now();
      if (pn - lastF > 250) ball.t0 += pn - lastF - 16;
      lastF = pn;
      var el = pn - ball.t0, p = el / ball.dur * RL_HIT, cur = game.list[game.i];
      if (!cur.res && el > ball.dur + 120) answer(-1);              // 輪をすぎたら時間切れ
      if (ball.el) {
        if (p > 1.08) { ball.el.remove(); ball.el = null; }
        else {
          ball.el.style.top = (RL_Y0 + (RL_Y1 - RL_Y0) * p) + '%';
          ball.el.style.left = (ball.x0 + (50 - ball.x0) * Math.min(p / RL_HIT, 1)) + '%';
          ball.el.style.setProperty('--s', (0.5 + 0.65 * p).toFixed(3));
        }
      }
      court.classList.toggle('is-near', !cur.res && ball.dur - el < 900);
      if (ball.el) rlRaf = requestAnimationFrame(frame);
    }
    function answer(k) {
      var cur = game.list[game.i];
      if (game.over || !cur || cur.res || !ball) return;
      var f = cur.f, ok = k >= 0 && cur.ch[k] === f;
      var fast = (performance.now() - ball.t0) / ball.dur * RL_HIT <= RL_FAST;
      cur.res = ok ? 'ok' : k < 0 ? 'time' : 'ng';
      cur.pts = ok ? (fast ? 2 : 1) : 0;
      game.pick = null;
      game.score += cur.pts;
      game.combo = ok ? game.combo + 1 : 0;
      if (game.combo > game.best) game.best = game.combo;
      dots[game.i].className = ok ? (fast ? 'ok' : 'ok1') : 'ng';
      $('#rlScore').textContent = game.score;
      $('#rlCombo').textContent = game.combo >= 2 ? game.combo + '連続' : '';
      $$('.choice', chEl).forEach(function (b, j) {
        b.disabled = true;
        var mk = $('.mk', b);
        if (cur.ch[j] === f) { b.classList.add('is-right'); mk.textContent = '○'; }
        else if (j === k) { b.classList.add('is-wrong'); mk.textContent = '×'; }
        else b.classList.add('is-dim');
      });
      msg.className = 'rl-msg'; void msg.offsetWidth;
      msg.textContent = ok ? (fast ? 'ナイス！ ＋2点' : 'ぎりぎり！ ＋1点') : k < 0 ? '時間切れ…' : 'ざんねん…';
      msg.className = 'rl-msg pop ' + (ok ? 'ok' : 'ng');
      fact.className = 'rl-fact'; void fact.offsetWidth;
      fact.className = 'rl-fact ' + (ok ? 'ok' : 'ng');
      fact.innerHTML = '<p class="rl-fh"><b>' + f.y + '</b>' + (f.u || '年') + '<span>' + f.h + '</span></p>' +
        '<p>' + (ok ? f.t : '正解すると、くわしい話が出てきます。') + '</p>';
      if (ball.el) {
        ball.el.classList.add(ok ? 'hit' : 'miss');
        if (ok) {                                    // 正解の球は、向こうへ打ち返す
          var el = ball.el; ball.el = null;
          el.style.top = '-10%';
          setTimeout(function () { el.remove(); }, 450);
        }
      }
      court.classList.remove('is-near');
      rlTimer = setTimeout(serve, ok ? 900 : 1600);   // まちがえたときは、正解を見る間を少し長くとる
    }
    chEl.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-k]');
      if (b && !b.disabled) answer(+b.dataset.k);
    });
    $('#rlPlay').scrollIntoView({ block: 'start' });   // 得点から説明までが1画面におさまるように、上へ寄せる
    rlTimer = setTimeout(serve, 900);
  }

  function rallyFinish() {
    var g = rl;
    rallyStop();
    if (!g || !document.body.contains($('#rlCourt'))) return;
    var hits = g.list.filter(function (c) { return c.res === 'ok'; }).length;
    var review = '<div class="review"><h3>このラリーで出てきた歴史（' + hits + ' / ' + g.list.length + '）</h3>' +
      (g.best >= 2 ? '<p class="rl-best">いちばん長く続いたのは、' + g.best + '連続でした。</p>' : '') +
      '<ul>' + g.list.map(function (c) {
        var head = c.f.y + (c.f.u || '年') + '　' + c.f.h;
        return c.res === 'ok'
          ? '<li><p class="rq">' + head + '</p><p>' + c.f.t + '</p></li>'
          : '<li class="locked"><p class="rq">' + head + '</p><p>正解すると、くわしい話が出てきます。</p></li>';
      }).join('') + '</ul></div>';
    finish('rally', g.score, review, {
      ranks: ['満点', '名ラリー', 'あと一歩', 'これからが楽しみ'],
      msgs: ['すべて、白い線の前で正解でした。おみごとです。', 'よくご存じです。満点まで、あと少しです。', '出てきた歴史を読んでから、もう一度どうぞ。',
        '物語や年表を見てから、もう一度どうぞ。ボールをゆっくりにすることもできます。']
    });
  }

  /* ---- クイズ ---- */
  var QUIZ_LEN = 10, qz;
  START.quiz = function () {
    qz = { i: 0, score: 0, missed: [], qs: shuffle(D.QUIZ).slice(0, QUIZ_LEN).map(function (q) {
      return { q: q.q, right: q.a[0], choices: shuffle(q.a), x: q.x };
    }) };
    quizShow();
  };
  function quizShow() {
    var q = qz.qs[qz.i];
    gameEl.innerHTML = progress(qz.i, QUIZ_LEN) + '<h2 class="q-text" tabindex="-1">' + q.q + '</h2>' +
      '<div class="choices">' + q.choices.map(function (c, i) {
        return '<button class="choice" data-i="' + i + '"><span class="mk">' + 'ABCD'.charAt(i) + '</span><span>' + c + '</span></button>';
      }).join('') + '</div><div id="gAnswer" aria-live="polite"></div>';
    $$('.choice', gameEl).forEach(function (b) { b.addEventListener('click', function () { quizAnswer(+b.dataset.i); }); });
    focusTop($('.q-text', gameEl));
  }
  function quizAnswer(i) {
    var q = qz.qs[qz.i], ok = q.choices[i] === q.right;
    if (ok) qz.score++; else qz.missed.push(q);
    $$('.choice', gameEl).forEach(function (b, n) {
      b.disabled = true;
      var mk = $('.mk', b);
      if (q.choices[n] === q.right) { b.classList.add('is-right'); mk.textContent = '○'; }
      else if (n === i) { b.classList.add('is-wrong'); mk.textContent = '×'; }
      else b.classList.add('is-dim');
    });
    var last = qz.i === QUIZ_LEN - 1;
    $('#gAnswer').innerHTML = '<div class="answer"><p class="verdict ' + (ok ? 'ok' : 'ng') + '">' +
      (ok ? '正解です' : '残念。正解は「' + q.right + '」') + '</p><p>' + q.x + '</p><button class="cta" id="gNext"></button></div>';
    nextButton(last, function () {
      if (!last) { qz.i++; quizShow(); return; }
      var review = qz.missed.length ? '<div class="review"><h3>まちがえた問題</h3><ul>' + qz.missed.map(function (m) {
        return '<li><p class="rq">' + m.q + '</p><p class="ra">' + m.right + '</p><p>' + m.x + '</p></li>';
      }).join('') + '</ul></div>' : '';
      finish('quiz', qz.score, review);
    });
  }

  /* ---- 年代ならべ ---- */
  var ORDER_LEN = 5, og;
  START.order = function () { og = { r: 0, score: 0 }; orderRound(); };
  function orderRound() {
    og.items = shuffle(D.ORDER).slice(0, 4);
    og.pick = [];
    gameEl.innerHTML = progress(og.r, ORDER_LEN) +
      '<h2 class="q-text" tabindex="-1">古いできごとから順に、4つとも押してください。</h2>' +
      '<div class="choices">' + og.items.map(function (it, i) {
        return '<button class="choice" data-i="' + i + '" aria-pressed="false"><span class="mk">・</span><span>' + it.t + '</span></button>';
      }).join('') + '</div>' +
      '<div class="btns two" id="ogBtns"><button class="cta ghost" id="ogClear">やり直す</button><button class="cta" id="ogCheck" disabled>答え合わせ</button></div>' +
      '<div id="gAnswer" aria-live="polite"></div>';
    $$('.choice', gameEl).forEach(function (b) {
      b.addEventListener('click', function () {
        var i = +b.dataset.i, at = og.pick.indexOf(i);
        if (at >= 0) og.pick.splice(at, 1); else og.pick.push(i);
        orderMarks();
      });
    });
    $('#ogClear').addEventListener('click', function () { og.pick = []; orderMarks(); });
    $('#ogCheck').addEventListener('click', orderCheck);
    focusTop($('.q-text', gameEl));
  }
  function orderMarks() {
    $$('.choice', gameEl).forEach(function (b, i) {
      var at = og.pick.indexOf(i);
      b.classList.toggle('is-picked', at >= 0);
      b.setAttribute('aria-pressed', String(at >= 0));
      $('.mk', b).textContent = at >= 0 ? String(at + 1) : '・';
    });
    $('#ogCheck').disabled = og.pick.length < 4;
  }
  function orderCheck() {
    var correct = og.items.slice().sort(function (a, b) { return a.y - b.y; });
    var mine = og.pick.map(function (i) { return og.items[i]; });
    var hits = correct.map(function (it, k) { return mine[k] === it; });
    var ok = hits.every(Boolean);
    if (ok) og.score++;
    $$('.choice', gameEl).forEach(function (b) { b.disabled = true; });
    $('#ogBtns').hidden = true;
    var last = og.r === ORDER_LEN - 1;
    $('#gAnswer').innerHTML = '<div class="answer"><p class="verdict ' + (ok ? 'ok' : 'ng') + '">' +
      (ok ? '正解です' : '残念。正しい順番は、こうです') + '</p><ol class="order-ans">' + correct.map(function (it, k) {
        return '<li><span class="y">' + it.y + '</span><span>' + it.t + '</span><span class="m ' + (hits[k] ? 'ok' : 'ng') + '">' + (hits[k] ? '○' : '×') + '</span></li>';
      }).join('') + '</ol><button class="cta" id="gNext"></button></div>';
    nextButton(last, function () {
      if (last) finish('order', og.score); else { og.r++; orderRound(); }
    });
  }

  /* ---- ヒントで人物当て ---- */
  var WHO_LEN = 5, wg;
  START.who = function () { wg = { r: 0, score: 0, list: shuffle(D.WHO).slice(0, WHO_LEN) }; whoRound(); };
  function whoRound() {
    var p = wg.list[wg.r];
    var others = shuffle(D.WHO.filter(function (x) { return x !== p; })).slice(0, 3);
    wg.names = shuffle([p].concat(others).map(function (x) { return x.n; }));
    wg.shown = 1;
    gameEl.innerHTML = progress(wg.r, WHO_LEN) + '<h2 class="q-text" tabindex="-1">この人は、だれでしょう？</h2>' +
      '<div class="hints" id="wgHints" aria-live="polite"></div><p class="pts" id="wgPts"></p>' +
      '<div class="choices names">' + wg.names.map(function (n, i) {
        return '<button class="choice" data-i="' + i + '"><span>' + n + '</span></button>';
      }).join('') + '</div>' +
      '<div class="btns" id="wgMore"><button class="cta ghost" id="wgHint">次のヒントを見る</button></div>' +
      '<div id="gAnswer" aria-live="polite"></div>';
    whoHints();
    $$('.choice', gameEl).forEach(function (b) { b.addEventListener('click', function () { whoAnswer(+b.dataset.i); }); });
    $('#wgHint').addEventListener('click', function () { wg.shown++; whoHints(); });
    focusTop($('.q-text', gameEl));
  }
  function whoHints() {
    var p = wg.list[wg.r], html = '';
    for (var k = 0; k < wg.shown; k++) html += '<p class="hint"><small>ヒント ' + (k + 1) + '</small>' + p.h[k] + '</p>';
    $('#wgHints').innerHTML = html;
    $('#wgPts').textContent = 'いま当てると ' + (4 - wg.shown) + ' 点です。';
    $('#wgMore').hidden = wg.shown >= 3;
  }
  function whoAnswer(i) {
    var p = wg.list[wg.r], ok = wg.names[i] === p.n, pts = ok ? 4 - wg.shown : 0;
    wg.score += pts;
    wg.shown = 3; whoHints();
    $('#wgPts').hidden = true; $('#wgMore').hidden = true;
    $$('.choice', gameEl).forEach(function (b, n) {
      b.disabled = true;
      if (wg.names[n] === p.n) b.classList.add('is-right');
      else if (n === i) b.classList.add('is-wrong');
      else b.classList.add('is-dim');
    });
    var last = wg.r === WHO_LEN - 1;
    $('#gAnswer').innerHTML = '<div class="answer"><p class="verdict ' + (ok ? 'ok' : 'ng') + '">' +
      (ok ? '正解です（' + pts + ' 点）' : '残念。正解は「' + p.n + '」') + '</p>' +
      '<p>ここまでの合計　' + wg.score + ' 点</p><button class="cta" id="gNext"></button></div>';
    nextButton(last, function () {
      if (last) finish('who', wg.score); else { wg.r++; whoRound(); }
    });
  }

  /* ================= 認定証 ================= */
  RENDER.cert = function () {
    var n = cupCount(), el = $('#certBody');
    if (n < N) {
      el.innerHTML = '<div class="card lock"><div class="emblem">' + A.emblem() + '</div>' +
        '<h3>カップを7つ集めると、作れます</h3><p>いま集めたカップは ' + n + ' / ' + N + ' です。物語を読んで、残りの ' + (N - n) + ' つを集めましょう。</p>' +
        '<div class="btns"><a class="cta" href="#story-' + (firstOpen() + 1) + '">つづきを読む</a></div></div>';
      return;
    }
    el.innerHTML = '<p class="lead" style="margin-top:0">7つのカップがそろいました。名前を入れて、認定証を作りましょう。</p>' +
      '<div class="card form"><label for="certName" style="margin-top:0">認定証に入れる名前（16文字まで）</label>' +
      '<div class="in-row"><input id="certName" type="text" maxlength="16" autocomplete="off" style="font-size:18px"></div>' +
      '<p class="err" id="certErr" role="alert"></p>' +
      '<div class="btns"><button class="cta" id="certGo">認定証を作る</button></div></div><div id="certOut"></div>';
    $('#certName').value = S.name;
    $('#certGo').addEventListener('click', makeCert);
    $('#certName').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') makeCert(); });
    if (S.name) makeCert();
  };

  function makeCert() {
    var name = $('#certName').value.trim().slice(0, 16);
    if (!name) { $('#certErr').textContent = '名前を入れてください。'; return; }
    $('#certErr').textContent = '';
    S.name = name; save();
    var url = drawCert(name);
    var out = $('#certOut');
    out.innerHTML = '<img class="cert-img" alt="">' +
      '<div class="btns"><a class="cta" download="hi-hai-ninteisho.png">画像を保存する</a></div>' +
      '<p class="note">スマホでは、画像を長押しして保存することもできます。これは、このアプリの中の遊びの認定証です。</p>';
    var img = $('img', out);
    img.src = url;
    img.alt = name + ' 殿 HI盃ものしり認定証';
    $('a', out).href = url;
  }

  function drawCert(name) {
    var W = 1200, H = 848;
    var c = document.createElement('canvas'); c.width = W; c.height = H;
    var x = c.getContext('2d');
    x.fillStyle = '#fbf6e6'; x.fillRect(0, 0, W, H);
    x.strokeStyle = '#14402f'; x.lineWidth = 10; x.strokeRect(25, 25, W - 50, H - 50);
    x.strokeStyle = '#a8863a'; x.lineWidth = 3; x.strokeRect(46, 46, W - 92, H - 92);
    x.lineWidth = 1.5; x.strokeRect(58, 58, W - 116, H - 116);
    [[46, 46], [W - 46, 46], [46, H - 46], [W - 46, H - 46]].forEach(function (p) {
      x.fillStyle = '#fbf6e6'; x.beginPath(); x.arc(p[0], p[1], 30, 0, Math.PI * 2); x.fill();
      x.lineWidth = 3; x.beginPath(); x.arc(p[0], p[1], 30, 0, Math.PI * 2); x.stroke();
      x.fillStyle = '#a8863a'; x.beginPath(); x.arc(p[0], p[1], 7, 0, Math.PI * 2); x.fill();
    });

    // カップ
    x.save();
    x.translate(W / 2 - 102, 50); x.scale(1.7, 1.7);
    // 月桂樹（art.js の laurel と同じ並べ方）
    x.fillStyle = '#b08d3c';
    [1, -1].forEach(function (side) {
      for (var i = 0; i < 10; i++) {
        var a = 106 + i * 15;
        [[a, 51.5, a + 56], [a + 6, 40.5, a + 124]].forEach(function (l) {
          var t = l[0] * Math.PI / 180, px = 60 + l[1] * Math.cos(t), py = 60 + l[1] * Math.sin(t), rot = l[2] * Math.PI / 180;
          if (side < 0) { px = 120 - px; rot = Math.PI - rot; }
          x.beginPath(); x.ellipse(px, py, 8.5, 3.3, rot, 0, Math.PI * 2); x.fill();
        });
      }
    });
    x.translate(29, 19); x.scale(62 / 120, 62 / 120);
    var g = x.createLinearGradient(0, 0, 120, 0);
    [[0, '#8e979d'], [0.28, '#f4f6f7'], [0.55, '#b6bdc2'], [0.8, '#eef1f2'], [1, '#8b9399']].forEach(function (s) { g.addColorStop(s[0], s[1]); });
    x.strokeStyle = g; x.lineWidth = 5; x.lineCap = 'round';
    x.stroke(new Path2D('M32 26c-16-2-24 6-22 18 2 13 14 20 27 20'));
    x.stroke(new Path2D('M88 26c16-2 24 6 22 18-2 13-14 20-27 20'));
    x.fillStyle = g;
    x.fill(new Path2D('M28 14h64c0 34-8 60-32 64-24-4-32-30-32-64z'));
    x.fill(new Path2D('M54 78h12v18c0 5 8 8 12 10H42c4-2 12-5 12-10z'));
    x.fillRect(34, 106, 52, 9);
    x.fillStyle = '#2a2420'; x.fillRect(26, 115, 68, 14);
    x.fillStyle = '#4b545a'; x.textAlign = 'center'; x.font = 'italic 19px Georgia, serif'; x.fillText('H.I.', 60, 50);
    x.restore();

    x.textAlign = 'center';
    x.fillStyle = '#14402f';
    x.font = '700 60px ' + SERIF;
    x.fillText('HI盃ものしり認定証', W / 2, 310);

    var size = 54;
    do { x.font = '700 ' + size + 'px ' + SERIF; size -= 2; } while (x.measureText(name + ' 殿').width > 900 && size > 24);
    x.fillStyle = '#1c2a25';
    x.fillText(name + ' 殿', W / 2, 410);
    x.strokeStyle = '#a8863a'; x.lineWidth = 2;
    x.beginPath(); x.moveTo(W / 2 - 300, 432); x.lineTo(W / 2 + 300, 432); x.stroke();

    // 文の切れ目で改行する（言葉の途中で折れないように、行を決めておく）
    x.font = '34px ' + SERIF;
    ['あなたは、HI盃100年のあゆみをたどる', '7つの物語を読み、7つのカップをすべて集めました。', 'その熱意をたたえ、ここに「HI盃ものしり」と認めます。']
      .forEach(function (line, i) { x.fillText(line, W / 2, 500 + i * 58); });

    var d = new Date();
    x.font = '26px ' + SERIF;
    x.fillStyle = '#56635c';
    x.fillText(d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日', W / 2, 712);
    x.fillStyle = '#755a17';
    x.fillText('HI盃の歴史アプリ', W / 2, 756);
    // 朱の印
    x.save();
    x.translate(W - 196, 716); x.rotate(-0.12);
    x.fillStyle = 'rgba(181,83,47,.92)'; x.beginPath(); x.arc(0, 0, 50, 0, Math.PI * 2); x.fill();
    x.strokeStyle = '#fbf6e6'; x.lineWidth = 2; x.beginPath(); x.arc(0, 0, 42, 0, Math.PI * 2); x.stroke();
    x.fillStyle = '#fbf6e6'; x.font = '700 52px ' + SERIF; x.textAlign = 'center'; x.fillText('認', 0, 19);
    x.restore();
    return c.toDataURL('image/png');
  }
  /* ================= しらべる ================= */
  var era = 'all';
  function setEra(id) {
    era = id;
    $$('#eraChips .chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c.dataset.era === id)); });
    renderTimeline();
  }
  $('#eraChips').innerHTML = [{ id: 'all', name: 'すべて' }].concat(D.ERAS).map(function (e) {
    return '<button class="chip" data-era="' + e.id + '" aria-pressed="' + (e.id === 'all') + '">' + e.name + '</button>';
  }).join('');
  $('#eraChips').addEventListener('click', function (ev) { var c = ev.target.closest('.chip'); if (c) setEra(c.dataset.era); });
  $('#keyOnly').addEventListener('change', renderTimeline);
  function renderTimeline() {
    var keyOnly = $('#keyOnly').checked;
    var html = D.ERAS.filter(function (e) { return era === 'all' || e.id === era; }).map(function (e) {
      var items = D.TIMELINE.filter(function (it) { return it.e === e.id && (!keyOnly || it.k); });
      if (!items.length) return '';
      return '<h2 class="era-head"><b>' + e.name + '</b><span class="era-yr">' + e.span + '</span><small>' + e.sub + '</small></h2><ol class="tl">' + items.map(function (it) {
        var yr = '<div class="yr">' + it.y + (it.w ? '<small>' + it.w + '</small>' : '') + '</div>';
        return it.k ? '<li class="key">' + yr + '<h3>' + it.k + '</h3><p>' + it.d + '</p></li>' : '<li>' + yr + '<p>' + it.d + '</p></li>';
      }).join('') + '</ol>';
    }).join('');
    $('#tlBody').innerHTML = html || '<p class="empty">あてはまるできごとがありません。</p>';
  }
  renderTimeline();

  function renderLife(which) {
    $('#lifeList').innerHTML = (which === 'tennis' ? D.TENNIS : D.CAREER).map(function (it) {
      return '<li><div class="yr">' + it.y + '</div><p>' + it.d + '</p></li>';
    }).join('');
    $('#segCareer').setAttribute('aria-selected', String(which !== 'tennis'));
    $('#segTennis').setAttribute('aria-selected', String(which === 'tennis'));
  }
  $('#segCareer').addEventListener('click', function () { renderLife('career'); });
  $('#segTennis').addEventListener('click', function () { renderLife('tennis'); });
  renderLife('career');

  $('#events').innerHTML = D.EVENTS.map(function (e) {
    var steps = '';
    if (e.steps) {
      steps = '<div class="steps" aria-label="名前のうつりかわり">' + e.steps.map(function (s, i) {
        return '<span class="st">' + (i ? '<i aria-hidden="true">›</i>' : '') + '<b' + (i === e.steps.length - 1 ? ' class="now"' : '') + '>' + s + '</b></span>';
      }).join('') + '</div>';
    }
    return '<div class="card event"><div class="since">' + e.y + '<small>' + e.yn + '</small></div><div><h3>' + e.n + '</h3>' +
      (e.s ? '<span class="tag">' + e.s + '</span>' : '') +
      '<dl><div><dt>出る人</dt><dd>' + e.who + '</dd></div><div><dt>贈った方</dt><dd>' + e.cup + '</dd></div></dl>' + steps + '</div></div>';
  }).join('');
  $('#venues').innerHTML = D.VENUES.map(function (v) { return '<li><span class="k">' + v.k + '</span><span>' + v.d + '</span></li>'; }).join('');
  $('#players').innerHTML = D.PLAYERS.map(function (p) {
    return '<li><span class="k">' + p.n + '<small>' + p.c + '</small></span><span>' + p.d + '</span></li>';
  }).join('');

  /* カップごとの歴史 */
  (function () {
    var Y0 = 1916, Y1 = 2026;
    function pct(y) { return Math.round((y - Y0) / (Y1 - Y0) * 1000) / 10; }
    var chart = $('#cupChart');
    chart.style.setProperty('--p0', pct(1943) + '%');
    chart.style.setProperty('--p1', pct(1952) + '%');
    chart.innerHTML = D.CUPS.map(function (c) {
      return '<button type="button" class="g-row" data-cup="' + c.id + '"><span class="g-name">' + c.short + '</span><span class="g-track">' +
        c.bars.map(function (b) {
          return '<i' + (b.k ? ' class="' + b.k + '"' : '') + ' style="left:' + pct(b.from) + '%;width:' + (Math.round((pct(b.to || Y1) - pct(b.from)) * 10) / 10) + '%"></i>';
        }).join('') + '</span></button>';
    }).join('') +
      '<div class="g-axis" aria-hidden="true"><span></span><div><span>1916</span><span class="mid" style="left:' + pct(1952) + '%">1952</span><span class="end">2026</span></div></div>' +
      '<p class="g-legend"><span><i class="lg-cup"></i>カップ</span><span><i class="lg-flag"></i>優勝旗</span><span><i class="lg-pause"></i>大会の中断（1943〜51年）</span></p>';

    $('#cupList').innerHTML = D.CUPS.map(function (c, i) {
      return '<details class="cup-card" id="cup-' + c.id + '"' + (i ? '' : ' open') + '><summary><span class="cup-ic">' + A.trophy(c.art) + '</span>' +
        '<span><span class="cn">' + c.n + '</span><span class="cs">' + c.sub + '</span></span>' +
        '<span class="cup-yr">' + c.y + '<small>' + c.yn + '</small></span><span class="chev" aria-hidden="true">›</span></summary>' +
        '<div class="cup-body"><p class="cup-lead">' + c.lead + '</p>' +
        '<dl class="cup-meta"><div><dt>種目</dt><dd>' + c.ev + '</dd></div><div><dt>贈った方</dt><dd>' + c.by + '</dd></div></dl>' +
        '<ol class="tl">' + c.h.map(function (e) { return '<li><p class="yr">' + e.y + '</p><h3>' + e.h + '</h3><p>' + e.t + '</p></li>'; }).join('') + '</ol>' +
        '<p class="cup-now"><b>いま</b>' + c.now + '</p></div></details>';
    }).join('');

    chart.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-cup]');
      if (!b) return;
      var d = document.getElementById('cup-' + b.dataset.cup);
      d.open = true;
      d.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    });
  })();

  var SUBS = { timeline: 'refTimeline', person: 'refPerson', event: 'refEvent', cups: 'refCups' };
  RENDER.ref = function (arg, opts) {
    var sub = SUBS[arg] ? arg : 'timeline';
    Object.keys(SUBS).forEach(function (k) { document.getElementById(SUBS[k]).hidden = k !== sub; });
    $$('#view-ref .seg a').forEach(function (a) {
      if (a.dataset.sub === sub) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    if (opts.era) setEra(opts.era);
    // 「話のタネ」などから、たたんであるカップへ直接来たときは開いておく
    var det = opts.sec ? document.getElementById(opts.sec) : null;
    if (det && det.tagName === 'DETAILS') det.open = true;
  };

  /* ================= はじめの表示 ================= */
  $('#heroEmblem').innerHTML = A.emblem();
  $('#refTiles').innerHTML =
    '<a class="tile" href="#ref-cups">' + A.icon('cup') + '<span><b>カップの歴史</b><span class="d">7つの種目のカップと優勝旗を、1つずつたどれます。</span></span><span class="go" aria-hidden="true">›</span></a>' +
    '<a class="tile" href="#ref-timeline">' + A.icon('year', 'gold') + '<span><b>年表</b><span class="d">1911年から2026年までのできごとを、時代ごとに見られます。</span></span><span class="go" aria-hidden="true">›</span></a>';
  route();
})();

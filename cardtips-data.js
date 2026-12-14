/* カード の 裏 の 追加 説明（v84）
   📖 文法 ミニ 解説：文 の 中 の 文法 の 型 を 見つけて、タップ で 開く 短い 説明（最大 2つ）→ 文法 ページ へ
   🔄 言いかえ・反対：文 の 中 の ことば ごと に、代わり に 使える ことば と 反対 の ことば。タップ で 入れかえた 文 を 見せて 読み上げ
   読み込み：common.js の あと（CJ.esc・CJ.t・CJ.speak を 使う） */
(function () {
  "use strict";
  /* 📖 [id, かな（スペース なし）で さがす 正規表現, 見出し, 説明（英語）, 文法 ページ の id, 見出し（日本語）, 説明（日本語）] */
  const GRAMMAR_RULES = [
    ['temoii', /[てで]も?いい(です)?か?[？?]/, '〜てもいい？ = May I…?', 'て-form + もいい？ asks for permission. Polite: 〜てもいいですか？', 'te', '〜ても いい？ ＝ 〜して いい？', 'て の かたち ＋ も いい？ で きょか を きく。ていねい：〜ても いい です か？'],
    ['tekureru', /[てで](くれ(る|ない|ます)|もらえ)/, '〜てくれる？ = Could you…?', 'て-form + くれる？ asks someone to do something for you. くれない？ is softer. Polite: 〜てもらえますか？', 'te', '〜て くれる？ ＝ おねがい', 'て の かたち ＋ くれる？ で たのむ。くれない？ は もっと やわらかい。'],
    ['tekudasai', /[てで]ください/, '〜てください = Please do…', 'て-form + ください is a polite request. To friends just 〜て.', 'te', '〜て ください ＝ ていねい な おねがい', 'ともだち には 〜て だけ で OK。'],
    ['tai', /[いきしちにひみりぎびえけせてねへめれげべ]たい(?!へん|せつ|けん|ふう|かい)/, '〜たい = want to', 'Verb stem + たい = I want to… With な (〜たいな) it sounds like a soft wish.', 'want', '〜たい ＝ 〜したい', 'どうし ＋ たい。な を つける と やわらかい ねがい。'],
    ['masenka', /ません?か[？?]/, '〜ませんか？ = Would you like to…?', 'A polite invitation. Casual: 〜ない？', 'lets', '〜ません か？ ＝ ていねい な さそい', 'ふつう：〜ない？'],
    ['naiInvite', /[あかがさたなばまらわ]ない[？?]/, '〜ない？ = Want to…?', 'Asking with a negative is a soft, casual invitation — easy to say no.', 'lets', '〜ない？ ＝ やわらかい さそい', 'ひてい で きく と、ことわりやすい やさしい さそい に なる。'],
    ['lets', /ましょう/, "〜よう／〜ましょう = Let's…", "Volitional form = let's. Polite: 〜ましょう.", 'lets', '〜よう・〜ましょう ＝ さそう', 'いこう！ ＝ いきましょう！（ていねい）'],
    ['teiru', /[てで](る|いる|います|た)(?![いら])/, '〜てる = doing / state', 'て-form + いる (spoken: てる) = doing now, or a state that continues.', 'teiru', '〜て いる・〜てる', 'いま して いる こと、または つづいて いる じょうたい。'],
    ['exp', /[ただ]こと(が)?(ある|あります|ない)/, '〜たことある = have done (ever)', 'Past + ことがある = have you ever / I have…', 'exp', '〜た こと が ある', 'いま まで に した こと が ある か。'],
    ['plan', /つもり/, '〜つもり = plan to', 'Your intention or plan. Softer than a fixed schedule (よてい).', 'plan', '〜つもり ＝ よてい・きもち', 'じぶん の けいかく。かわる こと も ある。'],
    ['kara', /((だ|です|ます|[いた])から|[ないただ]ので)/, '〜から／〜ので = because', 'Reason + から (casual) / ので (softer, polite). The reason comes first.', 'kara', '〜から・〜ので ＝ りゆう', 'りゆう が さき。ので は やわらかい。'],
    ['kedo', /けど|けれど/, '〜けど = but', 'けど = but (soft, spoken). Often used to soften what comes next.', 'kedo', '〜けど ＝ でも', 'はなし ことば の「でも」。やわらかく する。'],
    ['tara', /[っいきしちにひみりえけせてねめれ][ただ]ら/, '〜たら = if / when', 'Past + ら = if… / when… happens.', 'tara', '〜たら ＝ もし・〜した とき', 'かこ ＋ ら。'],
    ['omou', /とおも(う|います|って)/, '〜とおもう = I think', 'Plain sentence + とおもう = I think (that)…', 'omou', '〜と おもう', 'ふつう の ぶん ＋ と おもう。'],
    ['comp', /のほうが|より/, '〜のほうが = more (comparing)', 'A より B のほうが… = B is more… than A.', 'comp', '〜の ほう が ＝ くらべる', 'A より B の ほう が 〜。'],
    ['sugi', /すぎ/, '〜すぎ = too…', 'Stem + すぎる = too much. 〜すぎ！ alone is a casual reaction.', '', '〜すぎ ＝ 〜しすぎ', 'ふつう より おおすぎ。'],
    ['kana', /かな[？?。〜]?$|かなー/, '〜かな = I wonder', 'かな at the end = I wonder… / maybe. Soft and unsure.', '', '〜かな ＝ 〜だろう か', 'ぶん の おわり の かな ＝ ひとりごと・はっきり しない。'],
    ['chau', /(ちゃう|ちゃった|じゃう|じゃった)/, '〜ちゃう = end up / go ahead', 'Spoken form of 〜てしまう: did it completely, or (didn\'t mean to). Also playful: 〜ちゃう？', '', '〜ちゃう ＝ 〜して しまう', 'はなし ことば。ぜんぶ した、または つい して しまった。'],
    ['nakya', /なきゃ|なくちゃ/, '〜なきゃ = I have to', 'Spoken form of 〜なければ(いけない) = must.', '', '〜なきゃ ＝ 〜しないと', 'はなし ことば の「〜しなければ いけない」。']
  ];
  function grammarFor(kanaList) {
    const txt = kanaList.filter(Boolean).map(s => String(s).replace(/[\s、。]/g, '')), out = [];
    GRAMMAR_RULES.forEach(r => { if (out.length < 2 && txt.some(s => r[1].test(s)) && !out.some(o => o[4] && o[4] === r[4])) out.push(r); });
    return out;
  }
  function grammarHtml(x) {
    if (!window.CJ) return '';
    const esc = CJ.esc, ja = CJ.getLang && CJ.getLang() === 'ja', rs = grammarFor([x.c && x.c[0], x.p && x.p[0]]);
    if (!rs.length) return '';
    return '<div class="ct-box">' + rs.map(r => '<details class="ct-gr"><summary>📖 ' + esc(ja ? r[5] : r[2]) + '</summary><div class="ct-body">' + esc(ja ? r[6] : r[3]) +
      (r[4] ? ' <a href="grammar.html?g=' + r[4] + '">' + esc(CJ.t('ct.more')) + ' →</a>' : '') + '</div></details>').join('') + '</div>';
  }

  /* 🔄 言いかえ・反対：キー = 文 の 中 の ことば（スペース で 区切った かな）。a = 代わり に 使える、o = 反対、t = ひとこと */
  const SWAP = {
    'すごく': { a: [['とても', 'very (polite / written)'], ['めっちゃ', 'super (casual)']], t: 'とても is safe everywhere; めっちゃ is for friends.' },
    'とても': { a: [['すごく', 'very (spoken)'], ['めっちゃ', 'super (casual)']] },
    'めっちゃ': { a: [['すごく', 'very'], ['とても', 'very (polite)']] },
    'ちょっと': { a: [['すこし', 'a little (a bit more proper)']], o: [['すごく', 'very']] },
    'すこし': { a: [['ちょっと', 'a little (spoken)']], o: [['たくさん', 'a lot']] },
    'おいしい': { a: [['うまい', 'tasty (casual, rough)']], o: [['まずい', 'tastes bad']] },
    'さむい': { o: [['あつい', 'hot (weather)']] },
    'あつい': { o: [['さむい', 'cold (weather)']] },
    'つめたい': { o: [['あたたかい', 'warm']] },
    'たのしい': { a: [['おもしろい', 'interesting / funny']], o: [['つまらない', 'boring']] },
    'たのしかった': { a: [['よかった', 'it was good']], o: [['つまらなかった', 'it was boring']] },
    'おもしろい': { a: [['たのしい', 'fun']], o: [['つまらない', 'boring']] },
    'すき': { a: [['だいすき', 'love']], o: [['きらい', 'hate (strong)'], ['にがて', 'not my thing (soft)']] },
    'だいすき': { a: [['すき', 'like']], o: [['だいきらい', 'really hate']] },
    'いい': { a: [['よさそう', 'looks good']], o: [['わるい', 'bad']] },
    'おおきい': { o: [['ちいさい', 'small']] },
    'ちいさい': { o: [['おおきい', 'big']] },
    'たかい': { o: [['やすい', 'cheap'], ['ひくい', 'low']] },
    'やすい': { o: [['たかい', 'expensive']] },
    'はやい': { o: [['おそい', 'slow / late']] },
    'はやく': { o: [['ゆっくり', 'slowly']] },
    'あたらしい': { o: [['ふるい', 'old (things)']] },
    'きれい': { a: [['すてき', 'lovely']], o: [['きたない', 'dirty']] },
    'しずか': { o: [['にぎやか', 'lively'], ['うるさい', 'noisy']] },
    'ちかい': { o: [['とおい', 'far']] },
    'ちかく': { o: [['とおく', 'far away']] },
    'いそがしい': { o: [['ひま', 'free (not busy)']] },
    'ひま': { a: [['あいてる', 'free (schedule)']], o: [['いそがしい', 'busy']] },
    'うれしい': { o: [['かなしい', 'sad']] },
    'げんき': { o: [['つかれてる', 'tired']] },
    'あさ': { o: [['よる', 'night']] },
    'よる': { o: [['あさ', 'morning']] },
    'きょう': { a: [['あした', 'tomorrow'], ['こんど', 'next time']] },
    'あした': { a: [['きょう', 'today'], ['あさって', 'the day after tomorrow']], o: [['きのう', 'yesterday']] },
    'きのう': { a: [['おととい', 'the day before yesterday']], o: [['あした', 'tomorrow']] },
    'いま': { a: [['あとで', 'later']] },
    'ごはん': { a: [['ランチ', 'lunch'], ['ばんごはん', 'dinner']] },
    'カフェ': { a: [['きっさてん', 'old-style café'], ['レストラン', 'restaurant']] },
    'ラーメン': { a: [['うどん', 'udon'], ['すし', 'sushi'], ['カレー', 'curry']] },
    'いく': { a: [['くる', 'come']], o: [['かえる', 'go home']] },
    'いこう': { a: [['かえろう', "let's go home"]] },
    'くる': { o: [['いく', 'go']] },
    'ある': { o: [['ない', 'there isn\'t']] },
    'ない': { o: [['ある', 'there is']] },
    'わかる': { o: [['わからない', "don't understand"]] },
    'わかった': { a: [['りょうかい', 'roger (casual)']] },
    'あける': { o: [['しめる', 'close']] },
    'つける': { o: [['けす', 'turn off']] },
    'はじまる': { o: [['おわる', 'end']] },
    'かう': { o: [['うる', 'sell']] },
    'みる': { a: [['ながめる', 'gaze at (views)']] },
    'ほんと': { a: [['マジ', 'for real (slang)']] },
    'ともだち': { a: [['なかま', 'buddies, team'], ['しんゆう', 'best friend']] },
    'たくさん': { a: [['いっぱい', 'lots (casual)']], o: [['すこし', 'a little']] },
    'いっぱい': { a: [['たくさん', 'a lot']], o: [['ちょっと', 'a little']] },
    'みんな': { a: [['みなさん', 'everyone (polite)']] },
    'あとで': { o: [['いま', 'now']] },
    'まえ': { o: [['あと', 'after']] },
    'うえ': { o: [['した', 'below']] },
    'みぎ': { o: [['ひだり', 'left']] },
    'ひだり': { o: [['みぎ', 'right']] },
    'あまい': { o: [['からい', 'spicy'], ['にがい', 'bitter']] },
    'からい': { o: [['あまい', 'sweet']] },
    'ながい': { o: [['みじかい', 'short']] },
    'おもい': { o: [['かるい', 'light']] },
    'むずかしい': { a: [['たいへん', 'hard, tough']], o: [['かんたん', 'easy']] },
    'かんたん': { o: [['むずかしい', 'difficult']] },
    'だいじょうぶ': { a: [['へいき', 'fine (casual)']] }
  };
  // 文 の ことば（スペース 区切り）から 見つける（最大 3つ）
  function swapFor(kana) {
    const toks = String(kana || '').split(/\s+/), out = [];
    toks.forEach((w, i) => { const core = w.replace(/[？?！!。、〜ー…]+$/, ''); if (out.length < 3 && SWAP[core] && !out.some(o => o.w === core)) out.push({ w: core, i, e: SWAP[core] }); });
    return out;
  }
  function swapHtml(x, f) {
    if (!window.CJ) return '';
    const esc = CJ.esc, form = f || x.c, hits = swapFor(form[0]);
    if (!hits.length) return '';
    const chip = (h, y, kind) => '<button type="button" class="ct-chip ' + kind + '" data-swap="' + esc(form[0]) + '" data-sw-w="' + esc(h.w) + '" data-sw-to="' + esc(y[0]) + '">' + (kind === 'opp' ? '↔ ' : '≈ ') + esc(y[0]) + ' <small>' + esc(y[1]) + '</small></button>';
    return '<div class="ct-box ct-swap"><div class="ct-h">🔄 ' + esc(CJ.t('ct.swap')) + '</div>' + hits.map(h =>
      '<div class="ct-row"><b class="ja">' + esc(h.w) + '</b> ' + (h.e.a || []).map(y => chip(h, y, 'alt')).join('') + (h.e.o || []).map(y => chip(h, y, 'opp')).join('') +
      (h.e.t ? '<div class="muted" style="font-size:0.75rem;">' + esc(h.e.t) + '</div>' : '') + '</div>').join('') + '<div class="ct-out ja"></div></div>';
  }
  // チップ を タップ → 入れかえた 文 を 出して 読み上げ（どの ページ でも 使える）
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-swap]'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const toks = b.dataset.swap.split(/\s+/), w = b.dataset.swW, to = b.dataset.swTo;
    const out = toks.map(tk => tk.replace(/[？?！!。、〜ー…]+$/, '') === w ? to + tk.slice(w.length) : tk).join(' ');
    const box = b.closest('.ct-swap'), o = box && box.querySelector('.ct-out');
    if (o) o.innerHTML = '→ ' + CJ.esc(out) + ' <button type="button" class="tiny-btn" data-say="' + CJ.esc(out) + '">🔊</button>';
    CJ.speak(out);
  }, true);

  window.CJ_TIPS = { GRAMMAR_RULES, grammarFor, grammarHtml, SWAP, swapFor, swapHtml };
})();

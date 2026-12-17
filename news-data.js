/* 🆕 おしらせ（news.html と ホーム の おしらせ）v99
   あたらしい もの を いちばん 上 に 足す。id は 毎回 ちがう もの（バージョン）。
   ホーム は「まだ 見て いない いちばん 新しい id」が あれば おしらせ を 出す（localStorage 'cj_news_seen'。端末 ごと・バックアップ 対象外）
   アプリ を つかう ひと が 読む もの なので、かんり 向け の こと（録音 など）は 書かない */
(function () {
  window.CJ_NEWS = [
    { id: 'v110', d: [2026, 12, 17], icon: '🗺️', link: 'practice.html',
      title: 'Today\'s path + a new card screen', titleJa: 'きょう の みちのり と あたらしい カード の がめん',
      text: 'Home and Today\'s practice now show your day as a little path: ☀️ Lunch → 🌙 Night → 🏁 Goal. The next one is big and pink — tap it to start. While you practice, the screen only shows ✕ and a progress bar, and after ⭕ or ❌ Fuu pops up from the bottom (with confetti when you say it!). Tap "Next card" when you\'re ready.',
      textJa: 'ホーム と きょう の れんしゅう に、 1にち の ながれ が みち の よう に でる よう に なりました：☀️ ひる → 🌙 よる → 🏁 ゴール。 つぎ に やる もの が おおきい ピンク の まる です。 れんしゅう ちゅう は ✕ と すすみぐあい だけ に なって、 ⭕ か ❌ を おす と、 {下|した} から ふぅ が でて きます（いえた とき は かみふぶき も！）。「つぎ の カード へ」で すすみます。' },
    { id: 'v109', d: [2026, 12, 17], icon: '🌼', link: 'index.html',
      title: 'Meet Fuu, your little flower friend', titleJa: 'ふぅ が きました',
      text: 'Fuu says hello on the home screen and cheers when you say a card, get a quiz right, or finish a set. If you miss one, Fuu just says "Daijoubu!" — no pressure. (If your phone is set to reduce motion, Fuu stays still.)',
      textJa: 'ホーム で ふぅ が あいさつ して、 カード が いえた とき や クイズ で せいかい した とき、 セット が おわった とき に おいわい します。 まちがえて も「だいじょうぶ！」と いう だけ です。' },
    { id: 'v106', d: [2026, 12, 17], icon: '🔍', link: 'practice.html',
      title: 'Cards: "🔍 More" section', titleJa: 'カード の「🔍 くわしく」',
      text: 'After you see the answer in Today\'s practice, "🔍 More" groups everything in one place: 🎨 nuance, 🔄 other ways to say it, 📖 grammar, and the new 🔁 pattern — the same sentence shape with other words, so you can reuse it.',
      textJa: 'きょう の れんしゅう で こたえ を みた あと、「🔍 くわしく」に ニュアンス・いいかえ・ぶんぽう と、 あたらしい「🔁 かた（いれかえ）」が まとまりました。 おなじ かたち で ことば を かえた れい を きいて、 じぶん でも つかえる よう に なります。' },
    { id: 'v103', d: [2026, 12, 17], icon: '🍵', link: 'index.html',
      title: 'Today\'s 1-minute culture', titleJa: 'きょう の 1ぷん カルチャー',
      text: 'The home screen now shows one short culture topic a day — just read the one-line idea, and tap "Read more" if you\'re curious. Every topic in "Japan: why is it like this?" also starts with a 💡 one-line summary.',
      textJa: 'ホーム に まいにち 1つ、 にほん の ぶんか の みじかい しょうかい が でる よう に なりました。 1ぎょう よむ だけ で OK。 きに なったら「くわしく みる」へ。「にほん の なぜ」の こうもく にも、 いちばん うえ に 💡 1ぎょう の まとめ が つきました。' },
    { id: 'v102', d: [2026, 12, 17], icon: '🗝️', link: 'manners.html#words',
      title: 'New tab: "Words" only Japanese has', titleJa: 'あたらしい タブ「ことば」',
      text: '"Japan: why is it like this?" has a new tab with 14 Japanese words that are hard to translate — komorebi, tsundoku, otsukaresama, wabi-sabi, kintsugi, ibasho, koi no yokan and more. Each one has its meaning, why it\'s so Japanese, and an example you can listen to.',
      textJa: '「にほん の なぜ」に、 えいご に やくしにくい にほんご を 14こ あつめた タブ が できました：こもれび、 つんどく、 おつかれさま、 わびさび、 きんつぎ、 いばしょ、 こい の よかん など。 いみ、 にほんご らしい ところ、 きける れいぶん つき です。' },
    { id: 'v101', d: [2026, 12, 17], icon: '💗', link: 'manners.html#values',
      title: 'New tab: "What matters" + tap words', titleJa: 'あたらしい タブ「だいじ な こと」と ことば の タップ',
      text: '"Japan: why is it like this?" has a new first tab: 5 things Japanese people value deep down, with everyday examples. In Japanese, you can now tap any word in the explanations to see its meaning. In English mode, tap "🇯🇵 日本語 で 読む" to read the Japanese version.',
      textJa: '「にほん の なぜ」に あたらしい タブ が できました：にほんじん が こころ の {奥|おく} で だいじ に して いる 5つ の こと と、 まいにち の れい。 にほんご の せつめい は、 ことば を タップ する と いみ が でます。 えいご の がめん では「🇯🇵 日本語 で 読む」で にほんご に できます。' },
    { id: 'v100', d: [2026, 12, 17], icon: '漢', link: 'settings.html',
      title: 'More kanji in kanji mode', titleJa: '漢字 モード の 漢字 が {増|ふ}えました',
      text: 'In kanji mode (🌐 漢), many words that stayed in hiragana are now shown in kanji with readings — about 470 more words. The home screen also looks calmer.',
      textJa: 'かんじ モード（🌐 漢）で ひらがな の まま だった ことば が、 かんじ（よみ つき）で でる よう に なりました（やく 470 {語|ご}）。 ホーム の {見|み}た{目|め} も すっきり しました。' },
    { id: 'v99', d: [2026, 12, 17], icon: '🎌', link: 'manners.html',
      title: 'New page: "Japan: why is it like this?"', titleJa: 'あたらしい ページ：「にほん の なぜ」',
      text: 'Why are people in Japan so polite? Why is it so safe? What\'s hard about it? And why do people slurp noodles? Four tabs — Manners, Safety, Two sides and Surprises — explain the reasons, with comparisons to other countries and key words you can listen to. You\'ll find it in the menu under "Japan & culture".',
      textJa: 'にほん の ひと は どうして れいぎ ただしい の？ どうして あんぜん なの？ たいへん な ところ は？ どうして めん を すする の？ 「マナー」「あんぜん」「ひかり と {影|かげ}」「びっくり」の 4つ の タブ で、 がいこく と くらべ ながら りゆう を せつめい します。 キーワード も きけます。 メニュー の「にほん・ぶんか」に あります。' },
    { id: 'v98', d: [2026, 12, 17], icon: '📜', link: 'read.html',
      title: 'New N4 / N3 conversations', titleJa: 'N4・N3 の あたらしい かいわ',
      text: 'Read aloud has 4 new conversations: planning a trip, booking a table, running late, and plans after graduation. Long listening has 2 new stories: cooking for the first time, and moving to a new place.',
      textJa: '「こえ に だして よむ」に あたらしい かいわ が 4つ：りょこう の けいかく、 おみせ の よやく、 おくれる とき、 そつぎょう の あと。 「ちょうぶん リスニング」にも 2つ：はじめて の りょうり、 ひっこし。' },
    { id: 'v97', d: [2026, 12, 16], icon: '📚', link: 'cards.html',
      title: 'Level marks everywhere', titleJa: 'レベル の しるし',
      text: 'Scene cards, read-aloud conversations and long listening now show N5 / N4 / N3. If you choose a level, things at your level come first — nothing is hidden.',
      textJa: 'ばめん カード、 よむ かいわ、 ちょうぶん リスニング に N5・N4・N3 の しるし が つきました。 レベル を えらぶ と、 その レベル の もの が さき に でます（かくれる もの は ありません）。' }
  ];
})();

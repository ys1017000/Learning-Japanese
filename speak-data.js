/* 🗣️ スピーキング の ユニット（v127）：場面 ごと に「まねして 言う → 英語 を 見て 言う → ていねい ⇔ ふつう」
   1行 =「ていねい / ふつう / 英語」。ふつう が「=」なら ていねい と おなじ（店員さん に 言う 文 など。言いかえ は しない）
   ・文 は ことば の かたまり を スペース で 区切る。漢字 は {漢字|よみ}
   ・きろく は cj_data.course['sp:s1.l1'] = { s: ★, d: 日付 }（コース と おなじ 入れもの。キー の 先頭 が sp:）
   ・ユニット・レッスン の id は かえない（記録 が つながらなく なる） */
(function () {
  const S = s => s.trim().split('\n').map(line => {
    const a = line.split(' / ').map(x => x.trim());
    return { p: a[0], c: a[1] === '=' ? null : a[1], en: a.slice(2).join(' / ') };
  });
  const U = (id, icon, t, tJa, d, dJa, lessons) => ({ id, icon, t, tJa, d, dJa, lv: 'n5', lessons });
  const L = (id, ic, t, tJa, lines) => ({ id, ic, t, tJa, s: S(lines) });

  const UNITS = [
    U('s1', '🙋', 'Greetings', 'あいさつ', 'Hello, thank you, sorry, see you.', 'こんにちは・ありがとう・ごめん・またね。', [
      L('l1', '👋', 'Hello', 'こんにちは', `
おはよう ございます / おはよう / Good morning.
お{元気|げんき} です か / {元気|げんき}？ / How are you?
はい、{元気|げんき} です / うん、{元気|げんき} だよ / Yes, I'm fine.
{最近|さいきん} どう です か / {最近|さいきん} どう？ / How have you been lately?
{久|ひさ}しぶり です ね / {久|ひさ}しぶり！ / Long time no see.`),
      L('l2', '🙏', 'Thanks & sorry', 'ありがとう・ごめん', `
ありがとう ございます / ありがとう / Thank you.
{手伝|てつだ}って くれて ありがとう ございます / {手伝|てつだ}って くれて ありがとう / Thanks for helping me.
すみません、{遅|おく}れました / ごめん、{遅|おく}れた / Sorry, I'm late.
{大丈夫|だいじょうぶ} です / {大丈夫|だいじょうぶ} だよ / It's okay.
{本当|ほんとう}に すみません でした / ほんと ごめんね / I'm really sorry.`),
      L('l3', '🌙', 'See you', 'またね', `
では、また {明日|あした} / じゃあ、また {明日|あした} ね / See you tomorrow.
お{疲|つか}れさま です / お{疲|つか}れ / Good work today.
お{先|さき}に {失礼|しつれい}します / {先|さき}に {帰|かえ}る ね / I'm leaving first.
{気|き}を つけて {帰|かえ}って ください / {気|き}を つけて {帰|かえ}って ね / Get home safely.
おやすみなさい / おやすみ / Good night.`)
    ]),
    U('s2', '🧑', 'About me', 'じこしょうかい', 'Your name, where you are from, what you do and like.', 'なまえ・くに・しごと・すき な こと。', [
      L('l1', '🪪', 'Name & country', 'なまえ と くに', `
はじめまして、アンナ です / はじめまして、アンナ だよ / Nice to meet you, I'm Anna.
ドイツ から {来|き}ました / ドイツ から {来|き}た よ / I'm from Germany.
よろしく おねがいします / よろしく ね / Nice to meet you.
お{名前|なまえ} は {何|なん} です か / {名前|なまえ} {何|なん}て いう の？ / What's your name?
どこ から {来|き}ました か / どこ から {来|き}た の？ / Where are you from?`),
      L('l2', '🎓', 'Study & work', 'べんきょう と しごと', `
{学生|がくせい} です / {学生|がくせい} だよ / I'm a student.
{日本語|にほんご} を {勉強|べんきょう}して います / {日本語|にほんご} {勉強|べんきょう}してる / I'm studying Japanese.
{英語|えいご} の {先生|せんせい} に なりたい です / {英語|えいご} の {先生|せんせい} に なりたい / I want to be an English teacher.
お{仕事|しごと} は {何|なん} です か / {仕事|しごと} {何|なに} してる の？ / What do you do for work?
{東京|とうきょう} に {住|す}んで います / {東京|とうきょう} に {住|す}んでる / I live in Tokyo.`),
      L('l3', '💚', 'What I like', 'すき な こと', `
{趣味|しゅみ} は キャンプ です / {趣味|しゅみ} は キャンプ だよ / My hobby is camping.
{抹茶|まっちゃ} が {大好|だいす}き です / {抹茶|まっちゃ} {大好|だいす}き / I love matcha.
ホラー {映画|えいが} を よく {見|み}ます / ホラー {映画|えいが} よく {見|み}る / I often watch horror movies.
{日本|にほん} の {何|なに} が {好|す}き です か / {日本|にほん} の {何|なに} が {好|す}き？ / What do you like about Japan?
{週末|しゅうまつ} は {何|なに} を します か / {週末|しゅうまつ} {何|なに} する？ / What do you do on weekends?`)
    ]),
    U('s3', '☕', 'At a café', 'カフェ', 'Order a drink and talk with a friend.', 'のみもの を ちゅうもん して、ともだち と はなす。', [
      L('l1', '🧾', 'Ordering', 'ちゅうもん', `
{抹茶|まっちゃ} ラテ を ひとつ ください / = / One matcha latte, please.
ホット で おねがいします / = / Hot, please.
{店内|てんない} で {飲|の}みます / = / I'll drink it here.
テイクアウト で おねがいします / = / To go, please.
カード で {払|はら}えます か / = / Can I pay by card?`),
      L('l2', '🍰', 'With a friend', 'ともだち と', `
{何|なに} に します か / {何|なに} に する？ / What will you have?
{私|わたし} は コーヒー に します / {私|わたし} は コーヒー に する / I'll have coffee.
この ケーキ、おいしそう です ね / この ケーキ、おいしそう だね / This cake looks good.
{半分|はんぶん}こ しません か / {半分|はんぶん}こ しない？ / Want to share it?
ここ、すごく おしゃれ です ね / ここ、すごく おしゃれ だね / This place is really stylish.`),
      L('l3', '😋', 'How is it?', 'あじ', `
おいしい です / おいしい！ / It's delicious.
ちょっと {甘|あま}い です / ちょっと {甘|あま}い / It's a little sweet.
{苦|にが}くない です / {苦|にが}くない / It's not bitter.
もう {一杯|いっぱい} {飲|の}みたい です / もう {一杯|いっぱい} {飲|の}みたい / I want another cup.
また {来|き}たい です ね / また {来|き}たい ね / I want to come again.`)
    ]),
    U('s4', '🍜', 'Eating out', 'ごはん', 'At a restaurant, and talking about food.', 'レストラン と たべもの の はなし。', [
      L('l1', '🍽️', 'At a restaurant', 'レストラン', `
{二人|ふたり} です / = / Two people.
メニュー を ください / = / The menu, please.
おすすめ は {何|なん} です か / = / What do you recommend?
これ を ふたつ ください / = / Two of these, please.
お{会計|かいけい} を おねがいします / = / The check, please.`),
      L('l2', '🤤', 'What to eat?', 'なに たべる？', `
お{腹|なか} が すきました / お{腹|なか} すいた / I'm hungry.
{何|なに} が {食|た}べたい です か / {何|なに} {食|た}べたい？ / What do you want to eat?
{焼肉|やきにく} は どう です か / {焼肉|やきにく} は どう？ / How about yakiniku?
{辛|から}い もの は {苦手|にがて} です / {辛|から}い の は {苦手|にがて} / I'm not good with spicy food.
イタリアン が {食|た}べたい です / イタリアン が {食|た}べたい な / I want Italian food.`),
      L('l3', '🙏', 'Before & after', 'たべる まえ・あと', `
いただきます / = / (said before eating)
ごちそうさま でした / ごちそうさま / Thank you for the meal.
お{腹|なか} いっぱい です / お{腹|なか} いっぱい / I'm full.
すごく おいしかった です / すごく おいしかった / It was really good.
{今日|きょう} は {私|わたし} が {払|はら}います / {今日|きょう} は {私|わたし} が {払|はら}う ね / I'll pay today.`)
    ]),
    U('s5', '🛍️', 'Shopping', 'かいもの', 'Ask the price, try things on, pay.', 'ねだん を きく・きて みる・はらう。', [
      L('l1', '🏷️', 'In a shop', 'おみせ で', `
これ は いくら です か / = / How much is this?
{見|み}て いる だけ です / = / I'm just looking.
{試着|しちゃく}して も いい です か / = / Can I try it on?
もう {少|すこ}し {大|おお}きい の は あります か / = / Do you have a slightly bigger one?
これ に します / = / I'll take this.`),
      L('l2', '👗', 'With a friend', 'ともだち と', `
この {服|ふく}、かわいい です ね / この {服|ふく}、かわいい ね / These clothes are cute.
{私|わたし} に {似合|にあ}います か / {似合|にあ}う？ / Does it look good on me?
{緑|みどり} の ほう が いい と {思|おも}います / {緑|みどり} の ほう が いい と {思|おも}う / I think the green one is better.
ちょっと {高|たか}い です ね / ちょっと {高|たか}い ね / It's a bit expensive.
{他|ほか} の {店|みせ} も {見|み}ましょう / {他|ほか} の {店|みせ} も {見|み}よう / Let's look at other shops too.`),
      L('l3', '💳', 'Paying', 'はらう', `
ふくろ は いりません / = / I don't need a bag.
カード で おねがいします / = / By card, please.
レシート を ください / = / A receipt, please.
プレゼント {用|よう} に できます か / = / Can you wrap it as a gift?
ありがとう ございました / = / Thank you very much.`)
    ]),
    U('s6', '🚃', 'Getting around', 'みち・でんしゃ', 'Ask the way, take the train, meet up.', 'みち を きく・でんしゃ・まちあわせ。', [
      L('l1', '🧭', 'Asking the way', 'みち を きく', `
すみません、{駅|えき} は どこ です か / = / Excuse me, where is the station?
ここ から {遠|とお}い です か / = / Is it far from here?
{歩|ある}いて {何分|なんぷん} ぐらい です か / = / About how many minutes on foot?
{次|つぎ} の {角|かど} を {右|みぎ} です か / = / Right at the next corner?
{地図|ちず} を {見|み}せて ください / = / Please show me on the map.`),
      L('l2', '🚉', 'On the train', 'でんしゃ', `
この {電車|でんしゃ} は {渋谷|しぶや} に {行|い}きます か / = / Does this train go to Shibuya?
{何番線|なんばんせん} です か / = / Which platform is it?
{乗|の}り{換|か}え は あります か / {乗|の}り{換|か}え ある？ / Do I need to change trains?
{次|つぎ} の {駅|えき} で {降|お}ります / {次|つぎ} の {駅|えき} で {降|お}りる / I'll get off at the next station.
{電車|でんしゃ} が {遅|おく}れて います / {電車|でんしゃ} {遅|おく}れてる / The train is late.`),
      L('l3', '📍', 'Meeting up', 'まちあわせ', `
{今|いま}、どこ です か / {今|いま} どこ？ / Where are you now?
{改札|かいさつ} の {前|まえ} に います / {改札|かいさつ} の {前|まえ} に いる よ / I'm in front of the ticket gate.
あと {五分|ごふん} で {着|つ}きます / あと {五分|ごふん} で {着|つ}く / I'll be there in five minutes.
{先|さき}に {入|はい}って いて ください / {先|さき}に {入|はい}ってて / Go in first.
{待|ま}たせて すみません / {待|ま}たせて ごめん / Sorry to keep you waiting.`)
    ]),
    U('s7', '🤝', 'Making plans', 'さそう', 'Invite a friend, say yes or no, decide when and where.', 'さそう・こたえる・いつ どこ で。', [
      L('l1', '💌', 'Inviting', 'さそう', `
{週末|しゅうまつ}、{一緒|いっしょ}に {出|で}かけません か / {週末|しゅうまつ}、{一緒|いっしょ}に {出|で}かけない？ / Want to go out together this weekend?
{映画|えいが} を {見|み}に {行|い}きましょう / {映画|えいが} {見|み}に {行|い}こう / Let's go see a movie.
キャンプ に {行|い}きたい です / キャンプ {行|い}きたい な / I want to go camping.
{時間|じかん} は あります か / {時間|じかん} ある？ / Do you have time?
{今度|こんど}、カフェ に {行|い}きません か / {今度|こんど}、カフェ {行|い}かない？ / Want to go to a café sometime?`),
      L('l2', '🙆', 'Yes or no', 'こたえる', `
いい です ね / いい ね！ / Sounds good.
ぜひ {行|い}きたい です / ぜひ {行|い}きたい / I'd love to go.
{土曜日|どようび} なら {大丈夫|だいじょうぶ} です / {土曜日|どようび} なら {大丈夫|だいじょうぶ} / Saturday works for me.
ごめんなさい、その {日|ひ} は ちょっと… / ごめん、その {日|ひ} は ちょっと… / Sorry, that day is a bit…
また {今度|こんど} {行|い}きましょう / また {今度|こんど} {行|い}こう / Let's go another time.`),
      L('l3', '⏰', 'When & where', 'いつ・どこ', `
{何時|なんじ} に {会|あ}いましょう か / {何時|なんじ} に {会|あ}う？ / What time shall we meet?
{六時|ろくじ} は どう です か / {六時|ろくじ} は どう？ / How about six?
{駅|えき} で {会|あ}いましょう / {駅|えき} で {会|あ}おう / Let's meet at the station.
{楽|たの}しみ に して います / {楽|たの}しみ に してる / I'm looking forward to it.
{着|つ}いたら {連絡|れんらく}します / {着|つ}いたら {連絡|れんらく}する ね / I'll message you when I arrive.`)
    ]),
    U('s8', '📅', 'Time & weather', 'じかん・てんき', 'The time, the day, and small talk about the weather.', 'じかん・ようび・てんき の はなし。', [
      L('l1', '🕒', 'What time?', 'なんじ？', `
{今|いま} {何時|なんじ} です か / {今|いま} {何時|なんじ}？ / What time is it now?
{三時|さんじ} {半|はん} です / {三時|さんじ} {半|はん} だよ / It's three thirty.
{毎朝|まいあさ} {七時|しちじ} に {起|お}きます / {毎朝|まいあさ} {七時|しちじ} に {起|お}きる / I get up at seven every morning.
{授業|じゅぎょう} は {何時|なんじ} に {終|お}わります か / {授業|じゅぎょう} {何時|なんじ} に {終|お}わる？ / What time does class end?
{少|すこ}し {遅|おく}れます / ちょっと {遅|おく}れる / I'll be a little late.`),
      L('l2', '🗓️', 'Days', 'ひ・ようび', `
{今日|きょう} は {何曜日|なんようび} です か / {今日|きょう} {何曜日|なんようび}？ / What day is it today?
{明日|あした} は {休|やす}み です / {明日|あした} は {休|やす}み だよ / I'm off tomorrow.
{来週|らいしゅう} は {忙|いそが}しい です / {来週|らいしゅう} は {忙|いそが}しい / I'm busy next week.
{誕生日|たんじょうび} は いつ です か / {誕生日|たんじょうび} いつ？ / When is your birthday?
{昨日|きのう} は {何|なに} を しました か / {昨日|きのう} {何|なに} した？ / What did you do yesterday?`),
      L('l3', '☀️', 'Weather', 'てんき', `
{今日|きょう} は いい {天気|てんき} です ね / {今日|きょう} いい {天気|てんき} だね / Nice weather today.
{明日|あした} は {雨|あめ} らしい です / {明日|あした} {雨|あめ} らしい よ / I heard it'll rain tomorrow.
すごく {寒|さむ}い です ね / すごく {寒|さむ}い ね / It's really cold.
{傘|かさ} を {持|も}って います か / {傘|かさ} {持|も}ってる？ / Do you have an umbrella?
{暑|あつ}く なって きました ね / {暑|あつ}く なって きた ね / It's getting hot.`)
    ]),
    U('s9', '💗', 'Feelings & health', 'きもち・からだ', 'Say how you feel, and care for someone who is sick.', 'きもち を いう・ぐあい が わるい とき。', [
      L('l1', '😊', 'Feelings', 'きもち', `
うれしい です / うれしい！ / I'm happy.
ちょっと {疲|つか}れました / ちょっと {疲|つか}れた / I'm a little tired.
{眠|ねむ}い です / {眠|ねむ}い / I'm sleepy.
{緊張|きんちょう}して います / {緊張|きんちょう}してる / I'm nervous.
{楽|たの}しかった です / {楽|たの}しかった！ / That was fun.`),
      L('l2', '🤒', 'Not feeling well', 'ぐあい', `
{頭|あたま} が {痛|いた}い です / {頭|あたま} {痛|いた}い / I have a headache.
{風邪|かぜ} を ひきました / {風邪|かぜ} ひいた / I caught a cold.
{熱|ねつ} が あります / {熱|ねつ} ある / I have a fever.
{今日|きょう} は {休|やす}みます / {今日|きょう} は {休|やす}む ね / I'll stay home today.
{薬|くすり} を {飲|の}みました / {薬|くすり} {飲|の}んだ / I took some medicine.`),
      L('l3', '🫶', 'Caring', 'きづかう', `
{大丈夫|だいじょうぶ} です か / {大丈夫|だいじょうぶ}？ / Are you okay?
ゆっくり {休|やす}んで ください / ゆっくり {休|やす}んで ね / Get some good rest.
お{大事|だいじ}に / お{大事|だいじ}に ね / Get well soon.
{無理|むり}しないで ください / {無理|むり}しないで ね / Don't push yourself.
{何|なに}か できる こと は あります か / {何|なに}か できる こと ある？ / Is there anything I can do?`)
    ]),
    U('s10', '🎨', 'Likes & hobbies', 'すき な こと', 'Talk about movies, music and things you want to try.', 'えいが・おんがく・やって みたい こと。', [
      L('l1', '💬', 'What do you like?', 'なに が すき？', `
{何|なに} が {好|す}き です か / {何|なに} が {好|す}き？ / What do you like?
{自然|しぜん} が {好|す}き です / {自然|しぜん} が {好|す}き / I like nature.
{料理|りょうり} を する の が {好|す}き です / {料理|りょうり} する の が {好|す}き / I like cooking.
{虫|むし} は ちょっと {苦手|にがて} です / {虫|むし} は ちょっと {苦手|にがて} / I'm not good with bugs.
{一番|いちばん} {好|す}き な {食|た}べ{物|もの} は {何|なん} です か / {一番|いちばん} {好|す}き な {食|た}べ{物|もの} {何|なに}？ / What's your favorite food?`),
      L('l2', '🎬', 'Movies & music', 'えいが・おんがく', `
どんな {映画|えいが} が {好|す}き です か / どんな {映画|えいが} が {好|す}き？ / What kind of movies do you like?
ホラー が {一番|いちばん} {好|す}き です / ホラー が {一番|いちばん} {好|す}き / I like horror the most.
その {映画|えいが}、もう {見|み}ました / その {映画|えいが}、もう {見|み}た / I already saw that movie.
{一緒|いっしょ}に {見|み}ません か / {一緒|いっしょ}に {見|み}ない？ / Want to watch it together?
どんな {音楽|おんがく} を {聞|き}きます か / どんな {音楽|おんがく} {聞|き}く？ / What music do you listen to?`),
      L('l3', '✨', 'Things to try', 'やって みたい', `
{富士山|ふじさん} を {見|み}て みたい です / {富士山|ふじさん} {見|み}て みたい / I want to see Mt. Fuji.
{着物|きもの} を {着|き}て みたい です / {着物|きもの} {着|き}て みたい / I want to try wearing a kimono.
{写真|しゃしん} を {撮|と}る の が {好|す}き です / {写真|しゃしん} {撮|と}る の が {好|す}き / I like taking photos.
タロット が できます / タロット できる よ / I can read tarot.
{今度|こんど} {教|おし}えて ください / {今度|こんど} {教|おし}えて ね / Please teach me next time.`)
    ])
  ];
  const key = (u, l) => 'sp:' + u.id + '.' + l.id;
  window.CJ_SPEAK = { UNITS, key };
})();

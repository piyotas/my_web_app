/* ==========================================================================
   想さんの宇宙大冒険 - メインプログラム (app.js)
   ========================================================================== */

// ==========================================================================
// 1. ローマ字変換用マッピングテーブル
// ==========================================================================
const ROMAN_MAP = {
  // 母音・五十音
  'あ': ['a'], 'い': ['i'], 'う': ['u'], 'え': ['e'], 'お': ['o'],
  'か': ['ka'], 'き': ['ki'], 'く': ['ku'], 'け': ['ke'], 'こ': ['ko'],
  'さ': ['sa'], 'し': ['si', 'shi'], 'す': ['su'], 'せ': ['se'], 'そ': ['so'],
  'た': ['ta'], 'ち': ['ti', 'chi'], 'つ': ['tu', 'tsu'], 'て': ['te'], 'と': ['to'],
  'な': ['na'], 'に': ['ni'], 'ぬ': ['nu'], 'ね': ['ne'], 'の': ['no'],
  'は': ['ha'], 'ひ': ['hi'], 'ふ': ['hu', 'fu'], 'へ': ['he'], 'ほ': ['ho'],
  'ま': ['ma'], 'み': ['mi'], 'む': ['mu'], 'め': ['me'], 'も': ['mo'],
  'や': ['ya'], 'ゆ': ['yu'], 'よ': ['yo'],
  'ら': ['ra'], 'り': ['ri'], 'る': ['ru'], 'れ': ['re'], 'ろ': ['ro'],
  'わ': ['wa'], 'を': ['wo'], 'ん': ['n', 'nn'],
  // 濁音・半濁音
  'が': ['ga'], 'ぎ': ['gi'], 'ぐ': ['gu'], 'げ': ['ge'], 'ご': ['go'],
  'ざ': ['za'], 'じ': ['zi', 'ji'], 'ず': ['zu'], 'ぜ': ['ze'], 'ぞ': ['zo'],
  'だ': ['da'], 'ぢ': ['di'], 'づ': ['du'], 'で': ['de'], 'ど': ['do'],
  'ば': ['ba'], 'び': ['bi'], 'ぶ': ['bu'], 'べ': ['be'], 'ぼ': ['bo'],
  'ぱ': ['pa'], 'ぴ': ['pi'], 'ぷ': ['pu'], 'ぺ': ['pe'], 'ぽ': ['po'],
  // 拗音（2文字）
  'きゃ': ['kya'], 'きゅ': ['kyu'], 'きょ': ['kyo'],
  'しゃ': ['sya', 'sha'], 'しゅ': ['syu', 'shu'], 'しょ': ['syo', 'sho'],
  'ちゃ': ['tya', 'cha'], 'ちゅ': ['tyu', 'chu'], 'ちょ': ['tyo', 'cho'],
  'にゃ': ['nya'], 'にゅ': ['nyu'], 'にょ': ['nyo'],
  'ひゃ': ['hya'], 'ひゅ': ['hyu'], 'ひょ': ['hyo'],
  'みゃ': ['mya'], 'みゅ': ['myu'], 'みょ': ['myo'],
  'りゃ': ['rya'], 'りゅ': ['ryu'], 'りょ': ['ryo'],
  'ぎゃ': ['gya'], 'ぎゅ': ['gyu'], 'ぎょ': ['gyo'],
  'じゃ': ['zya', 'ja', 'jya'], 'じゅ': ['zyu', 'ju', 'jyu'], 'じょ': ['zyo', 'jo', 'jyo'],
  'びゃ': ['bya'], 'びゅ': ['byu'], 'びょ': ['byo'],
  'ぴゃ': ['pya'], 'ぴゅ': ['pyu'], 'ぴょ': ['pyo'],
  // 小さい文字単体
  'ぁ': ['la', 'xa'], 'ぃ': ['li', 'xi'], 'ぅ': ['lu', 'xu'], 'ぇ': ['le', 'xe'], 'ぉ': ['lo', 'xo'],
  'ゃ': ['lya', 'xya'], 'ゅ': ['lyu', 'xyu'], 'ょ': ['lyo', 'xyo'], 'っ': ['ltu', 'xtu'],
  'ー': ['-'],
  // 外来語・特殊音
  'ふぁ': ['fa'], 'ふぃ': ['fi', 'fyi'], 'ふぇ': ['fe', 'fye'], 'ふぉ': ['fo'],
  'てぃ': ['ti', 'thi'], 'てゅ': ['thu'],
  'でぃ': ['di', 'dhi'], 'でゅ': ['dhu'],
  'とぅ': ['twu'], 'どぅ': ['dwu'],
  'ちぇ': ['tye', 'che'], 'しぇ': ['sye', 'she'], 'じぇ': ['zye', 'je', 'jye'],
  'うぃ': ['wi', 'ui'], 'うぇ': ['we', 'ue'], 'うぉ': ['wo'],
  'つぁ': ['tsa'], 'つぃ': ['tsi'], 'つぇ': ['tse'], 'つぉ': ['tso'],
  'ゔ': ['vu'],
  'ゔぁ': ['va', 'vya'], 'ゔぃ': ['vi', 'vyi'], 'ゔぇ': ['ve', 'vye'], 'ゔぉ': ['vo', 'vyo']
};

// ==========================================================================
// 2. 単語データ（レベル別）
// ==========================================================================
const WORD_LIST = {
  1: [ // レベル1: はじめて（あいうえお等、1文字ずつ）
    { kana: 'あ', mean: 'あ（あさ）☀️' },
    { kana: 'い', mean: 'い（いぬ）🐶' },
    { kana: 'う', mean: 'う（うみ）🌊' },
    { kana: 'え', mean: 'え（えんぴつ）✏️' },
    { kana: 'お', mean: 'お（おおかみ）🐺' },
    { kana: 'か', mean: 'か（かめ）🐢' },
    { kana: 'き', mean: 'き（きつね）🦊' },
    { kana: 'く', mean: 'く（くま）🐻' },
    { kana: 'け', mean: 'け（けしごむ）🧼' },
    { kana: 'こ', mean: 'こ（こあら）🐨' },
    { kana: 'さ', mean: 'さ（さる）🐒' },
    { kana: 'し', mean: 'し（しんかんせん）🚄' },
    { kana: 'す', mean: 'す（すいか）🍉' },
    { kana: 'せ', mean: 'せ（せんせい）👩‍🏫' },
    { kana: 'そ', mean: 'そ（そら）☁️' },
    { kana: 'た', mean: 'た（たいよう）☀️' },
    { kana: 'ち', mean: 'ち（ちきゅう）🌏' },
    { kana: 'つ', mean: 'つ（つくえ）✏️' },
    { kana: 'て', mean: 'て（てがみ）✉️' },
    { kana: 'と', mean: 'と（とら）🐯' }
  ],
  2: [ // レベル2: かんたん（短い単語 2〜3文字）
    { kana: 'いぬ', mean: 'いぬ 🐶' },
    { kana: 'ねこ', mean: 'ねこ 🐱' },
    { kana: 'すし', mean: 'すし 🍣' },
    { kana: 'くり', mean: 'くり 🌰' },
    { kana: 'あめ', mean: 'あめ 🍬' },
    { kana: 'とり', mean: 'とり 🐦' },
    { kana: 'つき', mean: 'つき 🌙' },
    { kana: 'ゆき', mean: 'ゆき ❄️' },
    { kana: 'はな', mean: 'はな 🌸' },
    { kana: 'うみ', mean: 'うみ 🌊' },
    { kana: 'えき', mean: 'えき 🚉' },
    { kana: 'かさ', mean: 'かさ ☔' },
    { kana: 'くつ', mean: 'くつ 👟' },
    { kana: 'さる', mean: 'さる 🐒' },
    { kana: 'ほん', mean: 'ほん 📖' }
  ],
  3: [ // レベル3: ふつう（日常の言葉 4〜6文字）
    { kana: 'ありがとう', mean: 'ありがとう 🤝' },
    { kana: 'おはよう', mean: 'おはよう ☀️' },
    { kana: 'がっこう', mean: 'がっこう 🏫' },
    { kana: 'ともだち', mean: 'ともだち 🧑‍🤝‍🧑' },
    { kana: 'えんぴつ', mean: 'えんぴつ ✏️' },
    { kana: 'さくらんぼ', mean: 'さくらんぼ 🍒' },
    { kana: 'ひまわり', mean: 'ひまわり 🌻' },
    { kana: 'でんしゃ', mean: 'でんしゃ 🚃' },
    { kana: 'じどうしゃ', mean: 'じどうしゃ 🚗' },
    { kana: 'おやすみ', mean: 'おやすみ 💤' },
    { kana: 'すいぞくかん', mean: 'すいぞくかん 🐬' },
    { kana: 'どうぶつえん', mean: 'どうぶつえん 🦁' },
    { kana: 'としょかん', mean: 'としょかん 📚' },
    { kana: 'ひこうき', mean: 'ひこうき ✈️' }
  ],
  4: [ // レベル4: むずかしい（拗音、促音、撥音など）
    { kana: 'おもちゃ', mean: 'おもちゃ 🧸' },
    { kana: 'きょうりゅう', mean: 'きょうりゅう 🦖' },
    { kana: 'しょっぴんぐ', mean: 'しょっぴんぐ 🛍️' },
    { kana: 'しゃぼんだま', mean: 'しゃぼんだま 🫧' },
    { kana: 'おんどく', mean: 'おんどく 📖' },
    { kana: 'きんぎょ', mean: 'きんぎょ 🐟' },
    { kana: 'にんじん', mean: 'にんじん 🥕' },
    { kana: 'てんきよほう', mean: 'てんきよほう ☀️☁️☔' },
    { kana: 'きゅうきゅうしゃ', mean: 'きゅうきゅうしゃ 🚑' },
    { kana: 'うちゅうせん', mean: 'うちゅうせん 🚀' },
    { kana: 'ちゅうしゃじょう', mean: 'ちゅうしゃじょう 🅿️' },
    { kana: 'しょうがっこう', mean: 'しょうがっこう 🏫' },
    { kana: 'じゅぎょう', mean: 'じゅぎょう 📝' },
    { kana: 'はっぴょう', mean: 'はっぴょう 🗣️' }
  ],
  5: [ // レベル5: スーパーパイロット（カタカナ・外来語）
    { kana: 'ぱーてぃー', mean: 'パーティー 🥳' },
    { kana: 'でぃずにー', mean: 'ディズニー 🏰' },
    { kana: 'ふぃるむ', mean: 'フィルム 🎞️' },
    { kana: 'しぇふ', mean: 'シェフ 👨‍🍳' },
    { kana: 'うぃんなー', mean: 'ウィンナー 🌭' },
    { kana: 'ゔぁいおりん', mean: 'バイオリン 🎻' },
    { kana: 'うぇぶ', mean: 'ウェブ 💻' },
    { kana: 'ふぉーく', mean: 'フォーク 🍴' },
    { kana: 'かふぇ', mean: 'カフェ ☕' },
    { kana: 'そふとぅうぇあ', mean: 'ソフトウェア 💿' }
  ],
  6: [ // レベル6: うちゅうマスター（短い文章）
    { kana: 'ちきゅうはあおかった', mean: 'ちきゅうは あおかった 🌏' },
    { kana: 'うちゅうのだいぼうけん', mean: 'うちゅうの だいぼうけん 🚀' },
    { kana: 'あしたもはれるかな', mean: 'あしたも はれるかな ☀️' },
    { kana: 'たのしいたいぴんぐ', mean: 'たのしい タイピング ⌨️' },
    { kana: 'すぺーすしゃとる', mean: 'スペースシャトル 🛸' },
    { kana: 'ながれぼしをみつけた', mean: 'ながれぼしを みつけた 💫' },
    { kana: 'ともだちとあそぼう', mean: 'ともだちと あそぼう 🤝' },
    { kana: 'あかまきがみあおまきがみ', mean: 'あかまきがみ あおまきがみ 📜' },
    { kana: 'すいへいせんのむこう', mean: 'すいへいせんの むこう 🌅' },
    { kana: 'どらごんがあらわれた', mean: 'ドラゴンが あらわれた 🐉' }
  ]
};

// ==========================================================================
// 3. ローマ字入力判定エンジン
// ==========================================================================
class TypingEngine {
  constructor(hiragana) {
    this.original = hiragana;
    this.tokens = this.tokenize(hiragana);
    this.tokenIndex = 0;
    this.charIndex = 0; // 現在のトークン内の入力位置
    this.typedText = ""; // 入力完了したアルファベット
    this.currentAlternative = ""; // 現在のトークンで入力した文字
    this.activeCandidates = [...this.tokens[0].roma];
  }

  // ひらがな文字列をローマ字トークンに分解する
  tokenize(text) {
    const tokens = [];
    let i = 0;
    while (i < text.length) {
      // 1. 促音（っ）＋次の文字のチェック
      if (text[i] === 'っ' && i + 1 < text.length) {
        let nextChar = text[i+1];
        let lengthUsed = 2; // 「っ」＋1文字

        // 促音の次の文字が拗音（2文字）の場合を考慮 (例: っちゃん, っきょ)
        if (i + 2 < text.length && ROMAN_MAP[text[i+1] + text[i+2]]) {
          nextChar = text[i+1] + text[i+2];
          lengthUsed = 3;
        }

        const nextRomaList = ROMAN_MAP[nextChar];
        if (nextRomaList) {
          const romaCandidates = [];
          
          // 促音入力: 次の文字の最初のアルファベット（子音）を重ねる
          nextRomaList.forEach(r => {
            const firstChar = r[0];
            // a,e,i,o,u,- 以外の子音なら重ねる
            if (!['a','e','i','o','u','-'].includes(firstChar)) {
              romaCandidates.push(firstChar + r);
            }
          });

          // 単体入力: ltu または xtu を前置する (例: ltu + ko -> ltuko)
          const ltuPrefixes = ['ltu', 'xtu'];
          ltuPrefixes.forEach(ltu => {
            nextRomaList.forEach(r => {
              romaCandidates.push(ltu + r);
            });
          });

          tokens.push({
            kana: text.slice(i, i + lengthUsed),
            roma: romaCandidates
          });
          i += lengthUsed;
          continue;
        }
      }

      // 2. 拗音（2文字）のチェック
      if (i + 1 < text.length) {
        const doubleChar = text[i] + text[i+1];
        if (ROMAN_MAP[doubleChar]) {
          tokens.push({
            kana: doubleChar,
            roma: [...ROMAN_MAP[doubleChar]]
          });
          i += 2;
          continue;
        }
      }

      // 3. 通常の1文字チェック
      const singleChar = text[i];
      if (ROMAN_MAP[singleChar]) {
        tokens.push({
          kana: singleChar,
          roma: [...ROMAN_MAP[singleChar]]
        });
      } else {
        // マップにない文字（記号など）はそのまま小文字として登録
        tokens.push({
          kana: singleChar,
          roma: [singleChar.toLowerCase()]
        });
      }
      i += 1;
    }
    return tokens;
  }

  // キー入力を受け取る
  // 戻り値: { success: boolean, finishedWord: boolean, typedChar: string }
  inputChar(char) {
    char = char.toLowerCase();
    const currentToken = this.tokens[this.tokenIndex];
    if (!currentToken) return { success: false, finishedWord: true };

    const testInput = this.currentAlternative + char;
    // 現在のトークンの候補の中から、testInputで始まるものをフィルタリング
    const matchingCandidates = this.activeCandidates.filter(r => r.startsWith(testInput));

    if (matchingCandidates.length > 0) {
      // 一致する候補があった
      this.currentAlternative = testInput;
      this.activeCandidates = matchingCandidates;
      this.charIndex++;

      // トークン全体が完了したかチェック（いずれかの候補と完全に一致）
      const fullyMatched = this.activeCandidates.find(r => r === this.currentAlternative);
      if (fullyMatched) {
        this.typedText += this.currentAlternative;
        this.tokenIndex++;
        this.charIndex = 0;
        this.currentAlternative = "";

        if (this.tokenIndex < this.tokens.length) {
          // 次のトークン候補をリセット
          this.activeCandidates = [...this.tokens[this.tokenIndex].roma];
        } else {
          // 全トークン終了
          return { success: true, finishedWord: true, typedChar: char };
        }
      }
      return { success: true, finishedWord: false, typedChar: char };
    } else {
      // ミスタイプ
      return { success: false, finishedWord: false };
    }
  }

  // 次に入力すべきアルファベットキーを取得（複数候補がある場合はすべて返す）
  getNextKeys() {
    if (this.tokenIndex >= this.tokens.length) return [];
    const nextChars = new Set();
    this.activeCandidates.forEach(r => {
      if (r.length > this.charIndex) {
        nextChars.add(r[this.charIndex]);
      }
    });
    return Array.from(nextChars);
  }

  // 画面表示用のローマ字情報を取得
  getDisplayRoman() {
    let typed = this.typedText;
    let current = this.currentAlternative;
    let untyped = "";

    if (this.tokenIndex < this.tokens.length) {
      // 代表候補（最初の候補）を使って残り文字を表示
      const rep = this.activeCandidates[0];
      untyped = rep.slice(this.charIndex);

      // それ以降のトークンも代表候補を結合
      for (let i = this.tokenIndex + 1; i < this.tokens.length; i++) {
        untyped += this.tokens[i].roma[0];
      }
    }

    return { typed, current, untyped };
  }
}

// ==========================================================================
// 4. Web Audio APIによるレトロ効果音ジェネレータ
// ==========================================================================
class SoundGenerator {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // レーザー（キー正解時）
  playLaser() {
    if (!this.enabled) return;
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(900, now);
    osc.frequency.exponentialRampToValueAtTime(200, now + 0.12);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.12);
  }

  // 正解（単語完成時）
  playCorrect() {
    if (!this.enabled) return;
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, now); // C5
    osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
    osc.frequency.setValueAtTime(783.99, now + 0.16); // G5

    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.3);
  }

  // 不正解（タイピングミス）
  playWrong() {
    if (!this.enabled) return;
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, now);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.linearRampToValueAtTime(0.01, now + 0.18);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.18);
  }

  // 隕石の爆発音（単語完成時のサブ音）
  playExplosion() {
    if (!this.enabled) return;
    this.init();
    const now = this.ctx.currentTime;

    const bufferSize = this.ctx.sampleRate * 0.35;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(700, now);
    filter.frequency.exponentialRampToValueAtTime(60, now + 0.35);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start(now);
    noise.stop(now + 0.35);
  }

  // ファンファーレ（ゲームクリア時）
  playFanfare() {
    if (!this.enabled) return;
    this.init();
    const now = this.ctx.currentTime;
    
    // ド・ミ・ソ・ドのメロディー
    const notes = [
      { f: 523.25, d: 0.1, t: 0.0 }, // C5
      { f: 659.25, d: 0.1, t: 0.1 }, // E5
      { f: 783.99, d: 0.1, t: 0.2 }, // G5
      { f: 1046.50, d: 0.4, t: 0.3 } // C6
    ];

    notes.forEach(note => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(note.f, now + note.t);

      gain.gain.setValueAtTime(0.12, now + note.t);
      gain.gain.exponentialRampToValueAtTime(0.01, now + note.t + note.d);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now + note.t);
      osc.stop(now + note.t + note.d);
    });
  }
}

const sound = new SoundGenerator();

// ==========================================================================
// 5. Canvas宇宙背景とエフェクトエンジン
// ==========================================================================
class Starfield {
  constructor() {
    this.canvas = document.getElementById('space-bg');
    this.ctx = this.canvas.getContext('2d');
    this.stars = [];
    this.particles = [];
    this.numStars = 100;
    this.speed = 1.5; // 星の流れる速度
    
    this.resize();
    this.initStars();
    
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  initStars() {
    this.stars = [];
    for (let i = 0; i < this.numStars; i++) {
      this.stars.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        size: Math.random() * 2,
        color: `rgba(255, 255, 255, ${Math.random() * 0.8 + 0.2})`,
        speedY: (Math.random() * 0.5 + 0.2) * this.speed // 下方向にゆっくり流れる
      });
    }
  }

  // 隕石爆発時の星くずパーティクルを生成
  createExplosion(x, y, color) {
    const colors = color === 'gold' ? ['#ffe600', '#ff9f00', '#ff5e00', '#ffffff'] : ['#00f2fe', '#4facfe', '#ff007c', '#ffffff'];
    const pCount = 35;
    for (let i = 0; i < pCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5 + 2;
      this.particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 4 + 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1.0,
        decay: Math.random() * 0.03 + 0.015
      });
    }
  }

  update() {
    // 背景のクリア
    this.ctx.fillStyle = '#050515';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // 星屑の更新と描画
    this.stars.forEach(star => {
      star.y += star.speedY;
      if (star.y > this.canvas.height) {
        star.y = 0;
        star.x = Math.random() * this.canvas.width;
      }
      this.ctx.fillStyle = star.color;
      this.ctx.fillRect(star.x, star.y, star.size, star.size);
    });

    // 爆発パーティクルの更新と描画
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05; // 簡易重力
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        this.particles.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.globalAlpha = p.alpha;
      this.ctx.fillStyle = p.color;
      this.ctx.shadowBlur = 8;
      this.ctx.shadowColor = p.color;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.restore();
    }
  }

  startLoop() {
    const loop = () => {
      this.update();
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
}

// ==========================================================================
// 6. ゲーム状態管理
// ==========================================================================
class Game {
  constructor() {
    this.starfield = new Starfield();
    this.starfield.startLoop();

    // DOM要素の取得
    this.screens = {
      start: document.getElementById('start-screen'),
      play: document.getElementById('play-screen'),
      result: document.getElementById('result-screen')
    };

    // ゲームプレイ用UI要素
    this.ui = {
      score: document.getElementById('current-score'),
      combo: document.getElementById('current-combo'),
      fuel: document.getElementById('fuel-gauge'),
      courseName: document.getElementById('current-course-name'),
      furigana: document.getElementById('word-furigana'),
      roman: document.getElementById('word-roman'),
      meaning: document.getElementById('word-meaning'),
      nextKey: document.getElementById('next-key-hint'),
      keyboard: document.getElementById('visual-keyboard'),
      asteroid: document.getElementById('target-asteroid'),
      ship: document.getElementById('player-ship'),
      arena: document.querySelector('.battle-arena'),
      effectContainer: document.getElementById('effect-container')
    };

    // リザルト用UI要素
    this.resultUi = {
      score: document.getElementById('res-score'),
      accuracy: document.getElementById('res-accuracy'),
      combo: document.getElementById('res-combo'),
      wpm: document.getElementById('res-wpm'),
      rank: document.getElementById('result-rank'),
      message: document.getElementById('rank-message')
    };

    // 設定・コントロール
    this.soundToggle = document.getElementById('sound-toggle');
    this.startBtn = document.getElementById('start-button');
    
    // リザルト用コントロール
    this.nextStageBtn = document.getElementById('next-stage-button');
    this.retryBtn = document.getElementById('retry-button');
    this.gameClearBtn = document.getElementById('game-clear-button');
    this.backToMenuBtns = [
      document.getElementById('quit-button'),
      document.getElementById('back-to-menu-button')
    ];
    this.pauseBtn = document.getElementById('pause-button');

    // ゲーム変数
    this.currentLevel = 1; // 1からスタートする進行型
    this.score = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.totalKeysPressed = 0;
    this.correctKeysPressed = 0;
    this.fuel = 100; // 燃料パーセンテージ
    this.isPlaying = false;
    this.currentWordIndex = 0;
    this.wordList = [];
    this.engine = null;
    this.startTime = null;
    this.questionTimer = null;
    this.maxQuestionTime = 25; // 1問あたりの秒数
    this.currentQuestionTimeLeft = 25;

    // イベントリスナーの登録
    this.initEventListeners();
  }

  initEventListeners() {
    // サウンド設定
    this.soundToggle.addEventListener('change', () => {
      sound.enabled = this.soundToggle.checked;
      if (sound.enabled) {
        sound.playLaser();
      }
    });

    // ぼうけんをはじめるボタン
    this.startBtn.addEventListener('click', () => {
      this.currentLevel = 1;
      this.startGame();
    });

    // つぎのステージへすすむボタン
    this.nextStageBtn.addEventListener('click', () => {
      this.currentLevel++;
      this.startGame();
    });

    // もういちど挑戦するボタン
    this.retryBtn.addEventListener('click', () => {
      this.startGame();
    });

    // 最初からあそぶボタン（完全クリア時）
    this.gameClearBtn.addEventListener('click', () => {
      this.currentLevel = 1;
      this.showScreen('start');
    });

    // メニューに戻るボタン
    this.backToMenuBtns.forEach(btn => {
      btn.addEventListener('click', () => this.showScreen('start'));
    });

    // やりなおすボタン
    this.pauseBtn.addEventListener('click', () => this.resetCurrentWord());

    // キーボード入力イベント
    window.addEventListener('keydown', (e) => this.handleKeyDown(e));
  }

  showScreen(screenName) {
    Object.keys(this.screens).forEach(name => {
      if (name === screenName) {
        this.screens[name].classList.add('active');
      } else {
        this.screens[name].classList.remove('active');
      }
    });
    
    // サウンドコンテキスト有効化のためのフック
    if (screenName === 'play') {
      sound.init();
    }
  }

  // ==========================================================================
  // ゲーム進行ロジック
  // ==========================================================================
  startGame() {
    this.score = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.totalKeysPressed = 0;
    this.correctKeysPressed = 0;
    this.fuel = 100;
    this.currentWordIndex = 0;
    this.isPlaying = true;
    this.startTime = Date.now();

    // 難易度に応じた単語リストを設定（シャッフル）
    const origList = WORD_LIST[this.currentLevel];
    this.wordList = this.shuffleArray([...origList]).slice(0, 10); // 1ステージ10問

    this.ui.score.textContent = "0";
    this.ui.combo.textContent = "0";
    this.updateFuelGauge();

    const courseNames = {
      1: "レベル1（あいうえお）",
      2: "レベル2（かんたん）",
      3: "レベル3（ふつう）",
      4: "レベル4（むずかしい）",
      5: "レベル5（スーパーパイロット）",
      6: "レベル6（うちゅうマスター）"
    };
    this.ui.courseName.textContent = courseNames[this.currentLevel];

    this.showScreen('play');
    this.nextWord();
  }

  shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  nextWord() {
    if (this.currentWordIndex >= this.wordList.length) {
      this.endGame(true); // 全問正解でゲームクリア
      return;
    }

    const currentWord = this.wordList[this.currentWordIndex];
    this.engine = new TypingEngine(currentWord.kana);

    this.ui.furigana.textContent = currentWord.kana;
    this.ui.meaning.textContent = currentWord.mean;
    this.updateDisplayRoman();
    this.highlightGuideKeys();

    // 隕石を右から登場させる演出
    this.ui.asteroid.style.transition = 'none';
    this.ui.asteroid.style.right = '-100px';
    this.ui.asteroid.style.transform = 'translateY(-50%) rotate(0deg)';
    
    // レイアウト完了後にスライドイン
    setTimeout(() => {
      this.ui.asteroid.style.transition = 'right 0.6s ease-out';
      this.ui.asteroid.style.right = '50px';
    }, 50);

    // タイマーのリセットと起動
    this.resetQuestionTimer();
  }

  resetCurrentWord() {
    if (!this.isPlaying) return;
    sound.playLaser();
    const currentWord = this.wordList[this.currentWordIndex];
    this.engine = new TypingEngine(currentWord.kana);
    this.updateDisplayRoman();
    this.highlightGuideKeys();
    this.resetQuestionTimer();
  }

  // 1問あたりの時間制限（燃料が少しずつ減る）
  resetQuestionTimer() {
    clearInterval(this.questionTimer);
    this.currentQuestionTimeLeft = this.maxQuestionTime;
    
    this.questionTimer = setInterval(() => {
      this.currentQuestionTimeLeft--;
      // 時間経過による燃料の減少（ゆっくり）
      this.fuel = Math.max(0, this.fuel - 0.5);
      this.updateFuelGauge();

      if (this.fuel <= 0) {
        clearInterval(this.questionTimer);
        this.endGame(false); // 燃料切れでゲームオーバー
      } else if (this.currentQuestionTimeLeft <= 0) {
        // 時間切れ：ペナルティで燃料を減らし、次の問題へ
        clearInterval(this.questionTimer);
        this.showPopupEffect("タイムアップ！", "gold", false);
        this.fuel = Math.max(0, this.fuel - 15);
        this.updateFuelGauge();
        sound.playWrong();
        
        this.combo = 0;
        this.ui.combo.textContent = this.combo;
        
        // 宇宙船シールド演出
        this.triggerShield();

        setTimeout(() => {
          this.currentWordIndex++;
          this.nextWord();
        }, 1000);
      }
    }, 1000);
  }

  updateFuelGauge() {
    this.ui.fuel.style.width = `${this.fuel}%`;
    if (this.fuel < 30) {
      this.ui.fuel.style.background = '#ff3333'; // 警告色
    } else {
      this.ui.fuel.style.background = 'linear-gradient(90deg, #ff007c, #ffe600, #00f2fe)';
    }
  }

  updateDisplayRoman() {
    const { typed, current, untyped } = this.engine.getDisplayRoman();
    
    // HTML構築
    let html = "";
    if (typed) {
      html += `<span class="typed">${typed}</span>`;
    }
    if (current) {
      html += `<span class="current">${current}</span>`;
    }
    if (untyped) {
      // 次の1文字をハイライト（currentが空の場合）
      if (!current && untyped.length > 0) {
        html += `<span class="current">${untyped[0]}</span>`;
        if (untyped.length > 1) {
          html += `<span class="untyped">${untyped.slice(1)}</span>`;
        }
      } else {
        html += `<span class="untyped">${untyped}</span>`;
      }
    }
    
    this.ui.roman.innerHTML = html;
  }

  // キーボードガイドのハイライト
  highlightGuideKeys() {
    // 全キーのハイライトを外す
    const keys = this.ui.keyboard.querySelectorAll('.key');
    keys.forEach(key => key.classList.remove('guide'));

    const nextKeys = this.engine.getNextKeys();
    const hintText = nextKeys.map(k => k.toUpperCase()).join(' または ');
    this.ui.nextKey.textContent = hintText || "-";

    nextKeys.forEach(k => {
      let keyId = `key-${k}`;
      if (k === '-') keyId = 'key-minus';
      const keyEl = document.getElementById(keyId);
      if (keyEl) {
        keyEl.classList.add('guide');
      }
    });
  }

  // ==========================================================================
  // 入力処理と演出
  // ==========================================================================
  handleKeyDown(e) {
    if (!this.isPlaying) {
      // スタート画面でのキーハンドリング
      if (this.screens.start.classList.contains('active')) {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.startBtn.click();
        }
      }
      // リザルト画面でのキーハンドリング
      else if (this.screens.result.classList.contains('active')) {
        if (e.key === 'Enter') {
          e.preventDefault();
          // 現在表示されているアクティブなボタンを特定してクリック
          if (this.nextStageBtn.style.display !== 'none') {
            this.nextStageBtn.click();
          } else if (this.retryBtn.style.display !== 'none') {
            this.retryBtn.click();
          } else if (this.gameClearBtn.style.display !== 'none') {
            this.gameClearBtn.click();
          }
        }
      }
      return;
    }

    // F5やCtrl+Rなどのブラウザ機能キーは除外
    if (e.key.length !== 1 || e.ctrlKey || e.altKey || e.metaKey) {
      return;
    }

    e.preventDefault(); // ゲーム中のデフォルト動作防止

    const charPressed = e.key.toLowerCase();
    this.totalKeysPressed++;

    // キーボードのビジュアル演出（押されたキーをアクティブにする）
    let keyId = `key-${charPressed}`;
    if (charPressed === '-') keyId = 'key-minus';
    const keyEl = document.getElementById(keyId);
    if (keyEl) {
      keyEl.classList.add('active');
      setTimeout(() => keyEl.classList.remove('active'), 100);
    }

    // タイピング判定
    const result = this.engine.inputChar(charPressed);

    if (result.success) {
      this.correctKeysPressed++;
      this.combo++;
      if (this.combo > this.maxCombo) {
        this.maxCombo = this.combo;
      }
      this.ui.combo.textContent = this.combo;
      
      // スコア加算（コンボボーナス付き）
      const points = 10 + Math.floor(this.combo / 5) * 5;
      this.score += points;
      this.ui.score.textContent = this.score;

      // 演出: レーザー発射
      this.fireLaser();
      
      // 演出: 星くず（小）
      this.spawnSmallParticle();

      if (result.finishedWord) {
        // 単語クリア！
        clearInterval(this.questionTimer);
        sound.playCorrect();
        sound.playExplosion();

        // 燃料回復
        this.fuel = Math.min(100, this.fuel + 15);
        this.updateFuelGauge();

        // 隕石の爆発演出
        this.triggerAsteroidExplosion();
        this.showPopupEffect(`クリア！ +${this.combo}コンボ`, "cyan", true);

        // 少し待ってから次の問題へ
        this.currentWordIndex++;
        setTimeout(() => this.nextWord(), 800);
      } else {
        // 単音正解音
        sound.playLaser();
        this.updateDisplayRoman();
        this.highlightGuideKeys();
      }
    } else {
      // ミスタイプ
      this.combo = 0;
      this.ui.combo.textContent = "0";
      sound.playWrong();
      
      // キーを赤く光らせる
      if (keyEl) {
        keyEl.classList.add('wrong');
        setTimeout(() => keyEl.classList.remove('wrong'), 150);
      }

      // 宇宙船シールド演出
      this.triggerShield();
      this.showPopupEffect("おしい！", "pink", false);
    }
  }

  // レーザーを描画
  fireLaser() {
    const laser = document.createElement('div');
    laser.className = 'laser';
    
    // 宇宙船の鼻先あたりから発射
    const shipRect = this.ui.ship.getBoundingClientRect();
    const arenaRect = this.ui.arena.getBoundingClientRect();
    
    const startY = (shipRect.top - arenaRect.top) + (shipRect.height / 2) - 2;
    laser.style.top = `${startY}px`;
    
    this.ui.arena.appendChild(laser);
    setTimeout(() => laser.remove(), 250);
  }

  // 隕石爆発
  triggerAsteroidExplosion() {
    const asteroid = this.ui.asteroid;
    const astRect = asteroid.getBoundingClientRect();
    const arenaRect = this.ui.arena.getBoundingClientRect();
    
    const centerX = (astRect.left - arenaRect.left) + (astRect.width / 2);
    const centerY = (astRect.top - arenaRect.top) + (astRect.height / 2);

    // Canvasエフェクトを呼び出し（座標はページ全体）
    this.starfield.createExplosion(astRect.left + astRect.width / 2, astRect.top + astRect.height / 2, 'gold');

    // 隕石のビジュアル演出（吹き飛ぶ）
    asteroid.style.transition = 'transform 0.4s ease-out, opacity 0.4s';
    asteroid.style.transform = 'translateY(-50%) scale(1.5) rotate(45deg)';
    asteroid.style.opacity = '0';

    setTimeout(() => {
      asteroid.style.opacity = '1';
      asteroid.style.transform = 'translateY(-50%) rotate(0deg)';
    }, 600);
  }

  // シールド展開
  triggerShield() {
    this.ui.ship.classList.add('shield-active');
    setTimeout(() => this.ui.ship.classList.remove('shield-active'), 400);
  }

  // 文字入力ごとに宇宙船から小さな星屑を飛ばす
  spawnSmallParticle() {
    const shipRect = this.ui.ship.getBoundingClientRect();
    this.starfield.createExplosion(shipRect.left + shipRect.width, shipRect.top + shipRect.height / 2, 'cyan');
  }

  // ポップアップテキスト演出 (Perfect! / おしい！ 等)
  showPopupEffect(text, colorClass, isGood) {
    const effect = document.createElement('div');
    effect.className = `pop-effect ${colorClass}`;
    effect.textContent = text;
    effect.style.color = colorClass === 'cyan' ? '#00f2fe' : (colorClass === 'gold' ? '#ffe600' : '#ff007c');
    
    // 隕石付近、または中央に配置
    if (isGood) {
      effect.style.left = '75%';
      effect.style.top = '30%';
    } else {
      effect.style.left = '20%';
      effect.style.top = '30%';
    }
    
    this.ui.effectContainer.appendChild(effect);
    setTimeout(() => effect.remove(), 800);
  }

  // ==========================================================================
  // ゲーム終了・リザルト
  // ==========================================================================
  endGame(isClear) {
    this.isPlaying = false;
    clearInterval(this.questionTimer);

    // 全キーのハイライトをリセット
    const keys = this.ui.keyboard.querySelectorAll('.key');
    keys.forEach(key => key.classList.remove('guide'));

    // スコアカウント
    const timeElapsed = (Date.now() - this.startTime) / 1000; // 秒数
    const accuracy = this.totalKeysPressed > 0 
      ? Math.round((this.correctKeysPressed / this.totalKeysPressed) * 100) 
      : 0;
    
    // WPM (Word Per Minute)の計算。通常1単語=5キー。
    const wpm = timeElapsed > 0 
      ? Math.round((this.correctKeysPressed / 5) / (timeElapsed / 60)) 
      : 0;

    // 称号の決定
    let rank = "うちゅう見習い パイロット 級";
    let message = "ローマ字入力をはじめたばかりかな？キーの位置をゆっくりおぼえていこう！🚀";
    
    if (isClear) {
      if (this.currentLevel === 6) {
        rank = "伝説の うちゅうタイピングマスター 👑";
        message = "想さん、全ステージクリアおめでとう！きみこそ宇宙で一番のタイピストだ！大冒険完了！🌌";
        sound.playFanfare();
      } else {
        if (accuracy >= 90) {
          rank = "エリート うちゅう飛行士 級 🚀";
          message = "すごい！想さんの素晴らしいタイピング！次のステージでも大活躍まちがいなし！";
        } else {
          rank = "うちゅう探索員 級 🪐";
          message = "ぶじにステージをクリアしたよ！この調子で次のステージへしゅっぱつだ！";
        }
        sound.playCorrect();
      }
    } else {
      rank = "宇宙船 燃料ぎれ ☄️";
      message = "ざんねん！燃料がなくなってしまった。ゆっくりキーの場所を確認しながら再挑戦しよう！";
      sound.playWrong();
    }

    // リザルトUIへの反映
    document.getElementById('result-title').textContent = isClear ? `ステージ ${this.currentLevel} クリア！ 🎉` : "ミッションしっぱい 🛸";
    if (isClear && this.currentLevel === 6) {
      document.getElementById('result-title').textContent = "想さんの宇宙大冒険 完全制覇！ 🎉";
    }
    
    this.resultUi.score.textContent = this.score;
    this.resultUi.accuracy.textContent = `${accuracy}%`;
    this.resultUi.combo.textContent = this.maxCombo;
    this.resultUi.wpm.textContent = wpm;
    this.resultUi.rank.textContent = rank;
    this.resultUi.message.textContent = message;

    // ボタンの動的制御
    if (isClear) {
      if (this.currentLevel < 6) {
        this.nextStageBtn.style.display = 'block';
        this.retryBtn.style.display = 'none';
        this.gameClearBtn.style.display = 'none';
      } else {
        // 完全クリア
        this.nextStageBtn.style.display = 'none';
        this.retryBtn.style.display = 'none';
        this.gameClearBtn.style.display = 'block';
      }
    } else {
      // 失敗
      this.nextStageBtn.style.display = 'none';
      this.retryBtn.style.display = 'block';
      this.gameClearBtn.style.display = 'none';
    }

    this.showScreen('result');
  }
}

// ページ読み込み完了時にゲームを初期化
window.addEventListener('DOMContentLoaded', () => {
  window.gameInstance = new Game();
});

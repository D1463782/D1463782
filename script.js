// ===== 櫻花粒子背景 =====
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let petals = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Petal {
  constructor() {
    this.reset();
    this.y = Math.random() * canvas.height;
  }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = -10;
    this.size = Math.random() * 8 + 4;
    this.speedY = Math.random() * 1 + 0.5;
    this.speedX = Math.random() * 0.8 - 0.4;
    this.rotation = Math.random() * Math.PI * 2;
    this.rotSpeed = (Math.random() - 0.5) * 0.02;
    this.opacity = Math.random() * 0.4 + 0.15;
    const hue = Math.random() > 0.5 ? 340 : 300;
    this.color = `hsla(${hue}, 70%, 80%, ${this.opacity})`;
  }
  update() {
    this.y += this.speedY;
    this.x += this.speedX + Math.sin(this.y * 0.01) * 0.3;
    this.rotation += this.rotSpeed;
    if (this.y > canvas.height + 10) this.reset();
  }
  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, this.size, this.size * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

for (let i = 0; i < 30; i++) petals.push(new Petal());

function animatePetals() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  petals.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animatePetals);
}
animatePetals();

// ===== 故事資料 =====
const story = {
  // 節點 1：圖書館前的相遇
  start: {
    text: '四月的校園裡，櫻花正盛。你抱著一疊剛借的書走出圖書館，一個轉角——「啊！」你撞上了一個人，書本散落一地。\n\n抬頭一看，是一個溫柔微笑的人，手裡也拿著不少書。「沒事吧？」對方蹲下來幫忙撿書。\n\n你注意到散落的書中，有一本你最愛的小說——《星空下的約定》。',
    choices: [
      { text: '📚 蹲下來一起撿書，微笑著說：「謝謝你。」', next: 'node2a' },
      { text: '📖 指著那本小說說：「你也喜歡這本書嗎？」', next: 'node2b' },
      { text: '😅 匆忙道歉：「對不起！我趕著去上課！」然後快步離開', next: 'node2c' }
    ],
    depth: 1
  },

  // 節點 2a：一起撿書
  node2a: {
    text: '你們蹲在地上把書一本本撿起來。\n\n「我叫小雨，」對方笑著自我介紹，「中文系大二的，你呢？」\n\n你報上名字後，小雨看了看四周：「我本來想找個安靜的地方讀書，但圖書館今天人好多……」',
    choices: [
      { text: '🏫 「我知道一個頂樓的秘密角落，很安靜喔！要一起去嗎？」', next: 'node3a' },
      { text: '☕ 「不如去校門口的咖啡廳？我請你喝杯咖啡當作賠禮。」', next: 'node3b' }
    ],
    depth: 2
  },

  // 節點 2b：聊小說
  node2b: {
    text: '「《星空下的約定》！你也讀過嗎？！」對方的眼睛瞬間亮了起來。\n\n「讀過三遍了！」你激動地回答。\n\n接下來你們就站在圖書館門口，聊了整整二十分鐘關於那本小說的劇情和角色。對方叫小雨，是中文系的學生，笑起來的時候眼睛彎彎的，像月牙一樣。\n\n「我們應該組個讀書會，」小雨說，「學校裡能聊文學的人太少了。」',
    choices: [
      { text: '📝 「太棒了！我來建個群組，我們每週聊一本書！」', next: 'node3c' },
      { text: '📱 「先加個聯絡方式吧，我想推薦你更多好書！」', next: 'node3a' }
    ],
    depth: 2
  },

  // 節點 2c：匆忙離開
  node2c: {
    text: '你快步跑向教學樓，心裡有點歉疚。\n\n到了教室坐下，你驚訝地發現——剛才撞到的那個人，竟然走進了同一間教室，坐在你旁邊的位子。\n\n「又見面了，」對方微笑著轉過頭，「看來我們是同班的呢。我叫小雨。」\n\n你尷尬地笑了笑，心想：這也太巧了吧……',
    choices: [
      { text: '💬 趁老師還沒來，趕緊再次道歉並攀談起來', next: 'node3d' },
      { text: '😶 低下頭假裝翻課本，決定裝作不太在意', next: 'node3e' }
    ],
    depth: 2
  },

  // 節點 3a：秘密角落 / 交換聯絡方式 —— 開始熟悉
  node3a: {
    text: '接下來的幾個禮拜，你和小雨越來越常見面。有時候在圖書館一起讀書，有時候在校園的長椅上聊天。\n\n你發現小雨不只喜歡文學，還會彈吉他，而且笑點很低——你隨便講個冷笑話，小雨都會笑到肚子痛。\n\n某天傍晚，小雨突然嘆了口氣：「下個月的學校文藝祭，社團要我負責辦一個朗讀之夜，但我一個人忙不過來……」',
    choices: [
      { text: '🙋 「我來幫你！我雖然不會朗讀，但可以幫忙佈置和宣傳！」', next: 'node4a' },
      { text: '💭 「聽起來很厲害耶！加油，你一定可以的。」然後默默離開', next: 'node4b' }
    ],
    depth: 3
  },

  // 節點 3b：咖啡廳約會
  node3b: {
    text: '你們在校門口的小咖啡廳裡坐了一下午。\n\n小雨點了一杯焦糖拿鐵，你點了冰美式。聊著聊著，你發現你們喜歡的電影、音樂居然有好多重疊。\n\n「我還以為只有我一個人喜歡看老電影配下雨天呢，」小雨笑著說。\n\n臨走前，小雨在紙巾上畫了一隻兔子遞給你：「今天很開心，下次再一起喝咖啡吧！」',
    choices: [
      { text: '💕 小心收好紙巾，然後提議：「這週末有想看的電影嗎？一起去？」', next: 'node4a' },
      { text: '👋 收下紙巾微笑著說再見，但之後一直沒有主動聯絡', next: 'node4c' }
    ],
    depth: 3
  },

  // 節點 3c：成立讀書會
  node3c: {
    text: '你和小雨成立了一個兩人讀書會，取名叫「星空書社」。\n\n每週三晚上，你們會在圖書館的小討論室裡，分享這週讀了什麼書。慢慢地，也有其他同學加入了。\n\n但你最期待的，還是只有你和小雨兩個人的時候。那時候小雨會說一些特別真心的話，比如：「每次見到你，感覺世界都安靜下來了。」\n\n文藝祭快到了，小雨想辦一個公開朗讀活動……',
    choices: [
      { text: '📢 主動提出一起籌辦，和小雨並肩作戰', next: 'node4a' },
      { text: '📕 建議讓其他社員負責，你們繼續專注讀書就好', next: 'node4b' }
    ],
    depth: 3
  },

  // 節點 3d：課堂上道歉攀談
  node3d: {
    text: '「真的很不好意思剛才撞到你！」你小聲地說。\n\n小雨搖搖頭：「沒關係啊，倒是你的書沒摔壞吧？」\n\n你們在課堂上偷偷傳了好幾張紙條聊天。小雨在紙上畫了一個笑臉：「這堂課好無聊，但認識你讓今天變得有趣了 :)」\n\n下課後，你們自然地一起走出教室。\n\n「下個月有文藝祭，」小雨提到，「我負責辦朗讀之夜，但人手不夠……」',
    choices: [
      { text: '🤝 「算我一個！有什麼需要幫忙的儘管說。」', next: 'node4a' },
      { text: '📋 「聽起來很有趣，但我那天可能有事……」', next: 'node4b' }
    ],
    depth: 3
  },

  // 節點 3e：假裝不在意
  node3e: {
    text: '你低頭假裝看書，但腦海裡一直浮現小雨的微笑。\n\n接下來幾週的課上，你都刻意選了離小雨比較遠的座位。偶爾目光交錯，你會迅速移開。\n\n直到學期中考前，你在圖書館焦頭爛額地複習，小雨忽然出現在你面前：\n\n「嘿，你看起來快爆炸了。需要幫忙嗎？我這科考得還不錯的。」',
    choices: [
      { text: '📗 接受好意，終於打開心房和小雨好好聊一聊', next: 'node4a' },
      { text: '❌ 搖頭說不用，繼續維持距離', next: 'ending_miss' }
    ],
    depth: 3
  },

  // 節點 4a：並肩籌辦文藝祭 / 走近彼此
  node4a: {
    text: '你和小雨一起為文藝祭忙了整整兩個禮拜。\n\n你們一起跑文具店買裝飾用品、一起寫海報到深夜、一起在空教室裡練習朗讀的橋段。小雨朗讀詩的時候，聲音低低柔柔的，你偷偷看著，心跳得比平常快了一些。\n\n文藝祭前一天晚上，你們在空教室裡做最後準備。窗外是一片星空。\n\n小雨忽然說：「明天文藝祭，你會來看我朗讀嗎？有你在的話……我會更有勇氣。」',
    choices: [
      { text: '🌟 「當然會去。其實……我一直都很喜歡聽你說話。」', next: 'node5a' },
      { text: '🎪 「一定會去的！到時候我在台下幫你加油。」', next: 'node5b' }
    ],
    depth: 4
  },

  // 節點 4b：保持距離
  node4b: {
    text: '你選擇不介入太深。小雨看起來有點失落，但還是笑著說：「好吧，那你要來看活動喔。」\n\n文藝祭那天，你遠遠地在人群中看著小雨主持朗讀之夜。台上的小雨在燈光下發著光，你忽然有點後悔沒有站在旁邊。\n\n活動結束後，你走向小雨……',
    choices: [
      { text: '💐 「你剛才真的好厲害……其實我有話想對你說。」', next: 'node5a' },
      { text: '👏 「表演很棒！」簡單地讚美後就回去了', next: 'ending_friend' }
    ],
    depth: 4
  },

  // 節點 4c：失去聯繫
  node4c: {
    text: '你把那張畫著兔子的紙巾夾進了書裡，但一直沒有主動聯絡小雨。\n\n一次、兩次……你在校園裡偶爾會遠遠看到小雨的身影。每次都想走過去打招呼，卻又猶豫了。\n\n「下次再說吧」，你這樣告訴自己。\n\n直到某天，你發現那張紙巾上的兔子旁邊，其實還寫了一行小字：「希望我們還能再見面。」',
    choices: [
      { text: '📱 馬上去找小雨，要回聯絡方式', next: 'node5b' },
      { text: '😔 歎了口氣，覺得已經太遲了', next: 'ending_miss' }
    ],
    depth: 4
  },

  // 節點 5a：文藝祭之夜 —— 告白
  node5a: {
    text: '文藝祭的夜晚，校園裡掛滿了暖色的小燈泡。\n\n朗讀活動圓滿結束，觀眾們漸漸散去。你和小雨並肩走在校園的小路上，路旁的櫻花在微風裡輕輕搖曳。\n\n小雨停下腳步，轉過頭看著你：「今天謝謝你。不只是今天……從我們第一次遇見開始，你讓我的大學生活變得好不一樣。」\n\n夜風裡帶著花香，你感覺心臟砰砰跳動。\n\n這是一個做出抉擇的時刻——',
    choices: [
      { text: '💗 「小雨，我喜歡你。不是朋友的那種喜歡。」', next: 'ending_love' },
      { text: '🌸 牽起小雨的手，什麼也不說，就這樣安靜地走著', next: 'ending_love' },
      { text: '😊 「我也很開心認識你。」微笑，把感覺藏在心底', next: 'ending_secret' }
    ],
    depth: 5
  },

  // 節點 5b：在文藝祭偶遇
  node5b: {
    text: '文藝祭的校園像是被施了魔法，處處掛著彩燈，空氣裡飄著烤地瓜和棉花糖的香味。\n\n你正漫無目的地逛著，忽然有人從背後拍了拍你的肩膀。\n\n「嘿！居然在這裡遇到你！」是小雨，穿了一件你沒見過的白色外套，臉上帶著燦爛的笑容。\n\n「要不要一起逛？我正好一個人呢。」',
    choices: [
      { text: '🎆 「走吧！聽說等一下有煙火表演，一起去看！」', next: 'ending_love' },
      { text: '🫖 「好啊，先去喝杯熱可可暖暖身子吧。」', next: 'ending_secret' }
    ],
    depth: 5
  },

  // ===== 結局 =====

  // 結局 1：心意相通（HE）
  ending_love: {
    ending: true,
    title: '🌸 心意相通',
    badge: '❀ Happy Ending ❀',
    text: '櫻花瓣輕輕落在你們的肩上。\n\n小雨的眼眶微微泛紅，然後露出了你見過最好看的笑容：「其實……我也是。從在圖書館前遇見你的那天起。」\n\n那個春天的夜晚，在漫天的花瓣與星光裡，你們的故事正式開始了。\n\n不是結局，而是一個全新的起點。\n\n── 未完待續 ──'
  },

  // 結局 2：最好的朋友
  ending_friend: {
    ending: true,
    title: '☁️ 最好的朋友',
    badge: '✦ Friendship Ending ✦',
    text: '你和小雨成了最好的朋友。\n\n一起上課、一起吃午餐、一起在考試前臨時抱佛腳。你們之間有一種說不出的默契，好像什麼話都不用說就能明白。\n\n偶爾，你會在某個夕陽很美的傍晚想著：如果當初再勇敢一點，會不會不一樣？\n\n但轉頭看到正在笑的小雨，你覺得——這樣也很好。\n\n── 這也是一種幸福 ──'
  },

  // 結局 3：錯過的緣分
  ending_miss: {
    ending: true,
    title: '🍂 錯過的緣分',
    badge: '✧ Missed Ending ✧',
    text: '日子一天天過去，學期結束了，然後又是新的學期。\n\n你偶爾還是會在校園裡看到小雨的身影——在圖書館的長廊盡頭、在操場旁的櫻花樹下、在某堂你來不及選的通識課上。\n\n但你們再也沒有說過話。\n\n畢業典禮那天，你在人群裡找了很久，始終沒有找到那個熟悉的身影。\n\n你想，有些相遇，大概就是用來教會我們——\n\n珍惜每一次伸出手的機會。\n\n── 如果重來一次…… ──'
  },

  // 結局 4：暗藏心事
  ending_secret: {
    ending: true,
    title: '🌙 暗藏心事',
    badge: '✿ Secret Ending ✿',
    text: '你把那份喜歡小心翼翼地收在心底，像收藏一本珍貴的書。\n\n你和小雨的關係維持在一個溫暖又曖昧的距離。你們一起看了無數場電影、吃了無數頓晚餐、交換了無數本書……卻始終沒有人說破那層窗戶紙。\n\n直到某天，你在小雨還你的書裡，發現了一張紙條：\n\n「有些話我一直想說，卻怕說了就回不去了。」\n\n你看著紙條，嘴角不自覺地上揚了。\n\n也許……時機到了呢？\n\n── 故事，似乎還沒結束 ──'
  }
};

// ===== 遊戲邏輯 =====
let currentNode = 'start';
let maxDepth = 5;

function showScreen(screenId) {
  document.querySelectorAll('.card').forEach(el => el.classList.add('hidden'));
  const screen = document.getElementById(screenId);
  screen.classList.remove('hidden');
  // Re-trigger animation
  screen.style.animation = 'none';
  screen.offsetHeight; // force reflow
  screen.style.animation = '';
}

function updateProgress(depth) {
  const pct = Math.min((depth / maxDepth) * 100, 100);
  document.getElementById('progress-fill').style.width = pct + '%';
}

function renderStory(nodeKey) {
  const node = story[nodeKey];
  if (!node) return;

  if (node.ending) {
    showEnding(node);
    return;
  }

  showScreen('story-screen');
  updateProgress(node.depth);

  const textEl = document.getElementById('story-text');
  const choicesEl = document.getElementById('choices');

  // Convert newlines to HTML
  textEl.innerHTML = node.text.replace(/\n/g, '<br>');
  textEl.style.animation = 'none';
  textEl.offsetHeight;
  textEl.style.animation = '';

  choicesEl.innerHTML = '';
  node.choices.forEach((choice, i) => {
    const btn = document.createElement('button');
    btn.className = 'btn-choice';
    btn.textContent = choice.text;
    btn.onclick = () => {
      currentNode = choice.next;
      renderStory(choice.next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    btn.style.animationDelay = (i * 0.1) + 's';
    btn.style.opacity = '0';
    btn.style.animation = `fadeText 0.4s ease ${i * 0.1}s forwards`;
    choicesEl.appendChild(btn);
  });
}

function showEnding(node) {
  showScreen('ending-screen');
  document.getElementById('ending-title').textContent = node.title;
  document.getElementById('ending-badge').innerHTML = `<span>${node.badge}</span>`;
  document.getElementById('ending-text').innerHTML = node.text.replace(/\n/g, '<br>');
}

function startStory() {
  currentNode = 'start';
  renderStory('start');
}

function restartStory() {
  currentNode = 'start';
  showScreen('title-screen');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

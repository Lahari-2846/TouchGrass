// ===== STATE =====
let seconds = 0;
let currentLevel = 1;
let roastCount = 0;
let grassTouched = 0;

// ===== ROAST DATA =====
const levels = {
  1: {
    threshold: 0,
    badge: "LEVEL 1 — POLITELY CONCERNED",
    badgeBg: "#e8f4e8", badgeColor: "#2d5a27",
    char: "😊",
    title: "Hey, Just a Friendly Reminder!",
    messages: [
      "You've been on your phone for a bit. Maybe a quick stretch? Just a thought 🌿",
      "The outside world still exists. Clouds are happening. Birds too.",
      "Your phone will still be here after a walk. Pinky promise.",
      "Studies say looking at things more than 6 inches away is good for your eyes. Allegedly.",
      "No judgment here. We're all just vibing. Everything is fine. 🙂"
    ]
  },
  2: {
    threshold: 60,
    badge: "LEVEL 2 — PASSIVE AGGRESSIVE",
    badgeBg: "#fff3cd", badgeColor: "#856404",
    char: "😒",
    title: "Oh. Still Here. Cool.",
    messages: [
      "Wow. You're still here. Bold choice. Respect I guess. 😒",
      "The grass outside is literally free. FREE. And you chose this.",
      "Your houseplants have started a support group. Topic: abandonment.",
      "I'm not mad. I'm just disappointed. There's a difference.",
      "Birds don't do this. Birds go outside. Learn from birds."
    ]
  },
  3: {
    threshold: 180,
    badge: "LEVEL 3 — GENUINELY WORRIED",
    badgeBg: "#ffe5d0", badgeColor: "#8c4a20",
    char: "😟",
    title: "We Need to Have a Talk.",
    messages: [
      "Okay genuinely — are you okay? This is a lot. I'm asking as a friend.",
      "Your screen-to-grass ratio is statistically alarming right now.",
      "The neighbors have noticed. They're watching. From outside. Where they went.",
      "Even hermit crabs leave their shell sometimes. HERMIT CRABS.",
      "I've started a journal about your screen time. It's very sad."
    ]
  },
  4: {
    threshold: 300,
    badge: "LEVEL 4 — PERSONALLY ATTACKING",
    badgeBg: "#ffd5d5", badgeColor: "#8c1a1a",
    char: "😤",
    title: "Alright. We're Doing This.",
    messages: [
      "Your villain origin story is literally just staying inside too long.",
      "The WiFi router knows you better than your friends do. It doesn't like you.",
      "A park bench is waiting for you. It has given up. The bench gave up on you.",
      "Future archaeologists will find your fossil. Headline: held phone until end.",
      "Your search history, posture, and relationship with sunlight are all concerns."
    ]
  },
  5: {
    threshold: 480,
    badge: "LEVEL 5 — ABSOLUTELY DONE",
    badgeBg: "#ff006e", badgeColor: "white",
    char: "🤬",
    title: "WE ARE CALLING YOUR MOM.",
    messages: [
      "THAT'S IT. WE TRIED BEING NICE. WE TRIED EVERYTHING. AND YOU'RE STILL HERE.",
      "You have unlocked the final form of disappointing everyone including this app.",
      "The grass has filed a restraining order. Legally self defense at this point.",
      "I have drafted your eulogy. It starts with: died as they lived, chronically online.",
      "PUT. THE PHONE. DOWN. I AM BEGGING YOU WITH EVERYTHING I HAVE."
    ]
  }
};

// ===== AUDIO =====
const audioFiles = {
  1: ['audio/level1_1.m4a', 'audio/level1_2.m4a'],
  2: ['audio/level2_1.m4a', 'audio/level2_2.m4a'],
  3: ['audio/level3_1.m4a', 'audio/level3_2.m4a'],
  4: ['audio/level4_1.m4a', 'audio/level4_2.m4a'],
  5: ['audio/level5_1.m4a', 'audio/level5_2.m4a'],
  grass: ['audio/touchgrass.m4a']
};

let currentAudio = null;
let audioEnabled = true;

function playVoice(level) {
  if (!audioEnabled) return;
  if (currentAudio) { currentAudio.pause(); currentAudio.currentTime = 0; }
  const files = audioFiles[level];
  if (!files) return;
  const file = files[Math.floor(Math.random() * files.length)];
  currentAudio = new Audio(file);
  currentAudio.play().catch(() => console.log('Audio needs user interaction first'));
}

// ===== TIMER =====
setInterval(() => {
  seconds++;
  updateTimer();
  updateLevel();
  document.getElementById('statMinutes').textContent = Math.floor(seconds / 60);
}, 1000);

function updateTimer() {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  document.getElementById('timerDisplay').textContent = m + ':' + s;
}

function updateLevel() {
  let newLevel = 1;
  if (seconds >= levels[5].threshold) newLevel = 5;
  else if (seconds >= levels[4].threshold) newLevel = 4;
  else if (seconds >= levels[3].threshold) newLevel = 3;
  else if (seconds >= levels[2].threshold) newLevel = 2;

  if (newLevel !== currentLevel) {
    currentLevel = newLevel;
    applyLevel(currentLevel);
    showToast('🚨 ESCALATING TO LEVEL ' + currentLevel, currentLevel >= 4);
  }

  // Update progress bar
  const pct = Math.min(5 + (seconds / 600) * 95, 100);
  document.getElementById('levelBar').style.width = pct + '%';
  document.getElementById('statLevel').textContent = currentLevel;
}

function applyLevel(lvl) {
  const data = levels[lvl];
  document.body.className = 'level-' + lvl;

  const badge = document.getElementById('levelBadge');
  badge.textContent = data.badge;
  badge.style.background = data.badgeBg;
  badge.style.color = data.badgeColor;

  document.getElementById('character').textContent = data.char;
  document.getElementById('roastTitle').textContent = data.title;

  showNewRoast();
  playVoice(lvl);

  // Show mom button only at level 5
  const wrap = document.getElementById('momBtnWrap');
  if (lvl === 5) {
    wrap.innerHTML = '<button class="btn-mom" onclick="callMom()">📞 CALL MOM — FINAL WARNING</button>';
  } else {
    wrap.innerHTML = '';
  }
}

// ===== ROAST ENGINE =====
function showNewRoast() {
  const msgs = levels[currentLevel].messages;
  const msg = msgs[Math.floor(Math.random() * msgs.length)];
  const el = document.getElementById('roastMessage');
  el.style.opacity = '0';
  setTimeout(() => {
    el.textContent = msg;
    el.style.opacity = '1';
    el.style.transition = 'opacity 0.5s ease';
  }, 300);
  roastCount++;
  document.getElementById('statRoasts').textContent = roastCount;
}

// New roast every 20 seconds
setInterval(showNewRoast, 20000);

// ===== TOUCH GRASS =====
function touchGrass() {
  seconds = 0;
  currentLevel = 1;
  grassTouched++;
  document.getElementById('statGrass').textContent = grassTouched;
  document.getElementById('momBtnWrap').innerHTML = '';
  applyLevel(1);
  updateTimer();
  playVoice('grass');
  showToast('🌿 YOU TOUCHED GRASS. PROUD OF YOU.');
}

// ===== SKIP LEVEL (demo button) =====
function skipLevel() {
  const thresholds = [0, 60, 180, 300, 480, 600];
  seconds = thresholds[currentLevel] + 1;
  updateLevel();
  updateTimer();
}

// ===== MOM MODAL =====
function callMom() {
  document.getElementById('momTime').textContent = Math.floor(seconds / 60);
  document.getElementById('momRoasts').textContent = roastCount;
  document.getElementById('momModal').classList.add('show');
}

function closeMom() {
  document.getElementById('momModal').classList.remove('show');
  touchGrass();
}

// ===== TOAST =====
function showToast(msg, danger = false) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast' + (danger ? ' danger' : '');
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 4000);
}

// ===== START =====
applyLevel(1);
showNewRoast();


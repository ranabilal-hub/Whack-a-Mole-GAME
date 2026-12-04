// Shortcut: $('score') is the same as document.getElementById('score')
const $ = id => document.getElementById(id);

// Settings for each level:
// time  = seconds in the game
// stay  = how long a mole stays up (milliseconds)
// gap   = how often a new mole can pop up (milliseconds)
// max   = most moles on screen at the same time
// bomb, gold, clock = chance of that item (0.10 means 10%)
const LEVELS = {
  easy:   { label: 'Easy',   time: 40, stay: 1200, gap: 1000, max: 1, bomb: 0.10, gold: 0.06, clock: 0.05 },
  medium: { label: 'Medium', time: 30, stay: 900,  gap: 700,  max: 2, bomb: 0.15, gold: 0.07, clock: 0.04 },
  hard:   { label: 'Hard',   time: 25, stay: 650,  gap: 500,  max: 2, bomb: 0.22, gold: 0.08, clock: 0.03 }
};

// The emoji shown for each item
const ICON = { mole: '🐹', gold: '🐹', bomb: '💣', clock: '⏰' };

// Variables that change while the game runs
let level = 'medium';
let score = 0;
let timeLeft = 0;
let combo = 0;          // hits in a row
let playing = false;
let paused = false;
let spawnTimer;         // timer that makes moles pop up
let clockTimer;         // timer that counts the seconds
const holes = [];       // list of all 9 holes

// ---------- Best score (saved in the browser for each level) ----------
function getBest() {
  return Number(localStorage.getItem('best-' + level)) || 0;
}
function showBest() {
  $('bestStart').textContent = getBest();
  $('bestLevel').textContent = LEVELS[level].label;
}

// ---------- Screens ----------
// Shows either the start screen or the game screen
function showScreen(name) {
  $('start').classList.toggle('hidden', name !== 'start');
  $('game').classList.toggle('hidden', name !== 'game');
  if (name === 'start') showBest();
}

// ---------- Choosing a level ----------
document.querySelectorAll('.lvl').forEach(btn => {
  btn.addEventListener('click', () => {
    level = btn.dataset.level;
    document.querySelectorAll('.lvl').forEach(b => b.classList.toggle('on', b === btn));
    showBest();
  });
});

// ---------- Build the 9 holes ----------
// A loop creates the holes instead of writing 9 of them in HTML
for (let i = 0; i < 9; i++) {
  const cell = document.createElement('div');
  cell.className = 'cell';
  cell.innerHTML = '<button class="hole"><span class="mole"></span></button>';
  $('grid').appendChild(cell);

  // h keeps everything about one hole. type is null when the hole is empty.
  const h = { cell: cell, mole: cell.querySelector('.mole'), type: null, timer: null };
  cell.querySelector('.hole').addEventListener('click', () => whack(h));
  holes.push(h);
}

// ---------- Making moles pop up ----------
// Runs again and again (every "gap" milliseconds) while the game is on
function spawn() {
  if (paused) return;
  const free = holes.filter(h => h.type === null);   // empty holes
  const busy = holes.length - free.length;           // holes with something in them
  if (free.length > 0 && busy < LEVELS[level].max) {
    show(free[Math.floor(Math.random() * free.length)]);
  }
}

// Decides what appears in a hole, using the chances from LEVELS
function show(h) {
  const L = LEVELS[level];
  const r = Math.random();   // random number from 0 to 1
  let type = 'mole';
  if (r < L.bomb) type = 'bomb';
  else if (r < L.bomb + L.gold) type = 'gold';
  else if (r < L.bomb + L.gold + L.clock) type = 'clock';

  h.type = type;
  h.mole.textContent = ICON[type];
  h.mole.className = 'mole up ' + type;          // "up" makes it slide out (see CSS)
  h.timer = setTimeout(() => hide(h), L.stay);   // hide it after a short time
}

// Hides whatever is in a hole
function hide(h) {
  clearTimeout(h.timer);
  h.type = null;
  h.mole.classList.remove('up');
}

// ---------- Screen updates ----------
// 10+ hits in a row = 3x points, 5+ = 2x points, otherwise 1x
function multiplier() {
  if (combo >= 10) return 3;
  if (combo >= 5) return 2;
  return 1;
}

function updateScreen() {
  $('score').textContent = score;
  $('time').textContent = timeLeft;
  $('combo').textContent = 'x' + multiplier();
}

// Small text like "+1" that floats up from a hole
function popup(h, text, kind) {
  const p = document.createElement('div');
  p.className = 'popup ' + kind;
  p.textContent = text;
  h.cell.appendChild(p);
  setTimeout(() => p.remove(), 800);
}

// ---------- Clicking a hole ----------
function whack(h) {
  if (!playing || paused) return;

  // Empty hole = miss, combo is lost
  if (h.type === null) {
    combo = 0;
    updateScreen();
    return;
  }

  const type = h.type;
  hide(h);

  if (type === 'bomb') {
    score = Math.max(0, score - 3);   // lose 3 points, but never go below 0
    combo = 0;
    popup(h, '-3', 'bad');
  } else if (type === 'clock') {
    combo++;
    timeLeft += 3;
    popup(h, '+3s', 'good');
  } else {
    combo++;
    // mole = 1 point, golden mole = 5 points, multiplied by the combo
    const points = (type === 'gold' ? 5 : 1) * multiplier();
    score += points;
    popup(h, '+' + points, type === 'gold' ? 'gold' : 'good');
  }
  updateScreen();
}

// ---------- Starting and stopping ----------
function startGame() {
  stopGame();
  score = 0;
  combo = 0;
  timeLeft = LEVELS[level].time;
  playing = true;
  paused = false;

  $('gameOver').classList.add('hidden');
  $('pauseBtn').textContent = 'Pause';
  $('grid').classList.remove('paused');
  $('best').textContent = getBest();
  showScreen('game');
  updateScreen();

  spawnTimer = setInterval(spawn, LEVELS[level].gap);

  // Every 1 second the time goes down by 1
  clockTimer = setInterval(() => {
    if (paused) return;
    timeLeft--;
    updateScreen();
    if (timeLeft <= 0) endGame();
  }, 1000);
}

// Stops the timers and hides all moles
function stopGame() {
  playing = false;
  clearInterval(spawnTimer);
  clearInterval(clockTimer);
  holes.forEach(hide);
}

// Runs when the time is over
function endGame() {
  stopGame();

  const oldBest = getBest();
  const name = LEVELS[level].label;
  if (score > oldBest) {
    localStorage.setItem('best-' + level, score);
    $('feedback').textContent = 'New best on ' + name + '!';
  } else {
    $('feedback').textContent = 'Your best on ' + name + ': ' + oldBest;
  }

  $('finalScore').textContent = score;
  // The title depends on the score
  if (score >= 40) $('rank').textContent = 'Garden legend!';
  else if (score >= 25) $('rank').textContent = 'Mole master!';
  else if (score >= 15) $('rank').textContent = 'Sharp reflexes!';
  else if (score >= 8) $('rank').textContent = 'Getting there';
  else $('rank').textContent = 'Keep practicing';

  $('gameOver').classList.remove('hidden');
}

// Pause / Resume
function togglePause() {
  if (!playing) return;
  paused = !paused;
  $('pauseBtn').textContent = paused ? 'Resume' : 'Pause';
  $('grid').classList.toggle('paused', paused);
  if (paused) holes.forEach(hide);
}

function toMenu() {
  stopGame();
  $('gameOver').classList.add('hidden');
  showScreen('start');
}

// ---------- Buttons ----------
$('playBtn').addEventListener('click', startGame);
$('playAgain').addEventListener('click', startGame);
$('pauseBtn').addEventListener('click', togglePause);
$('quitBtn').addEventListener('click', toMenu);
$('menuBtn').addEventListener('click', toMenu);

showBest();

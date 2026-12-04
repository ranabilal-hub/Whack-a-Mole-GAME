# 🔨 Whack-a-Mole

A browser game made with HTML, CSS and JavaScript. Moles pop out of holes in a garden and the player has to hit them before time runs out.

Made as an ICT Final Project at FAST-NUCES Karachi. It needs no libraries, no installation and no server.

## ✨ Features

- Start screen with a guide that explains every item
- Three difficulty levels: Easy, Medium and Hard
- Special items: Golden Mole, Clock and Bomb
- Combo multiplier for hits in a row
- Best score saved for each level (using `localStorage`)
- Pause / Resume button
- Hammer cursor and floating score text
- Game-over screen with a rank and your best score
- Works on desktop and mobile

## 🎮 How to Play

1. Choose a difficulty: Easy, Medium or Hard.
2. Press **Play**.
3. Click or tap the moles when they pop up.
4. Avoid the bombs.
5. Score as many points as you can before the timer reaches zero.

## 🏆 Scoring

| Item | Result |
|---|---|
| 🐹 Mole | +1 point |
| 🐹 Golden Mole | +5 points |
| ⏰ Clock | +3 seconds |
| 💣 Bomb | -3 points and combo lost |
| Empty hole | combo lost |

**Combo:** 5 hits in a row = 2x points, 10 hits in a row = 3x points.

## ⚡ Difficulty Levels

| Setting | Easy | Medium | Hard |
|---|---|---|---|
| Time | 40s | 30s | 25s |
| Moles at once | 1 | 2 | 2 |
| Mole stays up | 1.2s | 0.9s | 0.65s |
| New mole every | 1.0s | 0.7s | 0.5s |
| Bomb chance | 10% | 15% | 22% |
| Golden mole chance | 6% | 7% | 8% |
| Clock chance | 5% | 4% | 3% |

The chance is the probability that a new pop-up is that item. All other pop-ups are normal moles.

## 🥇 Ranks (shown at game over)

| Score | Rank |
|---|---|
| 40+ | Garden legend! |
| 25+ | Mole master! |
| 15+ | Sharp reflexes! |
| 8+ | Getting there |
| Below 8 | Keep practicing |

## 🚀 Run the Game

1. Download or clone the project folder.
2. Open `index.html` in any modern browser.

The Fredoka font loads from Google Fonts when online. Offline, the game uses a similar rounded font.

## 📁 Project Structure

```
Whack-a-Mole/
├── index.html   # Start screen, game screen and game-over box
├── style.css    # Garden look, layout and animations
├── script.js    # Game logic, levels, scoring and best score
└── README.md    # Project documentation
```

## ⚙️ How It Works

- `LEVELS`: an object at the top of `script.js` with the settings of each level (time, speed, chances). Change numbers here to change difficulty.
- `spawn()` and `show()`: pick a random empty hole and decide which item appears.
- `whack()`: runs when a hole is clicked. Handles misses, bombs, clocks, combo and score.
- `multiplier()`: gives 1x, 2x or 3x depending on the combo.
- `startGame()` and `endGame()`: start the two timers (one for moles, one for the clock) and stop them when time is over.
- `getBest()`: reads the best score of the current level from `localStorage`. `endGame()` saves a new best score.

## 🎨 Customize

- Difficulty: edit the `LEVELS` object in `script.js`.
- Colors: edit the variables in `:root` at the top of `style.css`.
- Icons: change the emojis in the `ICON` object in `script.js`.

## 🧠 Concepts Used

HTML5, CSS3 (Grid, Flexbox, animations, variables), JavaScript, DOM manipulation, event handling, timers (`setTimeout` / `setInterval`), `localStorage`, responsive design.

## 👨‍💻 Project Team

FAST-NUCES Karachi

- Zohair Abbas
- Rana Bilal
- Shahriyar Rehman

---

Developed as an ICT Final Project.

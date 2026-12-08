<div align="center">

<br>

<img src="docs/ollo.svg" alt="Ollo, the friendly orange octopus mascot of T3 Tic Tac Toe, a free online Tic Tac Toe game" width="120">

# T3 · Tic Tac Toe

### Free online Tic Tac Toe game with an unbeatable AI octopus named Ollo 🐙

Play Tic Tac Toe against the computer, pass the phone to a friend, and watch your coins grow.<br>
No download, no sign-up. Just open the link and play in your browser.

<br>

[![Play Tic Tac Toe in your browser](https://img.shields.io/badge/▶_Play_in_your_browser-f58220?style=for-the-badge&logoColor=white)](https://puzzle-path.vercel.app)
&nbsp;
![Vanilla JavaScript](https://img.shields.io/badge/Vanilla_JavaScript-191c21?style=for-the-badge&logo=javascript&logoColor=f58220)
&nbsp;
![Deployed on Vercel](https://img.shields.io/badge/Deployed_on-Vercel-191c21?style=for-the-badge&logo=vercel&logoColor=white)
&nbsp;
![No dependencies](https://img.shields.io/badge/Dependencies-0-191c21?style=for-the-badge&labelColor=191c21&color=80b89a)

<br>

<a href="https://puzzle-path.vercel.app">
  <img src="docs/preview.svg" alt="Animated preview of the T3 Tic Tac Toe website: Ollo the octopus plays a round and the player wins three in a row" width="760">
</a>

<sub>↑ A live peek at a round. Click it to play for real.</sub>

<br>

</div>

---

## ✨ What is T3?

**T3** is a modern take on the classic **Tic Tac Toe** (also known as *noughts and crosses*). It is a free, lightweight **Tic Tac Toe website** you play right in your browser, so there is no install, no sign-up, and it loads fast on mobile and desktop.

I wanted a browser game that feels polished and alive: soft dark colors, smooth little animations, tiny sound effects, and a friendly mascot who actually talks to you while you play. That is how **Ollo the octopus** was born.

Ready for a quick game? Meet Ollo and see how many rounds you can win! 🐙🧡

<div align="center">

<img src="docs/screenshot.png" alt="T3 Tic Tac Toe home screen showing Play Ollo, Play online and Pass and play modes in a dark orange theme" width="260">

<sub>The home screen on a phone</sub>

</div>

---

## 🐙 Meet Ollo

<table>
<tr>
<td width="140" align="center"><img src="docs/ollo.svg" alt="Ollo the octopus, your Tic Tac Toe computer opponent" width="120"></td>
<td>

**Ollo** is your opponent and your cheerleader. Ollo blinks, bobs along, and reacts to every move with little lines like *"Hmm, thinking…"* or *"Your move."* When you win, Ollo gives you a big smile (and some coins).

Pick how Ollo plays, from a dreamy beginner to a calm, perfect strategist. The skill levels are right below.

</td>
</tr>
</table>

---

## 🎮 Game Modes

| Mode | What it is | Best for |
|---|---|---|
| 🐙 **Play Ollo** | Offline Tic Tac Toe against the computer, with three skill levels | Solo practice, earning coins |
| 🌐 **Play online** | Quick match or a private room with a 4-character code | Playing a friend from afar |
| 👥 **Pass and play** | Two players, one screen, custom names | Sitting together on the sofa |

### Meet Ollo's skill levels (easy, medium and unbeatable AI)

| Level | Personality | How it plays |
|---|---|---|
| **Drifting** | Relaxed and a bit dreamy | Picks squares at random |
| **Sharp** | Smart, but still human | Wins and blocks when it can, likes the center and corners, and makes the occasional slip |
| **Unbeatable** | Perfectly calm, never loses | Uses the [minimax algorithm](https://en.wikipedia.org/wiki/Minimax) to look at every possible future. The best you can get is a draw |

---

## 🪙 Coins, Ranks & Leaderboard

Every finished round earns you something.

| Result | vs Ollo | Online |
|---|---|---|
| Win | **+10** coins | **+15** coins |
| Draw | **+3** coins | **+5** coins |

Your wins level you up through five ranks:

`Rookie` → `Regular` → `Challenger` → `Expert` → `Champion`

Your record (played, won, lost, drawn, win rate) and your coins are saved on your own device, so they are still there next time you visit.

---

## 🎨 Three Themes (Dark Mode Tic Tac Toe)

Pick the mood that suits you from the leaderboard sheet.

| Theme | Vibe |
|---|---|
| 🔥 **Ember** | Warm orange on charcoal (the default) |
| 🌊 **Ocean** | Cool aqua on deep navy |
| 🌸 **Sakura** | Soft pink on dusky plum |

---

## 🌿 Made to Be Comfortable

- **Mobile first.** Works in any modern browser. Big tap targets, safe-area support for notched phones, and a layout that fits small screens.
- **Sound effects** you can switch off at any time.
- **Calm mode** that turns off all motion. T3 also respects your device's *reduced motion* setting.
- **Accessible controls.** Keyboard focus styles, labelled squares, and proper switch and button roles.
- **Private by design.** No accounts, no tracking, no ads. Your progress stays in your browser.

---

## 🚀 Run It Yourself

T3 is one HTML file, so there is nothing to install.

```bash
# 1. Clone the repo
git clone YOUR_GITHUB_REPOSITORY_URL
cd YOUR_REPOSITORY_NAME

# 2. Open it
open index.html          # macOS
# start index.html       # Windows
# xdg-open index.html    # Linux
```

Prefer to run it on a local web server?

```bash
npx serve .
```

### Deploy to Vercel in a minute

1. Push the project to GitHub.
2. Import the repo on [vercel.com](https://vercel.com/new).
3. Click **Deploy**. That is it. 🎉

---

## 🌐 About Online Play

Online matches (quick match and private rooms) use a real-time room feature that only exists on certain hosting environments. Where it is not available, for example on a regular public link, the card simply shows **"Unavailable here"**, and **Play Ollo** and **Pass and play** keep working perfectly.

---

## 🧠 Under the Hood

| Piece | How it works |
|---|---|
| **Structure** | One self-contained `index.html` with inline CSS and JavaScript |
| **Computer player** | Minimax search for Unbeatable, simple heuristics for Sharp, random moves for Drifting |
| **Visuals** | Hand-drawn inline SVG for Ollo, X and O, with CSS variables powering the themes |
| **Sound** | Tiny synthesized tones using the Web Audio API, so no audio files are needed |
| **Storage** | `localStorage` for stats, coins, theme and settings |

---

## ❓ FAQ

**Is T3 Tic Tac Toe free to play?**
Yes. It is 100% free, with no ads, no accounts and no downloads.

**Can I play Tic Tac Toe against the computer?**
Yes. Choose **Play Ollo** and pick Drifting, Sharp or Unbeatable.

**Can I beat the unbeatable AI?**
Ollo's Unbeatable level uses the minimax algorithm, so the best result you can get is a draw.

**Can I play with a friend on the same phone?**
Yes. Choose **Pass and play**, enter two names, and take turns on one screen.

**Does it work on mobile?**
Yes. T3 is mobile friendly and runs in any modern browser on phones, tablets and desktops.

---

## 🗂 Project Structure

```text
.
├── index.html        # the whole game
├── docs/
│   ├── preview.svg       # animated gameplay preview
│   ├── ollo.svg          # animated mascot
│   └── screenshot.png
└── README.md
```

---

## 💡 Ideas for Later

- [ ] More Ollo outfits to buy with coins
- [ ] A bigger board mode (4×4)
- [ ] Daily challenges
- [ ] Shareable links for your win streak

Have an idea? Open an issue. I would love to hear it. 💌

---

## 🤝 Contributing

Contributions, bug reports and kind suggestions are always welcome.

1. Fork the project
2. Create a branch: `git checkout -b feature/cute-idea`
3. Commit your changes: `git commit -m "Add cute idea"`
4. Push: `git push origin feature/cute-idea`
5. Open a pull request

---

## 📄 License

Released under the [MIT License](LICENSE). Use it, learn from it, make it your own.

---

## 🔗 Find the Creator

<div align="center">

[![GitHub](https://img.shields.io/badge/GitHub-MIAOXII-191c21?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MIAOXII)
[![Portfolio](https://img.shields.io/badge/Portfolio-MIAOXII-f58220?style=for-the-badge&logo=vercel&logoColor=white)](https://miaoxii.vercel.app/)
[![Instagram](https://img.shields.io/badge/Instagram-miaoxiicode-191c21?style=for-the-badge&logo=instagram&logoColor=E4405F)](https://instagram.com/miaoxiicode)
[![X](https://img.shields.io/badge/X-miaoxiicode-191c21?style=for-the-badge&logo=x&logoColor=white)](https://x.com/miaoxiicode)

</div>

---

<div align="center">

Made with 🧡 and a lot of octopus puns.

**If T3 made you smile, a ⭐ on the repo would make my day.**

<sub>Tags: tic tac toe website · play tic tac toe online free · noughts and crosses · play vs computer · minimax · unbeatable AI · pass and play · free online game · browser game · website · mobile friendly · vanilla javascript · single file game · dark mode</sub>

<br>

Created by [MIAOXII](https://github.com/MIAOXII)

</div>

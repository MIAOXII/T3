<div align="center">

<img src="docs/ollo-octopus-mascot.png" alt="Ollo, the orange octopus mascot and AI opponent of T3 Tic Tac Toe" width="130">

# T3 · Tic Tac Toe

### Free online Tic Tac Toe with Ollo, an unbeatable AI octopus 🐙

Play Tic Tac Toe against the computer, pass the phone to a friend, earn coins and climb the ranks.<br>
No download, no sign-up. Open the link and play in your browser.

[![Play T3 Tic Tac Toe](https://img.shields.io/badge/▶_Play_T3_now-f58220?style=for-the-badge&logoColor=white)](https://t3-tictactoe.vercel.app/)
&nbsp;
[![Portfolio](https://img.shields.io/badge/Portfolio-miaoxii.vercel.app-191c21?style=for-the-badge&logo=vercel&logoColor=white)](https://miaoxii.vercel.app/)
&nbsp;
![Vanilla JavaScript](https://img.shields.io/badge/Vanilla_JavaScript-191c21?style=for-the-badge&logo=javascript&logoColor=f58220)
&nbsp;
![Dependencies](https://img.shields.io/badge/Dependencies-0-191c21?style=for-the-badge&labelColor=191c21&color=80b89a)

<a href="https://t3-tictactoe.vercel.app/">
  <img src="og-image.png" alt="T3 Tic Tac Toe: free online game with Ollo the octopus, shown in three dark themes" width="760">
</a>

</div>

---

## ✨ About T3

**T3** is a modern, mobile-first **Tic Tac Toe website** (also known as noughts and crosses) built with plain HTML, CSS and JavaScript. It loads fast, works on every modern browser, and keeps your progress on your own device.

The goal was a browser game that feels polished and alive: soft dark colors, smooth micro-animations, synthesized sound effects and a friendly mascot, **Ollo the octopus**, who reacts to every move.

<div align="center">
<img src="docs/t3-tic-tac-toe-gameplay-vs-ollo-ai.png" alt="Playing Tic Tac Toe against Ollo the AI octopus in T3" width="260">
<br><sub>A round against Ollo</sub>
</div>

---

## 🎮 Game modes

| Mode | What it is | Best for |
|---|---|---|
| 🐙 **Play Ollo** | Offline Tic Tac Toe vs the computer, three skill levels | Solo play, earning coins |
| 👥 **Pass and play** | Two players, one screen, custom names | Sitting together |
| 🌐 **Play online** | Quick match or a private room with a 4-character code | Playing a friend remotely |

### Ollo's skill levels (easy, medium and unbeatable AI)

| Level | How it plays |
|---|---|
| **Drifting** | Picks squares at random |
| **Sharp** | Wins and blocks when it can, prefers the center and corners, makes the occasional slip |
| **Unbeatable** | Uses the [minimax algorithm](https://en.wikipedia.org/wiki/Minimax) to search every future. The best you can get is a draw |

---

## 🎨 Three dark themes

<div align="center">

| Ember | Ocean | Sakura |
|:---:|:---:|:---:|
| <img src="docs/t3-tic-tac-toe-ember-theme-home-screen.png" alt="T3 Tic Tac Toe Ember theme: orange on charcoal dark mode home screen" width="200"> | <img src="docs/t3-tic-tac-toe-ocean-theme-home-screen.png" alt="T3 Tic Tac Toe Ocean theme: aqua on deep navy dark mode home screen" width="200"> | <img src="docs/t3-tic-tac-toe-sakura-theme-home-screen.png" alt="T3 Tic Tac Toe Sakura theme: soft pink on dusky plum home screen" width="200"> |
| Warm orange on charcoal | Cool aqua on deep navy | Soft pink on dusky plum |

</div>

---

## 🪙 Coins, ranks and leaderboard

| Result | vs Ollo | Online |
|---|---|---|
| Win | **+10** coins | **+15** coins |
| Draw | **+3** coins | **+5** coins |

Wins level you up through five ranks: `Rookie` → `Regular` → `Challenger` → `Expert` → `Champion`. Your record (played, won, lost, drawn, win rate) and coins are saved in `localStorage`.

<div align="center">
<img src="docs/t3-leaderboard-ranks-and-theme-picker.png" alt="T3 leaderboard with ranks, player record and theme picker" width="260">
<br><sub>Leaderboard, record and theme picker</sub>
</div>

---

## 🌿 Built to be comfortable

- **Mobile first:** big tap targets, safe-area support for notched phones, layout that fits small screens.
- **Accessible:** keyboard focus styles, labelled controls, switch and button roles.
- **Calm mode** turns off all motion, and T3 respects the device's *reduced motion* setting.
- **Sound effects** are synthesized with the Web Audio API and can be switched off.
- **Private by design:** no accounts, no tracking, no ads.
- **SEO ready:** semantic HTML, Open Graph and Twitter cards, JSON-LD (WebSite, VideoGame, Person, FAQPage), sitemap with images, web manifest and full favicon set.

---

## 🚀 Run it yourself

```bash
git clone https://github.com/MIAOXII/T3.git
cd T3
npx serve .
```

Or open `index.html` directly in a browser. No build step, no dependencies.

### Deploy to Vercel in a minute

1. Push the project to GitHub.
2. Import the repo on [vercel.com/new](https://vercel.com/new).
3. Click **Deploy**.

---

## 🧠 Under the hood

| Piece | How it works |
|---|---|
| **Structure** | `index.html` + `style.css` + `script.js`, zero dependencies |
| **Computer player** | Minimax for Unbeatable, heuristics for Sharp, random moves for Drifting |
| **Visuals** | Hand-drawn inline SVG for Ollo, X and O; CSS variables power the themes |
| **Sound** | Synthesized tones via the Web Audio API, no audio files |
| **Storage** | `localStorage` for stats, coins, theme and settings |

```text
.
├── index.html              # markup, SEO metadata, JSON-LD
├── style.css               # styles and themes
├── script.js               # game logic, AI, UI
├── favicon.ico / .svg      # favicons
├── apple-touch-icon.png    # iOS icon
├── icon-192.png / icon-512.png / icon-maskable-512.png
├── og-image.png            # social sharing image (1200x630)
├── site.webmanifest        # PWA manifest
├── robots.txt / sitemap.xml
├── vercel.json             # headers and caching
└── docs/                   # screenshots, mascot, preview
```

---

## ❓ FAQ

**Is T3 Tic Tac Toe free to play?**
Yes. 100% free, with no ads, no accounts and no downloads.

**Can I play Tic Tac Toe against the computer?**
Yes. Choose **Play Ollo** and pick Drifting, Sharp or Unbeatable.

**Can I beat the unbeatable AI?**
No. Unbeatable Ollo uses minimax, so the best result is a draw.

**Can I play with a friend on the same phone?**
Yes. Choose **Pass and play**, enter two names and take turns.

**Does T3 have online multiplayer?**
Quick match and private room codes appear when the real-time lobby is available. Play Ollo and Pass and play work everywhere.

**Does it work on mobile?**
Yes. T3 is mobile-first and runs in any modern browser.

---

## 🗂 More projects by Miaoxii

Explore the full collection in the **[portfolio](https://miaoxii.vercel.app/#projects)**:

| Project | Stack |
|---|---|
| **T3 · Tic Tac Toe** ([play](https://t3-tictactoe.vercel.app/)) | HTML, CSS, JavaScript |
| Netflix, Amazon and Starbucks website recreations | HTML, CSS, JavaScript |
| Porsche website recreation | HTML, CSS |
| TastyTap, QR restaurant ordering system | PHP, Node.js, MySQL, HTML, CSS, JavaScript |
| Floral Vale, a floral website | HTML, CSS, JavaScript |
| RIV (Rhythm In Vocal), a vocal music platform | HTML, CSS, JavaScript |

---

## 📄 License

Released under the [MIT License](LICENSE). Use it, fork it, make it your own.

---

## 🔗 Find the creator

<div align="center">

**Miaoxii** · Frontend Developer & Web Designer

[![Portfolio](https://img.shields.io/badge/Portfolio-miaoxii.vercel.app-f58220?style=for-the-badge&logo=vercel&logoColor=white)](https://miaoxii.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-MIAOXII-191c21?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MIAOXII)
[![Instagram](https://img.shields.io/badge/Instagram-miaoxiicode-191c21?style=for-the-badge&logo=instagram&logoColor=E4405F)](https://www.instagram.com/miaoxiicode/)
[![X](https://img.shields.io/badge/X-miaoxiicode-191c21?style=for-the-badge&logo=x&logoColor=white)](https://x.com/miaoxiicode)

Made with 🧡 and a lot of octopus puns. If T3 made you smile, a ⭐ on the repo would make my day.

<sub>Tags: tic tac toe · play tic tac toe online free · tic tac toe vs computer · unbeatable AI · minimax · noughts and crosses · pass and play · browser game · dark mode game · vanilla JavaScript · Ollo octopus · Miaoxii · frontend developer portfolio</sub>

</div>

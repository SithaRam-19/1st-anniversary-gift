# 💖 Anniversary Gift App

A beautiful, premium web application built with **React + Vite + Tailwind CSS** as a heartfelt digital gift for a 1st wedding anniversary.

---

## ✨ Features

- 🌹 **Romantic Landing Screen** — animated petals, glowing heart, ambient rings
- ✍️ **Typing Effect** — "To the love of my life..." types out letter by letter
- 💖 **Floating Hearts** — hearts and love emojis rise continuously in the background
- 🤗😘💃 **Interactive Buttons** — Hug, Kiss, Dance with particle burst animations
- 💌 **Love Letter** — animated accordion reveal with handwritten-style typography
- ✨ **Memory Carousel** — auto-cycling romantic moments with dot navigation
- 🎁 **Open Surprise Button** — leads to the final celebration screen
- 🎊 **Confetti Explosion** — full screen confetti on the surprise reveal
- 💃 **Dance Animation** — emojis dance to celebrate
- 📜 **Animated Vows** — 6 promises slide in one by one
- 💕 **Final Love Message** — a glowing card with the ultimate message

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Navigate to project folder
cd anniversary-gift

# Install dependencies
npm install

# Start the development server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
anniversary-gift/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── src/
    ├── main.jsx              # App entry point
    ├── App.jsx               # Screen orchestrator & transitions
    ├── index.css             # Global styles & keyframe animations
    ├── hooks/
    │   └── useTypingEffect.js   # Custom typing animation hook
    └── components/
        ├── LandingScreen.jsx    # Screen 1 — Romantic intro
        ├── MainGift.jsx         # Screen 2 — Interactive gift
        ├── SurpriseScreen.jsx   # Screen 3 — Final celebration
        ├── FloatingHearts.jsx   # Background floating hearts
        ├── StarField.jsx        # Twinkling star background
        └── Confetti.jsx         # Celebration confetti burst
```

---

## 🎨 Personalization Tips

1. **Name** — In `MainGift.jsx` change `"My Dearest Love"` to your wife's name
2. **Letter** — Edit the paragraphs in the love letter accordion in `MainGift.jsx`
3. **Memories** — Update the `MOMENTS` array in `MainGift.jsx` with your real memories
4. **Vows** — Customize the `VOWS` array in `SurpriseScreen.jsx`
5. **Colors** — The theme variables are in `index.css` under `:root`

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite 5 | Build tool & dev server |
| Tailwind CSS 3 | Utility-first styling |
| Google Fonts | Playfair Display, Dancing Script, Lato |

---

Made with 💖 for the most special person in the world.

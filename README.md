# 🌌 Val-Verso — Interactive Birthday Invitation

<div align="center">

**🌐 Language:** **English** · [Español](./README.es.md)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Firebase Hosting](https://img.shields.io/badge/Firebase_Hosting-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Google Fonts](https://img.shields.io/badge/Google_Fonts-4285F4?style=for-the-badge&logo=google&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=for-the-badge)
![Version](https://img.shields.io/badge/Version-1.0.0-blue?style=for-the-badge)

**An interactive web invitation with a multiverse theme for the "Val-Verso" birthday celebration. 3D animated envelope, polaroid photo galleries, real-time countdowns and embedded map — all without frameworks.**

[Demo](#-demo) · [Features](#-features) · [Installation](#-installation) · [Customization](#-customization) · [Deployment](#-deployment)

</div>

---

## 📋 Table of Contents

- [What is this project?](#-what-is-this-project)
- [Demo](#-demo)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Customization](#-customization)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎉 What is this project?

**Val-Verso** is a fully interactive birthday invitation built with vanilla HTML, CSS and JavaScript. Inspired by the multiverse concept, guests receive a link that presents them with a 3D animated envelope sealed with wax. On tap, it opens with a smooth animation and reveals the event content: a polaroid-style photo gallery, two simultaneous countdowns, logistics with an embedded Google Maps view, and a one-click WhatsApp RSVP button.

No frameworks. No backend. No installable dependencies — **just open `index.html` and it works.**

---

## 🎬 Demo

<div align="center">

![Val-Verso demo](./demo.gif)

*Recorded automatically with Playwright.*

</div>

---

## ✨ Features

- 💌 **3D animated envelope** with CSS perspective, opening flap and a wax seal stamped with the letter V
- ✨ **Floating sparkle particles** dynamically generated in the background
- 📸 **Polaroid gallery** with tilted photos and a hover effect
- ⏱️ **Dual real-time countdown** — one for the birthday and another for the celebration
- 🎭 **"Tarde de Vales" section** with the costume contest rules and prizes
- 📍 **Embedded Google Maps** with an animated show/hide toggle
- 🖼️ **Floating memories gallery** scattered vertically across the page with CSS animations
- 📱 **Fully responsive** — works on mobile, tablet and desktop
- 💬 **Direct WhatsApp RSVP** with a single click
- 🎈 **Animated balloons** floating in the hero background
- 🔥 **Pre-configured for Firebase Hosting** — deploy with one command

---

## 🛠 Tech Stack

| Layer | Technology | Notes |
|---|---|---|
| Markup | HTML5 | No frameworks |
| Styling | CSS3 | Variables, animations, `perspective`, `preserve-3d` |
| Logic | Vanilla JavaScript | No jQuery, no libraries |
| Fonts | Google Fonts | Plus Jakarta Sans + Outfit |
| Icons | Material Symbols Outlined | Google Icons CDN |
| Map | Google Maps Embed API | Embedded iframe, no API key |
| Hosting | Firebase Hosting | `firebase.json` included |
| Images | Local JPEG | `Images/` folder (not versioned) |

> ⚡ **Zero installable dependencies.** No `package.json`, no `node_modules`. Open it and it runs.

---

## 📁 Project Structure

```
Val-D-day/
│
├── index.html              # Main page — full event structure
├── style.css               # Global styles, animations and responsive layout
├── script.js               # Logic: envelope, countdowns, floating gallery, map
├── firebase.json           # Firebase Hosting configuration
├── demo.gif                # Auto-generated demo (Playwright)
├── .gitignore              # Excludes Images/ and local Firebase files
│
└── Images/                 # ⚠️ NOT versioned (see .gitignore)
    ├── 1.jpeg  → 5.jpeg    # Used in polaroids and section collages
    └── 6.jpeg  → 24.jpeg   # Floating gallery scattered across the page
```

> ⚠️ **Important:** the `Images/` folder is excluded from the repo via `.gitignore`. If you clone the project, you'll need to drop your own numbered photos `1.jpeg` to `24.jpeg` for the gallery to render fully.

### What does each file do?

**`index.html`** — Holds two views: `#entrance-view` (the envelope) and `#main-view` (the event). JavaScript crossfades between them when the envelope opens.

**`style.css`** — Handles the envelope's 3D transform (`rotateX`), keyframes for balloons, sparkles, polaroids, countdowns and the responsive layout.

**`script.js`** — Five modules:
1. Sparkle particle generation
2. Envelope opening logic + crossfade
3. Two countdowns running on `setInterval`
4. Map toggle
5. Floating memories gallery with random positioning

**`firebase.json`** — Minimal Firebase Hosting config that serves the static files from the project root.

---

## 🚀 Installation

### Option A — Open locally *(simplest)*

```bash
# 1. Clone the repo
git clone https://github.com/FryFr/Val-D-day.git

# 2. Enter the folder
cd Val-D-day

# 3. Drop your photos in Images/ (1.jpeg through 24.jpeg)

# 4. Open it in your browser
# Windows
start index.html
# macOS
open index.html
# Linux
xdg-open index.html
```

> ✅ Nothing else to install. The project is 100% static.

### Option B — Local server *(recommended for development)*

To avoid CORS issues when loading local images:

```bash
# With Python (preinstalled on macOS/Linux)
python3 -m http.server 8080

# With Node.js
npx serve .

# Then open:
# http://localhost:8080
```

---

## 🎨 Customization

### Change the countdown dates

In `script.js`, update these lines:

```javascript
// Main celebration date
const partyDate = new Date("2026-04-18T14:00:00").getTime();

// Birthday date
const birthdayDate = new Date("2026-04-16T00:00:00").getTime();
```

### Change the WhatsApp number

In `index.html`, replace the number inside the RSVP button:

```html
<!-- Format: country code + number, no + or spaces -->
<a href="https://wa.me/573222716723" ...>
```

### Change the photos

Replace the files inside `Images/` keeping the same filenames (`1.jpeg` to `24.jpeg`). Images `1–5` are used in fixed sections, and `6–24` are scattered automatically as the floating gallery.

### Change the map location

In `index.html`, replace the `<iframe>` query:

```html
<!-- Replace "Conjunto%20Residencial%20Lancastria%20B" with your address -->
<iframe src="https://maps.google.com/maps?q=YOUR+ADDRESS+HERE&...">
```

### Change the event copy

Texts live in `index.html` under clearly labeled section IDs:

| ID | Content |
|---|---|
| `#hero` | Title and event name |
| `#tarde-vales` | Contest rules and dynamics |
| `#logistica` | Date, time and venue |
| `footer` | Closing message and RSVP |

---

## 🌐 Deployment

### Firebase Hosting *(default setup)*

The project ships with `firebase.json`, so deploying is straightforward:

```bash
# 1. Install Firebase CLI (one time)
npm install -g firebase-tools

# 2. Sign in
firebase login

# 3. Initialize the project (if you haven't)
firebase use --add

# 4. Deploy
firebase deploy --only hosting
```

### GitHub Pages

1. Push the project to a GitHub repo
2. Go to **Settings → Pages**
3. Under **Source**, select branch `main` and folder `/ (root)`
4. GitHub will generate a URL like `https://fryfr.github.io/Val-D-day/`

### Netlify *(fastest)*

1. Drag the project folder onto [app.netlify.com/drop](https://app.netlify.com/drop)
2. You get a public URL in seconds, zero config

### Vercel

```bash
npx vercel --prod
```

---

## 🤝 Contributing

Want to improve the project?

1. **Fork** this repo
2. Create your branch:
   ```bash
   git checkout -b feature/my-improvement
   ```
3. Commit with clear messages:
   ```bash
   git commit -m "feat: add confetti when the event time hits"
   ```
4. Open a **Pull Request**

### Commit convention

| Prefix | Use |
|---|---|
| `feat:` | New functionality |
| `fix:` | Bug fix |
| `style:` | Visual / CSS changes |
| `docs:` | Documentation only |

---

## 📄 License

Distributed under the **MIT** license. See [`LICENSE`](./LICENSE) for details.

---

<div align="center">
  <sub>Built with ❤️, pure CSS and a lot of animations · Liked it? Drop a ⭐ on the repo</sub>
</div>

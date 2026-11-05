# SocioCheck — Social Username Availability Checker

A premium, modern, fully functional web application designed to check social username availability across popular platforms with real API verification and platform constraint validation.

Built with **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**, inspired by macOS application craftsmanship and modern SaaS aesthetics.

---

## ✨ Features

- **macOS Craftsmanship & Aesthetics**:
  - Clean, bright aesthetic with sophisticated white background, subtle glass blur, and crisp borders.
  - Authentic macOS titlebar aesthetic with traffic light dots and status badges.
  - Consistent `rounded-2xl` cards with micro-interactions and smooth Framer Motion layout transitions.
  - Official, high-fidelity brand SVG icons (zero emojis).

- **15 Supported Platforms**:
  - **Social**: Instagram, X (Twitter), TikTok, Reddit, Facebook, Telegram, Bluesky.
  - **Developer**: GitHub, GitLab, Dev.to, Hacker News.
  - **Content & Media**: YouTube, Pinterest, Twitch, Medium.

- **Real Availability & Honest Verification Engine**:
  - **Live API Checks**: Directly queries CORS-enabled public APIs (GitHub, GitLab, Dev.to, Hacker News, Reddit).
  - **Platform Constraint Validation**: Enforces exact regex, min/max length, and character rules per platform (e.g. GitHub hyphens, Instagram dots, X character limits) before querying.
  - **Honest "Unable to Verify"**: Never generates fake availability. When browser CORS or anti-bot shields prevent automated reading, clearly displays **Unable to Verify** with a 1-click **Verify on Platform** direct link and interactive result taggers.

- **Fast & Intuitive UX**:
  - Prominent search bar with `@` handle indicator and automatic cleaning (strips spaces and leading `@`).
  - Real-time character counter and keyboard shortcut (`Enter`).
  - Quick-sample buttons (`@alex`, `@torvalds`, `@pixel`, `@creator`, etc.).
  - Status filters (All, Available, Taken, Unable to Verify, Invalid).
  - Category filters (Social, Developer, Content).
  - Search platforms filter input.
  - One-click copy for handles, profile URLs, available-only handles list, and full markdown report.
  - Smart alternative handle suggestions generator (`the{handle}`, `get{handle}`, `{handle}hq`, etc.).
  - URL query parameter sync (`?u=handle`) for easy bookmarking and sharing.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```

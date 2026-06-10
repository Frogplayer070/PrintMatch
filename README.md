# PrintMatch

Tinder-style swipe app for discovering free 3D prints from Thingiverse. Swipe right to save, swipe left to skip — the more you swipe, the better the recommendations get.

## Features

- **Swipe to discover** — drag cards right/left or tap the ♥/✕ buttons
- **Smart recommendations** — tracks tag preferences from your likes/dislikes; serves 70% personalized + 30% new discovery
- **Saved prints** — one tap to open any liked print on Thingiverse and go print it
- **No account needed** — everything stored locally in your browser

## Setup

1. Get a free Thingiverse API token at [thingiverse.com/apps/create](https://www.thingiverse.com/apps/create)
2. Clone this repo and install dependencies:

```bash
npm install
npm run dev
```

3. Open `http://localhost:5173` and paste your API token when prompted

## Tech

- React + Vite
- Pointer Events API for swipe gestures (no library dependency)
- localStorage for persistence
- Thingiverse REST API

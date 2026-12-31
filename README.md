# Motion Mystery

**Move together. Solve the mystery.**

Motion Mystery is a cooperative, narrative-driven social fitness mobile web app designed for beginners. Friends complete short, comfortable physical activity missions to uncover shared evidence, collaborate on theories, and solve lighthearted mysteries together—without accounts, streaks, or fitness guilt.

---

## Purpose & Target Audience

Many beginners (especially college students and young adults) struggle with starting a fitness routine because of limited time, uncertainty about what to do, exercising alone, repetitive workouts, and losing motivation after missing a day.

Motion Mystery addresses this by pairing **approachable physical movement** with **cooperative mystery storytelling**:

**Physical Activity → Evidence Discovery → Crew Collaboration → Mystery Progression**

- The mystery provides a shared reason to return.
- Physical activity remains the core value—evidence can only be unlocked by completing movement missions.
- Missing a day never resets progress or triggers public penalties.

---

## Key Features

### 1. Beginner-Friendly Physical Activity Library
15 structured, equipment-free or minimal-equipment activities across three legitimate movement categories:
- **Light Movement**: Comfortable walking, standing & marching, gentle stretching & mobility.
- **Bodyweight Movement**: Chair squats, wall push-ups, standing knee raises, calf raises.
- **Seated Movement**: Seated marching, seated arm raises, seated knee extensions, gentle seated mobility flows.

Every activity includes clear instructions, duration (`3`, `5`, or `10` minutes) or repetitions, intensity classification, safety guidance, completion criteria, and alternatives.

### 2. Distraction-Free 3-Stage Mission Flow
- **Before Activity**: Shows the mission name, activity, duration/repetitions, difficulty, instructions, safety guidance, and an option to choose an alternative activity.
- **During Activity**: Clean, distraction-free view with only activity instructions, a countdown timer, and `Pause` / `Resume` / `End activity` / `Stop` controls.
- **After Activity**: Private feedback (`Enjoyed it`, `It was okay`, `Too difficult today`) followed by a positive completion summary, newly discovered evidence, and why that clue matters to the case.

### 3. Strict Evidence & 3-Level Hint System
- **Activity-Gated Evidence**: New clues are only unlocked by completing physical activity missions. Repeating a completed mission never generates duplicate evidence.
- **3-Level Interpretation Hints**: Hints (`1. Subtle`, `2. Guided`, `3. Strong`) help players interpret *already discovered* evidence and never act as a shortcut to unlock hidden clues.

### 4. Cooperative Crews (Login-Free)
- **No Account Required**: Create a crew, share an invitation link (`?crew=CODE`), or join with a 6-character crew code.
- **Demo Crew (`Night Owls` / `OWLS01`)**: Pre-loaded fictional crew so visitors and judges can explore the app immediately.
- **Shared Progress, Private Feedback**: Discovered clues and chapter progression sync across the crew via server-side storage (`.data/crews.json`), while personal ratings and rest days remain private.
- **No Blocking**: Theories unlock once 2 of 3 clues are found in a chapter, so one inactive member never blocks the group.

### 5. Rule-Based Adaptive Activity Coach
- Learns from private post-activity feedback (`Enjoyed it`, `It was okay`, `Too difficult today`) and retry intent (`Yes`, `Maybe`, `No`).
- Adjusts future recommendations toward gentler, shorter activities when sessions feel too difficult and avoids repeating disliked activities.

### 6. Guilt-Free Return Experience
- Returning after a break displays a supportive **Welcome back** flow offering a shorter 3-minute mission, the usual mission, or a **Rest for today** option—with no lost streaks or public absence notices.

---

## Case 01 — The Missing Exhibit

A museum's featured artwork has vanished from its gallery pedestal. Crews investigate across three chapters:
1. **Chapter 1 — The Empty Gallery**: *Where did the exhibit go?*
2. **Chapter 2 — The Repair Note**: *Why was the exhibit moved?*
3. **Chapter 3 — The Return**: *When will the artwork return?*

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, CSS Modules, React Router, Framer Motion, Lucide React
- **State & Persistence**: React Context + `localStorage` (personal preferences & feedback) + Vite Node middleware API (`/api/crews/...` backed by `.data/crews.json` for shared crew state)
- **Design System**: Dark theme (`#050706` background, `#101A10` glow, `#0E1410`–`#151F16` cards, `#B7FF00` lime accent, `Manrope` typography) in a centered smartphone layout (`390px` max width)

---

## Project Structure

```text
├── server/
│   └── crewStore.mjs            # Server-side shared crew & clue persistence API
├── src/
│   ├── ai/
│   │   └── recommender.ts       # Rule-based adaptive activity coach
│   ├── components/
│   │   ├── BottomNav.tsx        # Floating 3-tab navigation (Today, Evidence, Crew)
│   │   ├── MuseumIllustration.tsx
│   │   └── TopBar.tsx
│   ├── context/
│   │   └── GameContext.tsx      # App state, localStorage, and crew API sync
│   ├── data/
│   │   ├── activities.ts        # 15 beginner activities (Light, Bodyweight, Seated)
│   │   └── case01.ts            # Case 01 chapters, clues, hints, and theories
│   ├── screens/                 # Welcome, Home, Preferences, Mission, Timer, Feedback,
│   │                            # ClueReveal, EvidenceBoard, Theory, ChapterComplete,
│   │                            # CaseSummary, Crew, WelcomeBack
│   ├── styles/
│   │   ├── tokens.css           # Design tokens
│   │   └── global.css           # Phone shell & shared component styles
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Run Locally
```bash
npm install
npm run dev
```
Open the local URL printed in the terminal (e.g. `http://localhost:5173`).

### Production Build
```bash
npm run build
npm run preview
```







## License & Commercial Use

Copyright © 2026 Ashrut. **All Rights Reserved.**

This code is viewable for reference only. You may not copy, modify,
redistribute, or use this software in any project without a signed
commercial license. For licensing requests, email 'ashrutyadav7@gmail.com'
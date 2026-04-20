# English Club

A modern, lightweight mobile app for facilitating English conversation clubs. Built with Next.js, React, and Tailwind CSS.

## Design System

**Aesthetic**: 70% modern minimal + 30% cozy
- **Fonts**: Inter (modern), Fraunces (warm serif), Caveat (handwrite)
- **Color Palette**:
  - Canvas: `#f2ede4` (warm page background)
  - Paper: `#fbf7ee` (off-white screen)
  - Ink: `#1a1814` (dark text)
  - Terra: `#c85a3f` (terracotta accent)
  - Blush: `#e8a59a` (pink accent)
  - Kraft: `#d9bf94` (warm gold)

## Setup

### Prerequisites
- Node.js 18+ (install from [nodejs.org](https://nodejs.org))
- npm or yarn

### Installation

```bash
# Navigate to the project directory
cd english-club

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Architecture

```
english-club/
├── app/
│   ├── components/          # Reusable UI components
│   │   ├── Phone.tsx       # Phone frame wrapper
│   │   └── UI.tsx          # Button, Card, Chip, etc.
│   ├── lib/
│   │   └── data.ts         # Hardcoded data (topics, vocab, notes)
│   ├── screens/             # Individual screens
│   │   ├── S2TopicSelect.tsx
│   │   └── S4Discussion.tsx
│   ├── globals.css          # Global styles + Tailwind
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page with navigation
├── public/                  # Static assets
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## Screens (14 planned)

- **S1**: Login/Sign up
- **S2**: Choose topic (✓ built)
- **S3**: Topic details preview
- **S4**: Discussion modes (Structured, Prompt ladder, Notes) (✓ built)
- **S5**: Session summary
- **S6**: Session history
- **S7**: Vocabulary review
- **S8**: Member profiles
- **S9**: Topic management
- **S10**: Settings
- **S11**: Analytics
- **S12**: Notes archive
- **S13**: Vocabulary goals
- **S14**: Club calendar

## Development

### Add a new screen

1. Create a new file in `app/screens/`:
```tsx
'use client';

import { Phone, StatusBar } from '@/app/components/Phone';
import { Label, Display } from '@/app/components/UI';

export function S3ScreenName() {
  return (
    <Phone>
      <StatusBar />
      <div className="body">
        {/* Your content */}
      </div>
    </Phone>
  );
}
```

2. Add navigation in `app/page.tsx`

### Working with data

All data is currently hardcoded in `app/lib/data.ts`. When you're ready to add Firebase:

```tsx
import { doc, getDoc } from 'firebase/firestore';

const topic = await getDoc(doc(db, 'topics', topicId));
```

## Build & Deploy

### Development
```bash
npm run dev
```

### Production build
```bash
npm run build
npm run start
```

### Deploy to Vercel (recommended for DevOps)

1. Push to GitHub
2. Connect repo to [Vercel](https://vercel.com)
3. Vercel auto-deploys on every push

## Next Steps

1. Create remaining 10 screens
2. Add Firebase Realtime Database
3. Implement authentication (Firebase Auth)
4. Add session management and persistence
5. Containerize with Docker for DevOps project

## Notes

- All styling uses Tailwind CSS + custom utilities in `globals.css`
- Components are composable and reusable
- Design system variables defined in `tailwind.config.js`
- Mobile-first responsive design

---

Made with 🤍 for English Club

# Quick Start Guide

## What's Built (5 of 14 screens)

✅ **S1 - Login Screen**
- Email & password fields
- Responsive form layout

✅ **S2 - Topic Selection** 
- Browse 8 conversation topics
- Filter by: All, New, Saved, Season, Holiday
- Warm thumbnails for new topics
- Real data from spreadsheet

✅ **S3 - Topic Details**
- Preview vocabulary before discussion
- See all 7 questions
- Overview mode before jumping in

✅ **S4 - Discussion** (3 interactive modes)
- **Structured**: Vocabulary cards + level hints
- **Prompt Ladder**: Follow-up questions for when conversation stalls
- **Notes**: Live session logging with timestamps & tags

✅ **S5 - Session Summary**
- Stats: participants, questions covered, duration
- Vocab wins tracked
- Notable moments (stories, reteach flags)

## Next 9 Screens to Build

- **S6**: Session history (past discussions)
- **S7**: Vocabulary review (flashcards, mastery)
- **S8**: Member profiles (participant stats)
- **S9**: Topic management (create/edit topics)
- **S10**: Settings (preferences, notifications)
- **S11**: Analytics (vocab trends, participation)
- **S12**: Notes archive (searchable session notes)
- **S13**: Vocabulary goals (learning targets)
- **S14**: Club calendar (upcoming sessions)

## Running the App

### Step 1: Install Node.js
[Download Node.js 18+](https://nodejs.org/)

### Step 2: Install dependencies
```bash
cd english-club
npm install
```

### Step 3: Start development server
```bash
npm run dev
```

### Step 4: Open in browser
http://localhost:3000

## Project Structure

```
english-club/
├── app/
│   ├── components/       # Reusable UI components
│   │   ├── Phone.tsx     # Phone frame wrapper
│   │   └── UI.tsx        # Button, Card, Chip, etc
│   ├── lib/
│   │   └── data.ts       # Hardcoded topics, vocab, notes
│   ├── screens/          # Individual screens
│   │   ├── S1Login.tsx
│   │   ├── S2TopicSelect.tsx
│   │   ├── S3TopicDetails.tsx
│   │   ├── S4Discussion.tsx
│   │   └── S5SessionSummary.tsx
│   ├── page.tsx          # Main page with navigation
│   └── globals.css       # Tailwind + global styles
├── Dockerfile            # Docker build config
├── docker-compose.yml    # Local Docker setup
├── package.json
├── tailwind.config.js    # Design system (colors, fonts)
└── README.md
```

## Tech Stack

- **Frontend**: Next.js 15 + React 18
- **Styling**: Tailwind CSS + custom design system
- **Fonts**: Inter (modern), Fraunces (warm serif), Caveat
- **Type Safety**: TypeScript
- **Container**: Docker (ready for deployment)

## Design System

All colors, fonts, and utilities are centralized:

**Edit `tailwind.config.js`** to change:
- Color palette (canvas, paper, ink, terra, blush, kraft)
- Font families
- Font sizes

**Edit `app/globals.css`** to change:
- Component utilities (.label, .display, .phone, etc)
- Global styles

## Adding Data

All data is in `app/lib/data.ts`:

```typescript
export const TOPICS: Topic[] = [
  { id: 'travel', name: 'Travel', ... },
  // Add more topics here
];
```

When you add Firebase later, swap hardcoded data for real-time queries.

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for:
- Local Docker setup
- Deploy to Vercel (recommended)
- Deploy to AWS/Google Cloud
- CI/CD pipeline setup

## Key Files to Know

| File | Purpose |
|------|---------|
| `app/lib/data.ts` | All hardcoded data (topics, vocab, notes) |
| `app/components/UI.tsx` | Reusable UI components |
| `app/page.tsx` | Screen navigation & layout |
| `tailwind.config.js` | Design system colors & fonts |
| `app/globals.css` | Component utilities |

## Next Steps

1. **Finish remaining 9 screens** - Use existing screens as templates
2. **Test on real device** - Use `npm run build && npm start` to test production build
3. **Add Firebase** - When ready for real-time data & auth
4. **Deploy** - Push to GitHub → auto-deploy to Vercel
5. **Use with your club** - Share URL with participants

## Need Help?

- Check **README.md** for full documentation
- Check **DEPLOYMENT.md** for DevOps setup
- Each screen file has comments explaining the code
- Design system is in `tailwind.config.js`

---

Made with 🤍 for English Club

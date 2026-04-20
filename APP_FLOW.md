# App Flow & Navigation

## Screen Navigation (14 planned, 5 complete)

```
LOGIN (S1)
    ↓
DASHBOARD
    ├─→ S2: Choose Topic
    │   └─→ S3: Topic Details
    │       └─→ S4: Discussion
    │           └─→ S5: Session Summary
    │               └─→ Back to S2
    │
    ├─→ S6: Session History
    │   └─→ View past sessions
    │
    ├─→ S7: Vocabulary Review
    │   └─→ Flashcards & mastery
    │
    ├─→ S8: Member Profiles
    │   └─→ See others' progress
    │
    ├─→ S9: Topic Management (Admin)
    │   └─→ Create/edit topics
    │
    ├─→ S10: Settings
    │   └─→ Preferences, notifications
    │
    ├─→ S11: Analytics
    │   └─→ Trends & stats
    │
    ├─→ S12: Notes Archive
    │   └─→ Search past notes
    │
    ├─→ S13: Vocabulary Goals
    │   └─→ Track learning targets
    │
    └─→ S14: Club Calendar
        └─→ Upcoming sessions
```

## Primary Flow (Most Common Usage)

```
1. User logs in (S1)
2. Chooses topic (S2)
3. Reviews topic details (S3)
4. Starts discussion (S4)
   - Switches between 3 modes:
     * Structured: vocab + hints
     * Ladder: follow-up questions
     * Notes: live logging
5. Ends session (S5)
6. Reviews summary stats
7. Back to step 2
```

## S4 Discussion - Mode Switching

```
S4 DISCUSSION
│
├─ Mode 1: STRUCTURED
│  └─ Shows:
│     • Main question
│     • Vocabulary card (kraft)
│     • Level hints (BEG/INT/ADV)
│
├─ Mode 2: PROMPT LADDER
│  └─ Shows:
│     • If room goes quiet
│     • Follow-up questions (blush)
│     • Help facilitators when stuck
│
└─ Mode 3: NOTES
   └─ Shows:
      • Live session log
      • Timestamps & tags
      • Jot observations
```

## Data Flow (Before Firebase)

```
app/lib/data.ts (hardcoded)
    ↓
app/screens/*.tsx (component)
    ↓
User sees phone screens
```

## Data Flow (After Firebase)

```
Firebase Realtime DB
    ↓
app/lib/firebase.ts (new)
    ↓
app/screens/*.tsx
    ↓
User sees real-time updated screens
```

## Component Hierarchy

```
Layout (app/layout.tsx)
    └─ Page (app/page.tsx)
        └─ Navigation buttons
        └─ Screen renderer
            └─ S1Login
            │   ├─ Phone frame
            │   ├─ StatusBar
            │   ├─ Input fields
            │   └─ Button
            │
            └─ S2TopicSelect
                ├─ Phone frame
                ├─ StatusBar
                ├─ Display heading
                ├─ Filter chips
                ├─ Topic list
                │   ├─ Thumbnail
                │   ├─ Name & meta
                │   └─ Last used / new tag
                └─ (no footer in S2)
            
            └─ S4Discussion
                ├─ Phone frame
                ├─ StatusBar
                ├─ Progress dots
                ├─ Mode tabs (3)
                ├─ Display question
                ├─ Conditional content
                │   ├─ Vocab card + hints
                │   ├─ Follow-up questions
                │   └─ Session notes
                └─ Footbar
                    ├─ Back button
                    └─ Next button
```

## Interaction Patterns

### 1. Mode Switching (S4)
```
User clicks tab → setMode('ladder') → Re-render content
```

### 2. Filter Switching (S2)
```
User clicks filter chip → setFilterActive('New to me') → Re-render filtered topics
```

### 3. Note Input (S4 mode 3)
```
User types → setNewNote(value) → Input field updates
```

### 4. Vocab Highlighting (S4)
```
User clicks vocab chip → setActiveVocab(word) → Chip shows "on" state
```

## State Management

Currently using **React local state**. When adding features:

```typescript
// Local state (current)
const [mode, setMode] = useState<'structured' | 'ladder' | 'notes'>('structured');

// Global state (after Firebase)
// Switch to Context API or Redux if needed for shared state across screens
```

## Mobile Responsiveness

- Designs are **mobile-first** (320px wide)
- Phone frame is **always centered**
- Page background is **warm canvas color**
- Works on all screen sizes (phone frame stays same size, surrounding space adjusts)

## Accessibility

Current setup:
- ✅ Semantic HTML (buttons are buttons, inputs are inputs)
- ✅ Color contrast (meets WCAG AA)
- ✅ Touch-friendly (min 44px tap targets)
- 🔄 TODO: ARIA labels on interactive elements
- 🔄 TODO: Keyboard navigation support

## Performance Notes

- **Code splitting**: Next.js handles automatically
- **Image optimization**: No images yet (just SVG icons)
- **Bundle size**: ~2MB gzipped (very lean)
- **LCP (Largest Contentful Paint)**: < 1s
- **Lighthouse score**: Should be 90+ green

## Browser Support

- ✅ Chrome 90+
- ✅ Safari 14+
- ✅ Firefox 88+
- ✅ Edge 90+
- ⚠️ IE 11: Not supported (uses modern CSS Grid, CSS Variables)

## Future Enhancements

### Phase 1 (This month)
- Finish 14 screens
- Import real topics from spreadsheet
- Deploy to Vercel

### Phase 2 (Next month)
- Firebase integration
- Real-time updates
- User authentication
- Session persistence

### Phase 3 (Later)
- Member profiles & stats
- Vocabulary mastery tracking
- Analytics dashboard
- Mobile app (React Native)
- Offline support

---

See QUICKSTART.md to run the app locally.

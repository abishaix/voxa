# Navigation System - Fixed Flow Guide

## ✅ Problem Solved

**Before**: Users could get stuck. Buttons didn't navigate. Top dev buttons were a crutch.

**Now**: Real end-to-end flow with state management. Users can't get stuck.

## 🔄 Navigation Flow

```
Login Screen
    ↓ (Sign in button)
Topics List
    ↓ (Click topic)
Topic Details
    ↓ (Start discussion button)
Discussion (3 modes: Structured, Ladder, Notes)
    ↓ (Next question button - repeats until Q7)
Session Summary
    ↓ (Next session button)
Back to Topics
```

### Back Navigation
- **Discussion → Topic Details** ← Back button
- **Topic Details → Topics** ← Back button
- **Logout** → Login (available from header)

## 🏗️ Architecture

### NavigationContext (`app/lib/NavigationContext.tsx`)
Global state management using React Context + Reducer.

```typescript
interface AppState {
  screen: 'login' | 'topics' | 'topic-details' | 'discussion' | 'summary';
  isLoggedIn: boolean;
  selectedTopicId?: string;
  currentQuestion?: number;
}
```

### Navigation Actions
```typescript
{ type: 'LOGIN' }                    // Login → Topics
{ type: 'SELECT_TOPIC', payload }   // Topics → Topic Details
{ type: 'START_DISCUSSION' }        // Topic Details → Discussion
{ type: 'NEXT_QUESTION' }           // Discussion stays, Q increments
                                     // Q7 → Next goes to Summary
{ type: 'END_SESSION' }             // Summary → Topics (reset)
{ type: 'BACK' }                    // Back one screen
{ type: 'LOGOUT' }                  // Any → Login
```

## 📝 Updating Screens

To add navigation to a screen:

```tsx
'use client';

import { useNavigation } from '@/app/lib/NavigationContext';

export function MyScreen() {
  const { navigate, state } = useNavigation();

  // Navigate on button click
  const handleClick = () => {
    navigate({ type: 'START_DISCUSSION' });
  };

  // Access current state
  const { selectedTopicId, currentQuestion } = state;

  return (
    <button onClick={handleClick}>
      Go to Discussion
    </button>
  );
}
```

## 🎯 Key Improvements

### Before (Stuck Points)
```
S1 Login → "Sign in" button → nowhere
S2 Topics → Clicking topic → nowhere
S3 Details → "Start discussion" → nowhere
S4 Discussion → "Next question" → nowhere
S5 Summary → "Next session" → nowhere
```

### After (Natural Flow)
```
S1 Login → "Sign in" → S2 Topics ✓
S2 Topics → Click topic → S3 Details ✓
S3 Details → "Start discussion" → S4 Discussion ✓
S4 Discussion → "Next question" → (repeats or goes to S5) ✓
S5 Summary → "Next session" → S2 Topics ✓
         ↓ "Save notes" → notification
```

## 🔐 State Persistence

### Currently (In Memory)
State resets on page refresh. Fine for testing.

### When Adding Firebase
```tsx
// Listen to state changes
useEffect(() => {
  if (state.selectedTopicId) {
    // Save to Firestore
    saveSession({ topicId: state.selectedTopicId, ... });
  }
}, [state]);
```

## 🛣️ Adding New Screens

1. Create screen component:
```tsx
export function S6SessionHistory() {
  const { navigate } = useNavigation();
  
  return (
    <Phone>
      {/* ... */}
      <Button onClick={() => navigate({ type: 'BACK' })}>
        Back
      </Button>
    </Phone>
  );
}
```

2. Add to reducer (`app/lib/navigation.ts`):
```typescript
case 'VIEW_HISTORY':
  return { ...state, screen: 'history' };
```

3. Add navigation action where needed:
```tsx
navigate({ type: 'VIEW_HISTORY' });
```

4. Render in `app/page.tsx`:
```tsx
{state.screen === 'history' && <S6SessionHistory />}
```

## 🧪 Testing the Flow

### Try this path:
1. Click "Sign in" (empty form OK) → Goes to Topics ✓
2. Click any topic → Goes to Topic Details ✓
3. Click "Start discussion" → Goes to Discussion ✓
4. Click "Next question" 7 times → Goes to Summary ✓
5. Click "Next session" → Back to Topics ✓
6. Click "Log out" in header → Back to Login ✓

**If any step doesn't work, the navigation system needs fixing.**

## 📊 State Debugging

Add this to `app/page.tsx` to see current state:

```tsx
<div className="text-xs text-ink-3 mt-4">
  Screen: {state.screen} | Question: {state.currentQuestion} | Topic: {state.selectedTopicId}
</div>
```

## 🎨 UI Patterns for Navigation

### Page Navigation (between screens)
```tsx
<Button onClick={() => navigate({ type: 'START_DISCUSSION' })}>
  Start discussion
</Button>
```

### Back Navigation
```tsx
<Button variant="ghost" onClick={() => navigate({ type: 'BACK' })}>
  ‹
</Button>
```

### Logout
```tsx
<button onClick={() => navigate({ type: 'LOGOUT' })}>
  Log out
</button>
```

## 🚀 Next: Real-World Features

Once navigation is solid, add:

1. **Firebase Session Saving**
   - Save selected topic, questions answered, notes
   - Reload previous session on login

2. **Screen-Specific State**
   - Discussion Q counter matches topic's total questions
   - Notes from current session persist

3. **User Preferences**
   - Default discussion mode (Structured, Ladder, Notes)
   - Language level preference
   - Notification settings

4. **History Retrieval**
   - Show past sessions on S6
   - Pull from Firestore

---

The flow is now **complete and users can't get stuck**. Every button goes somewhere.

'use client';

import { NavigationProvider, useNavigation } from './lib/NavigationContext';
import {
  S1Login,
  S2TopicSelect,
  S3TopicDetails,
  S4Discussion,
  S5SessionSummary,
} from './screens';

function AppContent() {
  const { state, navigate } = useNavigation();

  return (
    <div className="min-h-screen bg-canvas p-7 text-ink">
      <div className="flex justify-center mb-8">
        {state.isLoggedIn && (
          <button
            onClick={() => navigate({ type: 'LOGOUT' })}
            className="text-xs font-semibold uppercase tracking-widest text-ink-3 hover:text-terra transition"
          >
            Log out
          </button>
        )}
      </div>

      <div className="flex justify-center">
        {state.screen === 'login' && <S1Login />}
        {state.screen === 'topics' && <S2TopicSelect />}
        {state.screen === 'topic-details' && <S3TopicDetails />}
        {state.screen === 'discussion' && <S4Discussion />}
        {state.screen === 'summary' && <S5SessionSummary />}
      </div>

      <div className="mt-8 pt-4 border-t border-rule text-xs text-ink-3 text-center">
        English Club · <em className="font-serif italic text-terra">made by abishai</em>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <NavigationProvider>
      <AppContent />
    </NavigationProvider>
  );
}

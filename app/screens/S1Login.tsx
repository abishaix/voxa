'use client';

import { useState } from 'react';
import { Phone, StatusBar } from '@/app/components/Phone';
import { Display, Button } from '@/app/components/UI';
import { useNavigation } from '@/app/lib/NavigationContext';

export function S1Login() {
  const { navigate } = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <Phone>
      <StatusBar />
      <div className="body justify-between">
        <div>
          <Display size="lg" className="mt-6">
            Welcome to <em>English Club</em>
          </Display>
          <p className="text-ink-2 mt-4">
            Sign in to start your conversation journey.
          </p>
        </div>

        <div className="space-y-4 w-full">
          <div>
            <label className="label mb-2 block">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full border border-rule rounded-3xl px-4 py-3 text-base placeholder-ink-3"
            />
          </div>

          <div>
            <label className="label mb-2 block">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full border border-rule rounded-3xl px-4 py-3 text-base placeholder-ink-3"
            />
          </div>
        </div>
      </div>

      <div className="footbar">
        <Button
          variant="primary"
          onClick={() => {
            if (email && password) {
              navigate({ type: 'LOGIN' });
            }
          }}
        >
          Sign in
        </Button>
      </div>
    </Phone>
  );
}

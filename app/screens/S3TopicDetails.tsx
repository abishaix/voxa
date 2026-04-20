'use client';

import { Phone, StatusBar } from '@/app/components/Phone';
import { Label, Display, Card, Button } from '@/app/components/UI';
import { TRAVEL_DISCUSSION } from '@/app/lib/data';
import { useNavigation } from '@/app/lib/NavigationContext';

export function S3TopicDetails() {
  const { navigate } = useNavigation();

  return (
    <Phone>
      <StatusBar />
      <div className="body">
        <div>
          <Label>Travel · 7 Questions</Label>
          <Display size="sm" className="mt-3">
            Discussion <em>overview</em>
          </Display>
        </div>

        <Card variant="kraft">
          <Label className="mb-2">Vocabulary · {TRAVEL_DISCUSSION.vocab.length} words</Label>
          <div className="space-y-2">
            {TRAVEL_DISCUSSION.vocab.map((word) => (
              <div key={word}>
                <div className="font-medium text-base">{word}</div>
                <div className="text-xs text-ink-3">Definition goes here</div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <Label className="mb-3">All questions</Label>
          <div className="space-y-3">
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="flex gap-2 items-start">
                <span className="font-serif italic text-terra flex-shrink-0">Q{i + 1}</span>
                <p className="text-sm leading-1.4">Question text about topic goes here</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="footbar">
        <Button variant="ghost" onClick={() => navigate({ type: 'BACK' })}>‹</Button>
        <Button variant="primary" onClick={() => navigate({ type: 'START_DISCUSSION' })}>
          Start discussion
        </Button>
      </div>
    </Phone>
  );
}

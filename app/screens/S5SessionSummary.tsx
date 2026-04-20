'use client';

import { Phone, StatusBar } from '@/app/components/Phone';
import { Label, Display, Card, Chip, Tape, Button } from '@/app/components/UI';
import { useNavigation } from '@/app/lib/NavigationContext';

export function S5SessionSummary() {
  const { navigate } = useNavigation();

  return (
    <Phone>
      <StatusBar />
      <div className="body">
        <div>
          <Label>Session complete</Label>
          <Display size="sm" className="mt-3">
            Great work, <em>Facilitator</em>!
          </Display>
        </div>

        <Card variant="kraft">
          <Label className="mb-3">Tonight's stats</Label>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-base">Participants</span>
              <span className="font-serif italic text-2xl text-terra">5</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-base">Questions covered</span>
              <span className="font-serif italic text-2xl text-terra">4 of 7</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-base">Duration</span>
              <span className="font-serif italic text-2xl text-terra">58 min</span>
            </div>
          </div>
        </Card>

        <Card>
          <Label className="mb-3">Vocab wins</Label>
          <div className="flex flex-wrap gap-1.5">
            <Chip active>fascinating</Chip>
            <Chip>scenery</Chip>
            <Chip>historic</Chip>
          </div>
        </Card>

        <Card>
          <Label className="mb-3">Notable moments</Label>
          <div className="space-y-2">
            <div className="flex gap-2">
              <Tape className="flex-shrink-0">STORY</Tape>
              <p className="text-sm">Mehmet shared sabbatical story</p>
            </div>
            <div className="flex gap-2">
              <Tape className="flex-shrink-0">RETEACH</Tape>
              <p className="text-sm">"Off the beaten path" needs clarity</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="footbar">
        <Button variant="ghost" onClick={() => alert('Notes saved!')}>Save notes</Button>
        <Button variant="primary" onClick={() => navigate({ type: 'END_SESSION' })}>
          Next session
        </Button>
      </div>
    </Phone>
  );
}

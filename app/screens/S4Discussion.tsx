'use client';

import { useState } from 'react';
import { Phone, StatusBar } from '@/app/components/Phone';
import { useNavigation } from '@/app/lib/NavigationContext';
import {
  Label,
  Display,
  ProgressDots,
  Sticker,
  ModeTabs,
  Card,
  Chip,
  Hints,
  FollowUp,
  SessionNote,
  Tape,
  Button,
} from '@/app/components/UI';
import { TRAVEL_DISCUSSION, SAMPLE_NOTES, SAMPLE_FOLLOWUPS } from '@/app/lib/data';

export function S4Discussion() {
  const { navigate } = useNavigation();
  const [mode, setMode] = useState<'structured' | 'ladder' | 'notes'>('structured');
  const d = TRAVEL_DISCUSSION;
  const [activeVocab, setActiveVocab] = useState('off the beaten path');
  const [newNote, setNewNote] = useState('');

  return (
    <Phone>
      <StatusBar />
      <div className="body">
        <div className="flex justify-between items-start">
          <div>
            <Label>{d.qNum === 4 ? 'Travel' : 'Topic'} · Discussion · {d.qNum} of {d.qTotal}</Label>
            <div className="mt-2">
              <ProgressDots current={d.qNum} total={d.qTotal} />
            </div>
          </div>
          <Sticker>{d.qNum}</Sticker>
        </div>

        <ModeTabs
          modes={[
            { key: 'structured', label: 'Structured' },
            { key: 'ladder', label: 'Prompt ladder' },
            { key: 'notes', label: 'Notes' },
          ]}
          active={mode}
          onChange={(m) => setMode(m as any)}
        />

        <Display size="base" className="mt-0.5">
          "{d.text.split('—')[0].trim()} — <em>{d.text.split('—')[1]?.trim()}</em>"
        </Display>

        {mode === 'structured' && (
          <>
            <Card variant="kraft" className="mt-0.5">
              <Label className="mb-[10px]">Vocab · {d.vocab.length} words</Label>
              <div className="flex flex-wrap gap-[6px]">
                {d.vocab.map((v) => (
                  <Chip
                    key={v}
                    active={v === activeVocab}
                    onKraftBg
                    onClick={() => setActiveVocab(v)}
                  >
                    {v}
                  </Chip>
                ))}
              </div>
            </Card>

            <Card>
              <Label className="mb-[10px]">Level hints</Label>
              <Hints hints={d.hints} />
            </Card>
          </>
        )}

        {mode === 'ladder' && (
          <>
            <Label className="mt-0.5">If the room goes quiet</Label>
            {SAMPLE_FOLLOWUPS.map((f) => (
              <FollowUp key={f.num} num={f.num} question={f.q} />
            ))}
            <div className="text-base font-serif italic text-ink-3 leading-1.5">
              Tap any follow-up to promote it to the main slot.
            </div>
          </>
        )}

        {mode === 'notes' && (
          <>
            <div className="flex justify-between items-center">
              <Label>Tonight's log · session 14</Label>
              <Tape>Fri · 04·18</Tape>
            </div>

            <div>
              {SAMPLE_NOTES.map((n, i) => (
                <SessionNote key={i} ts={n.ts} text={n.text} tag={n.tag} />
              ))}
            </div>

            <input
              type="text"
              placeholder="+ jot something…"
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              className="w-full border border-dashed border-rule rounded-[10px] px-[12px] py-[10px] font-serif italic text-lg text-ink-3 placeholder-ink-3"
            />
          </>
        )}
      </div>

      <div className="footbar">
        <Button variant="ghost" onClick={() => navigate({ type: 'BACK' })}>‹</Button>
        <Button variant="primary" onClick={() => navigate({ type: 'NEXT_QUESTION' })}>
          Next question
        </Button>
      </div>
    </Phone>
  );
}

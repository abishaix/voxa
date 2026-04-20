'use client';

import { useState } from 'react';
import { Phone, StatusBar } from '@/app/components/Phone';
import { Label, Display, Chip, Tape } from '@/app/components/UI';
import { TOPICS } from '@/app/lib/data';
import { useNavigation } from '@/app/lib/NavigationContext';

export function S2TopicSelect() {
  const { navigate } = useNavigation();
  const [filterActive, setFilterActive] = useState('All');
  const filters = ['All', 'New to me', '♥ Saved', 'Spring', 'Holiday'];

  const filteredTopics = TOPICS.filter((t) => {
    if (filterActive === 'All') return true;
    if (filterActive === 'New to me') return t.isNew;
    if (filterActive === 'Holiday') return t.category === 'holiday';
    return true;
  });

  return (
    <Phone>
      <StatusBar />
      <div className="body">
        <div className="pt-1">
          <Tape>30 topics · tonight</Tape>
          <Display size="lg" className="mt-3">
            Choose <em>tonight's</em> topic
          </Display>
          <div className="text-xs text-ink-3 mt-1">
            Real data from the club spreadsheet.
          </div>
        </div>

        <div className="flex gap-[6px] overflow-x-auto pb-2">
          {filters.map((f) => (
            <Chip
              key={f}
              active={filterActive === f}
              onClick={() => setFilterActive(f)}
              className="flex-shrink-0 whitespace-nowrap"
            >
              {f}
            </Chip>
          ))}
        </div>

        <div className="space-y-0">
          {filteredTopics.map((topic) => (
            <button
              key={topic.id}
              onClick={() => navigate({ type: 'SELECT_TOPIC', payload: topic.id })}
              className="w-full text-left flex items-center gap-3 py-[13px] border-b border-rule last:border-b-0 hover:bg-rule-soft/30 transition rounded"
            >
              <div
                className={`w-10 h-10 rounded-[10px] flex-shrink-0 flex items-center justify-center font-serif font-medium text-2xl ${
                  topic.isNew ? 'bg-accent-soft text-terra' : 'bg-rule-soft text-ink-2'
                }`}
              >
                {topic.name.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="text-xl font-medium leading-tight">{topic.name}</div>
                <div className="text-xs text-ink-3 mt-0.5 tracking-wide">
                  {topic.wordCount} words · {topic.questionCount} Qs · {topic.lastUsed}
                </div>
              </div>
              {topic.isNew ? (
                <Tape className="text-xs rotate-0 -rotate-1">new</Tape>
              ) : (
                <span className="text-ink-3 text-2xl">›</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </Phone>
  );
}

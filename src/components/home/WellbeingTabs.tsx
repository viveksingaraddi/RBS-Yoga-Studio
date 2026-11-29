'use client';

import { useState } from 'react';

type WellbeingTab = 'calm' | 'breath' | 'clarity';

const TABS: { key: WellbeingTab; label: string; body: string }[] = [
  {
    key: 'calm',
    label: 'Stress Relief',
    body:
      "Experience the physiological shift as cortisol levels diminish. Master Sangu's gentle restorative sequencing and prolonged relaxation asanas activate the parasympathetic nervous system, melting accumulated stress.",
  },
  {
    key: 'breath',
    label: 'Breath & Sleep',
    body:
      'Classical Pranayama techniques (Anulom Vilom, Bhramari, Sheetali) harmonize vagus nerve activity, easing chronic insomnia and restoring the natural circadian rhythms of revitalizing sleep.',
  },
  {
    key: 'clarity',
    label: 'Mental Clarity',
    body:
      'Through guided Dharana (one-pointed focus) and silent meditation, practitioners cultivate non-reactive emotional poise, heightened cognitive clarity, and a steadfast sense of presence.',
  },
];

/**
 * Small client island for the tab switch. The surrounding section is a server
 * component. Uses real `role="tab"` semantics + a live region for AT.
 */
export default function WellbeingTabs() {
  const [active, setActive] = useState<WellbeingTab>('calm');
  const current = TABS.find((t) => t.key === active) ?? TABS[0];

  return (
    <div>
      <div role="tablist" aria-label="Wellbeing benefits" className="flex flex-wrap items-center gap-4 border-b border-ivory/20 pb-4 pt-4">
        {TABS.map((tab) => {
          const selected = tab.key === active;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`wellbeing-panel-${tab.key}`}
              id={`wellbeing-tab-${tab.key}`}
              onClick={() => setActive(tab.key)}
              className={`border-b-2 px-1 pb-2 text-xs uppercase tracking-widest transition-colors ${
                selected ? 'border-earth font-semibold text-earth-light' : 'border-transparent text-ivory/80 hover:text-ivory'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`wellbeing-panel-${current.key}`}
        aria-labelledby={`wellbeing-tab-${current.key}`}
        className="min-h-[110px] pt-4 text-sm leading-relaxed text-ivory/90"
      >
        <p key={current.key} className="animate-fadeIn">{current.body}</p>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { HelpCircle, Sparkles } from 'lucide-react';
import { Segmented } from '../../../components/ui';
import { useSettings } from '../../../state/SettingsContext';
import { Banner, EmergencyLinks } from '../shared';
import { AskGuide } from './AskGuide';
import { MythDeck } from './MythDeck';
import { C } from './strings';

type Mode = 'ask' | 'play';
const MODE_KEY = 'sunbloom-cani-mode';

/** "Can I…? / Mag ek…?" — everyday pregnancy safety checker + Myth-or-Fact game. */
export function CanI() {
  const { L } = useSettings();
  const [mode, setModeState] = useState<Mode>(() => (sessionStorage.getItem(MODE_KEY) === 'play' ? 'play' : 'ask'));
  const setMode = (m: Mode) => {
    setModeState(m);
    sessionStorage.setItem(MODE_KEY, m);
  };

  return (
    <div className="space-y-4">
      <Segmented
        label={L(C.modeLabel)}
        value={mode}
        onChange={setMode}
        options={[
          {
            value: 'ask',
            label: (
              <span className="inline-flex items-center gap-1.5">
                <HelpCircle className="size-4" aria-hidden="true" />
                {L(C.ask)}
              </span>
            ),
          },
          {
            value: 'play',
            label: (
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="size-4" aria-hidden="true" />
                {L(C.play)}
              </span>
            ),
          },
        ]}
      />

      <Banner tone="info">{L(C.disclaimer)}</Banner>

      {mode === 'ask' ? <AskGuide /> : <MythDeck />}

      {mode === 'ask' && (
        <div className="pt-2">
          <EmergencyLinks />
        </div>
      )}
    </div>
  );
}

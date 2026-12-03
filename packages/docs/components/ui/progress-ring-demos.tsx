'use client';

import * as React from 'react';
import { ProgressRing } from '../../../../components/ui/progress-ring/progress-ring';
import { useProgressRingPace } from '../../../../components/ui/progress-ring/progress-ring-pace';
import { Button } from '../../../../components/ui/button/button';

// A four-step read: each step's usual gap in ms, the last being the reply.
const PLAN = [400, 1200, 300, 600];
// When each step lands in this replay: the second a little early, so the ring jumps (eased) past its notch.
const LANDS = [450, 1250, 1500];
const ARRIVES = 2300;

/** A load replayed on a timer, paced by useProgressRingPace. */
export function ProgressRingPacedDemo() {
  const [run, setRun] = React.useState(0);
  const [start, setStart] = React.useState<number | null>(null);
  const [marks, setMarks] = React.useState<number[]>([]);
  const [arrived, setArrived] = React.useState(false);
  React.useEffect(() => {
    setMarks([]);
    setArrived(false);
    setStart(performance.now());
    const timers = LANDS.map((at, i) => setTimeout(() => setMarks(LANDS.slice(0, i + 1)), at));
    timers.push(setTimeout(() => setArrived(true), ARRIVES));
    return () => timers.forEach(clearTimeout);
  }, [run]);
  const paced = useProgressRingPace({ start, marks, plan: PLAN, arrived });
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: '1.5rem' }}>
      <ProgressRing key={run} value={paced.value} label="Loading Your Projects" showLabel ticks={paced.ticks} />
      <Button size="sm" variant="outline" onClick={() => setRun((r) => r + 1)}>
        Play Again
      </Button>
    </div>
  );
}

/** The states side by side. */
export function ProgressRingStatesDemo() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem' }}>
      <ProgressRing value={42} label="Loading" showLabel size={128} ticks={[0.25, 0.6]} />
      <ProgressRing value={72} label="Still Loading" note="Taking longer than usual" showLabel size={128} />
      <ProgressRing value={35} state="failed" label="Couldn't Load" showLabel size={128} />
    </div>
  );
}

/** A few looks, only props and tokens. */
export function ProgressRingLooksDemo() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem' }}>
      <ProgressRing value={64} label="Conic" showLabel size={128} stroke={9} trackWidth={8} style={{ '--progress-ring-sheen': 0.6 } as React.CSSProperties} />
      <ProgressRing value={64} label="Linear" showLabel size={128} stroke={12} gradient="linear" angle={90} />
      <ProgressRing value={64} label="Hairline" showLabel size={128} stroke={3} trackWidth={1} cap="flat" gradient="solid" />
      <ProgressRing value={64} label="Three Stops" showLabel size={128} stroke={10} colors={['#7c3aed', '#f97316', '#eab308']} style={{ '--progress-ring-sheen': 0.55 } as React.CSSProperties} />
    </div>
  );
}

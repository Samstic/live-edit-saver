import { useEffect, useState } from 'react';

/**
 * Detects mid-range / low-power mobile devices so heavy visual effects
 * (particles, big blurs, autoplaying videos) can be scaled down.
 */
export function useLowPowerDevice(): boolean {
  const [lowPower, setLowPower] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const evaluate = () => {
      const nav = navigator as Navigator & { deviceMemory?: number };
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const smallScreen = window.matchMedia('(max-width: 820px)').matches;
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      const fewCores = (nav.hardwareConcurrency ?? 8) <= 6;
      const lowMemory = (nav.deviceMemory ?? 8) <= 4;

      setLowPower(reducedMotion || lowMemory || fewCores || (smallScreen && coarse));
    };

    evaluate();
    const mq = window.matchMedia('(max-width: 820px)');
    mq.addEventListener('change', evaluate);
    return () => mq.removeEventListener('change', evaluate);
  }, []);

  return lowPower;
}

/** True while the tab is visible — use it to pause timers in the background. */
export function usePageVisible(): boolean {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const onChange = () => setVisible(!document.hidden);
    onChange();
    document.addEventListener('visibilitychange', onChange);
    return () => document.removeEventListener('visibilitychange', onChange);
  }, []);
  return visible;
}

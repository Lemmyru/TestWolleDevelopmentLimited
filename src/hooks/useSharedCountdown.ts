import { useEffect, useState } from 'react';

const STORAGE_KEY = 'hiro-wheel-countdown-end-at';
const COUNTDOWN_EVENT = 'hiro-wheel-countdown-change';

export const DAY_IN_SECONDS = 24 * 60 * 60;

if (import.meta.env.DEV && typeof window !== 'undefined') {
  window.localStorage.removeItem(STORAGE_KEY);
}

type CountdownSnapshot = {
  isActive: boolean;
  remainingSeconds: number;
};

function getSnapshot(): CountdownSnapshot {
  if (typeof window === 'undefined') {
    return {
      isActive: false,
      remainingSeconds: DAY_IN_SECONDS,
    };
  }

  const rawValue = window.localStorage.getItem(STORAGE_KEY);

  if (!rawValue) {
    return {
      isActive: false,
      remainingSeconds: DAY_IN_SECONDS,
    };
  }

  const endAt = Number(rawValue);

  if (!Number.isFinite(endAt)) {
    window.localStorage.removeItem(STORAGE_KEY);

    return {
      isActive: false,
      remainingSeconds: DAY_IN_SECONDS,
    };
  }

  const remainingSeconds = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));

  if (remainingSeconds <= 0) {
    window.localStorage.removeItem(STORAGE_KEY);

    return {
      isActive: false,
      remainingSeconds: DAY_IN_SECONDS,
    };
  }

  return {
    isActive: true,
    remainingSeconds,
  };
}

function notifyCountdownChange() {
  window.dispatchEvent(new Event(COUNTDOWN_EVENT));
}

export function startSharedCountdown(durationSeconds = DAY_IN_SECONDS) {
  const endAt = Date.now() + durationSeconds * 1000;

  window.localStorage.setItem(STORAGE_KEY, String(endAt));
  notifyCountdownChange();
}

export function useSharedCountdown() {
  const [snapshot, setSnapshot] = useState<CountdownSnapshot>(() => getSnapshot());

  useEffect(() => {
    const syncSnapshot = () => {
      setSnapshot(getSnapshot());
    };

    const intervalId = window.setInterval(syncSnapshot, 1000);

    window.addEventListener(COUNTDOWN_EVENT, syncSnapshot);
    window.addEventListener('storage', syncSnapshot);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener(COUNTDOWN_EVENT, syncSnapshot);
      window.removeEventListener('storage', syncSnapshot);
    };
  }, []);

  return snapshot;
}

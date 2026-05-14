import { useState, useEffect } from 'react';

const KICKOFF = new Date('2026-06-11T19:00:00Z'); // Opening match

function getTimeLeft() {
  const now = new Date();
  const diff = KICKOFF.getTime() - now.getTime();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days:    Math.floor(diff / 86400000),
    hours:   Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000)  / 60000),
    seconds: Math.floor((diff % 60000)    / 1000),
  };
}

export default function CountdownTimer() {
  const [time, setTime] = useState(getTimeLeft);

  useEffect(() => {
    const t = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(t);
  }, []);

  const units = [
    { label: 'Days',    value: time.days    },
    { label: 'Hours',   value: time.hours   },
    { label: 'Minutes', value: time.minutes },
    { label: 'Seconds', value: time.seconds },
  ];

  return (
    <div className="flex items-center gap-3 sm:gap-5">
      {units.map(({ label, value }, i) => (
        <div key={label} className="flex items-center gap-3 sm:gap-5">
          <div className="text-center">
            <div
              className="text-3xl sm:text-5xl font-black tabular-nums leading-none"
              style={{ color: 'var(--color-gold)' }}
            >
              {String(value).padStart(2, '0')}
            </div>
            <div className="text-[11px] text-zinc-500 mt-1 uppercase tracking-wider">{label}</div>
          </div>
          {i < units.length - 1 && (
            <span className="text-2xl sm:text-4xl font-light text-zinc-600 -mt-3 select-none">:</span>
          )}
        </div>
      ))}
    </div>
  );
}

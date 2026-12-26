import {useEffect, useState} from 'react';
import {EVENT_CONFIG} from '../config/event';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  reached: boolean;
}

function computeTimeLeft(targetIso: string): TimeLeft {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - Date.now();

  if (diff <= 0) {
    return {days: 0, hours: 0, minutes: 0, seconds: 0, reached: true};
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {days, hours, minutes, seconds, reached: false};
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    computeTimeLeft(EVENT_CONFIG.targetIsoDate),
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(EVENT_CONFIG.targetIsoDate));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  if (timeLeft.reached) {
    return (
      <div className="border-y border-[#DDD2C1] py-6 text-center">
        <p className="font-display text-2xl font-medium text-[#3A322C] sm:text-3xl">
          ¡Hoy celebramos a {EVENT_CONFIG.honoreeName}!
        </p>
        <p className="mt-1.5 text-xs tracking-[0.14em] text-[#6B5F55] uppercase">
          {EVENT_CONFIG.dateLabel} · {EVENT_CONFIG.timeLabel}
        </p>
      </div>
    );
  }

  const units = [
    {label: 'Días', value: padTwo(timeLeft.days)},
    {label: 'Horas', value: padTwo(timeLeft.hours)},
    {label: 'Min', value: padTwo(timeLeft.minutes)},
    {label: 'Seg', value: padTwo(timeLeft.seconds)},
  ];

  return (
    <div
      className="border-y border-[#DDD2C1] py-6"
      aria-label="Cuenta regresiva hasta la celebración"
    >
      <p className="mb-4 text-center text-[11px] font-medium tracking-[0.22em] text-[#826731] uppercase">
        Faltan para brindar juntos
      </p>
      <div className="grid grid-cols-4 divide-x divide-[#DDD2C1]">
        {units.map((unit) => (
          <div key={unit.label} className="flex flex-col items-center px-2">
            <span className="font-display text-4xl leading-none font-medium text-[#3A322C] tabular-nums sm:text-5xl">
              {unit.value}
            </span>
            <span className="mt-2 text-[10px] font-medium tracking-[0.2em] text-[#6B5F55] uppercase sm:text-[11px]">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

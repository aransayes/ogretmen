import { useEffect, useState } from 'react';

export function ClockWidget() {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const seconds = now.getSeconds();
  const minutes = now.getMinutes();
  const hours = now.getHours() % 12;

  const secondAngle = seconds * 6;
  const minuteAngle = minutes * 6 + seconds * 0.1;
  const hourAngle = hours * 30 + minutes * 0.5;

  const timeString = new Intl.DateTimeFormat('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);

  const dateString = new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(now);

  const weekdayString = new Intl.DateTimeFormat('tr-TR', {
    weekday: 'long',
  }).format(now);

  const tickMarks = Array.from({ length: 12 }, (_, idx) => {
    const angle = (idx * 30 * Math.PI) / 180;
    const inner = idx % 3 === 0 ? 41 : 44;
    const outer = 49;
    return {
      idx,
      x1: 60 + inner * Math.sin(angle),
      y1: 60 - inner * Math.cos(angle),
      x2: 60 + outer * Math.sin(angle),
      y2: 60 - outer * Math.cos(angle),
      major: idx % 3 === 0,
    };
  });

  return (
    <section
      className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
      aria-label="Canlı Saat ve Tarih"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-sans text-xs font-semibold text-[#475569]">Saat ve Tarih</h2>
        <span className="text-xs text-[#64748B] capitalize">{weekdayString}</span>
      </div>

      <div className="flex flex-col items-center">
        <svg
          viewBox="0 0 120 120"
          className="w-32 h-32 mb-4"
          role="img"
          aria-label={`Saat ${timeString}`}
        >
          <circle
            cx="60"
            cy="60"
            r="56"
            fill="#F8FAFC"
            stroke="#CBD5E1"
            strokeWidth="2"
          />
          <circle cx="60" cy="60" r="52" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />

          {tickMarks.map((tick) => (
            <line
              key={tick.idx}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              stroke={tick.major ? '#0F2547' : '#94A3B8'}
              strokeWidth={tick.major ? 2.2 : 1.2}
              strokeLinecap="round"
            />
          ))}

          {/* Hour hand */}
          <line
            x1="60"
            y1="60"
            x2="60"
            y2="34"
            stroke="#0F2547"
            strokeWidth="3.2"
            strokeLinecap="round"
            transform={`rotate(${hourAngle} 60 60)`}
          />
          {/* Minute hand */}
          <line
            x1="60"
            y1="60"
            x2="60"
            y2="22"
            stroke="#334155"
            strokeWidth="2.2"
            strokeLinecap="round"
            transform={`rotate(${minuteAngle} 60 60)`}
          />
          {/* Second hand */}
          <line
            x1="60"
            y1="68"
            x2="60"
            y2="19"
            stroke="#1D4ED8"
            strokeWidth="1.4"
            strokeLinecap="round"
            transform={`rotate(${secondAngle} 60 60)`}
          />
          <circle cx="60" cy="60" r="3.5" fill="#1D4ED8" />
          <circle cx="60" cy="60" r="1.4" fill="#FFFFFF" />
        </svg>

        <div className="font-mono text-2xl font-semibold tracking-tight text-[#0F2547] tabular-nums">
          {timeString}
        </div>
        <div className="text-xs text-[#475569] mt-1">{dateString}</div>
      </div>
    </section>
  );
}

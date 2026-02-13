import { useState, useEffect, useRef } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownTimerProps {
  targetDate: string;
  label: string;
}

const CountdownTimer = ({ targetDate: targetDateStr, label }: CountdownTimerProps) => {
  const targetDate = new Date(targetDateStr).getTime();
  const prevTimeRef = useRef<TimeLeft | null>(null);

  const calculateTimeLeft = (): TimeLeft => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((difference % (1000 * 60)) / 1000),
    };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());
  const [flipping, setFlipping] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    const timer = setInterval(() => {
      const newTime = calculateTimeLeft();
      
      if (prevTimeRef.current) {
        const changes: { [key: string]: boolean } = {};
        if (newTime.seconds !== prevTimeRef.current.seconds) changes.seconds = true;
        if (newTime.minutes !== prevTimeRef.current.minutes) changes.minutes = true;
        if (newTime.hours !== prevTimeRef.current.hours) changes.hours = true;
        if (newTime.days !== prevTimeRef.current.days) changes.days = true;
        
        setFlipping(changes);
        setTimeout(() => setFlipping({}), 300);
      }
      
      prevTimeRef.current = newTime;
      setTimeLeft(newTime);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { value: timeLeft.days, label: 'DAYS', key: 'days' },
    { value: timeLeft.hours, label: 'HRS', key: 'hours' },
    { value: timeLeft.minutes, label: 'MIN', key: 'minutes' },
    { value: timeLeft.seconds, label: 'SEC', key: 'seconds' },
  ];

  return (
    <div className="countdown-container flex flex-col items-center">
      <p className="text-xs sm:text-sm font-semibold text-secondary mb-3 sm:mb-4 tracking-widest animate-pulse-soft text-center">
        ⏱️ {label}
      </p>
      <div className="flex items-center justify-center gap-1 sm:gap-3 md:gap-3 flex-nowrap">
        {timeUnits.map((unit, index) => (
          <div key={unit.key} className="flex items-center gap-1.5 sm:gap-3 md:gap-3">
            <div className={`countdown-unit ${flipping[unit.key] ? 'animate-flip-in' : ''}`}>
              <div className="countdown-number">
                {String(unit.value).padStart(2, '0')}
              </div>
              <div className="countdown-label">{unit.label}</div>
            </div>
            {index < timeUnits.length - 1 && (
              <span className="countdown-separator">:</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountdownTimer;

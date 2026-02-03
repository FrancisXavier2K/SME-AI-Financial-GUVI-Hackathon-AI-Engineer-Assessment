import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface HealthScoreGaugeProps {
  score: number;
  size?: number;
  showLabel?: boolean;
}

export default function HealthScoreGauge({ score, size = 200, showLabel = true }: HealthScoreGaugeProps) {
  const circleRef = useRef<SVGCircleElement>(null);
  const scoreRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (circleRef.current) {
      const circumference = 2 * Math.PI * 80;
      const offset = circumference - (score / 100) * circumference;
      
      gsap.fromTo(
        circleRef.current,
        { strokeDashoffset: circumference },
        {
          strokeDashoffset: offset,
          duration: 1.5,
          ease: 'power2.out',
        }
      );
    }

    if (scoreRef.current) {
      gsap.fromTo(
        scoreRef.current,
        { innerText: 0 },
        {
          innerText: score,
          duration: 1.5,
          ease: 'power2.out',
          snap: { innerText: 1 },
          onUpdate: function() {
            if (scoreRef.current) {
              scoreRef.current.innerText = Math.round(Number(this.targets()[0].innerText)).toString();
            }
          },
        }
      );
    }
  }, [score]);

  const getScoreColor = (s: number) => {
    if (s >= 80) return '#4ade80';
    if (s >= 60) return '#e7a65c';
    if (s >= 40) return '#fbbf24';
    return '#ef4444';
  };

  const getScoreLabel = (s: number) => {
    if (s >= 80) return 'Excellent';
    if (s >= 60) return 'Good';
    if (s >= 40) return 'Fair';
    return 'Needs Attention';
  };

  const center = size / 2;
  const radius = (size - 40) / 2;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="12"
        />
        {/* Progress circle */}
        <circle
          ref={circleRef}
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={getScoreColor(score)}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
          style={{
            filter: `drop-shadow(0 0 10px ${getScoreColor(score)}40)`,
          }}
        />
      </svg>
      
      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          ref={scoreRef}
          className="text-4xl font-display font-bold"
          style={{ color: getScoreColor(score) }}
        >
          0
        </span>
        {showLabel && (
          <>
            <span className="text-xs text-white/50 mt-1">out of 100</span>
            <span
              className="text-sm font-medium mt-1 px-2 py-0.5 rounded-full"
              style={{
                backgroundColor: `${getScoreColor(score)}20`,
                color: getScoreColor(score),
              }}
            >
              {getScoreLabel(score)}
            </span>
          </>
        )}
      </div>
    </div>
  );
}

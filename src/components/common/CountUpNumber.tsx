import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface CountUpNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}

export const CountUpNumber: React.FC<CountUpNumberProps> = ({
  value,
  prefix = '',
  suffix = '',
  decimals = 2,
  duration = 1.1,
  className = '',
}) => {
  const [displayValue, setDisplayValue] = useState<number>(0);
  const prevValueRef = useRef<number>(0);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const startVal = prevValueRef.current;
    const targetVal = value;
    const obj = { val: startVal };

    if (tweenRef.current) {
      tweenRef.current.kill();
    }

    tweenRef.current = gsap.to(obj, {
      val: targetVal,
      duration,
      ease: 'power2.out',
      onUpdate: () => {
        setDisplayValue(obj.val);
      },
      onComplete: () => {
        prevValueRef.current = targetVal;
      },
    });

    return () => {
      if (tweenRef.current) {
        tweenRef.current.kill();
      }
    };
  }, [value, duration]);

  const formatted = displayValue.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span className={`tabular-nums font-mono ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

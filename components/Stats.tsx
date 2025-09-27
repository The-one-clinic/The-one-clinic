import { useEffect, useState, useRef, memo } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

type StatItemProps = { 
    value: string; 
    label: string;
};

const StatItem = memo(({ value, label }: StatItemProps) => {
    const [ref, isVisible] = useIntersectionObserver({ threshold: 0.5, disconnectOnceVisible: true });
    const [count, setCount] = useState(0);
    const hasAnimated = useRef(false);

    const endValue = parseInt(value.replace(/\D/g, '')) || 0;
    const prefix = value.match(/^\D+/)?.[0] || '';
    const suffix = value.match(/\D+$/)?.[0] || '';
    const duration = 2000;

    useEffect(() => {
        if (isVisible && !hasAnimated.current) {
            hasAnimated.current = true;
            
            let startTime: number | null = null;
            const step = (timestamp: number) => {
                if (!startTime) startTime = timestamp;
                const progress = Math.min((timestamp - startTime) / duration, 1);
                const currentCount = Math.floor(progress * endValue);
                setCount(currentCount);

                if (progress < 1) {
                    requestAnimationFrame(step);
                } else {
                    setCount(endValue);
                }
            };
            requestAnimationFrame(step);
        }
    }, [isVisible, endValue, duration]);

    return (
        <div ref={ref} className="p-4">
            <p className="text-5xl md:text-6xl font-extrabold text-brand-accent">
                {prefix}{count}{suffix}
            </p>
            <p className="text-xl mt-2 text-gray-200">{label}</p>
        </div>
    );
});
StatItem.displayName = 'StatItem';


const stats = [
  { value: '5000+', label: 'ابتسامة جديدة' },
  { value: '15+', label: 'سنة خبرة' },
  { value: '98%', label: 'نسبة رضا العملاء' },
];

const Stats = () => {
  return (
    <section id="stats" className="py-20 bg-brand-dark text-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {stats.map((stat, index) => (
            <StatItem key={index} value={stat.value} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
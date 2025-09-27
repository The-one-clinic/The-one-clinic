import { useState, useEffect, useRef, RefObject } from 'react';

type ObserverOptions = {
  threshold?: number;
  rootMargin?: string;
  disconnectOnceVisible?: boolean;
};

export const useIntersectionObserver = (
  options: ObserverOptions = {}
): [RefObject<HTMLDivElement>, boolean] => {
  const { threshold = 0.1, rootMargin = '0px', disconnectOnceVisible = true } = options;
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (disconnectOnceVisible) {
            observer.disconnect();
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin, disconnectOnceVisible]);

  return [elementRef, isVisible];
};
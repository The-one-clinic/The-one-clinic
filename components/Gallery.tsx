import { useState, useCallback, useEffect, useRef } from 'react';
import { clinicImages } from '../constants';
import ProgressiveImage from './ProgressiveImage';

const Gallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const prevSlide = useCallback(() => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? clinicImages.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  }, [currentIndex]);

  const nextSlide = useCallback(() => {
    const isLastSlide = currentIndex === clinicImages.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  }, [currentIndex]);

  const goToSlide = (slideIndex: number) => {
    setCurrentIndex(slideIndex);
  };
  
  const resetTimeout = useCallback(() => {
    if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
    }
  }, []);

  useEffect(() => {
    resetTimeout();
    if (!isHovering) {
        timeoutRef.current = setTimeout(nextSlide, 3500);
    }
    return () => {
        resetTimeout();
    };
  }, [currentIndex, isHovering, nextSlide, resetTimeout]);


  const getTransformClass = (index: number) => {
    const baseClasses = 'absolute w-full md:w-3/4 lg:w-1/2 h-full transition-all duration-700 ease-in-out';
    if (index === currentIndex) {
      return `${baseClasses} transform scale-100 opacity-100 z-20`;
    }
    if (index === (currentIndex - 1 + clinicImages.length) % clinicImages.length) {
      return `${baseClasses} transform scale-75 opacity-40 rotate-y-minus-15 -translate-x-[90%] z-10`;
    }
    if (index === (currentIndex + 1) % clinicImages.length) {
      return `${baseClasses} transform scale-75 opacity-40 rotate-y-15 translate-x-[90%] z-10`;
    }
    return `${baseClasses} transform scale-50 opacity-0 hidden`;
  };
  
  return (
    <section id="gallery" className="py-20 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-brand-dark">لمحة عن عيادتنا</h2>
          <p className="text-gray-600 mt-4 text-lg">صممت لتمنحكم تجربة مريحة وفاخرة.</p>
        </div>

        <div 
          className="relative h-96 flex items-center justify-center perspective-container"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {clinicImages.map((image, index) => (
            <div key={index} className={getTransformClass(index)}>
              <ProgressiveImage src={image} alt={`Clinic view ${index + 1}`} loading="lazy" className="w-full h-full object-cover rounded-xl shadow-2xl" />
            </div>
          ))}
            {/* Navigation Buttons */}
            <div className="absolute z-30 flex justify-between w-full lg:w-3/4 px-4">
                <button onClick={prevSlide} className="bg-black/30 text-white p-3 rounded-full hover:bg-black/50 transition shadow-lg backdrop-blur-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                </button>
                <button onClick={nextSlide} className="bg-black/30 text-white p-3 rounded-full hover:bg-black/50 transition shadow-lg backdrop-blur-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </button>
            </div>
        </div>
        
        <div className="flex justify-center mt-8 space-x-2">
            {clinicImages.map((_, slideIndex) => (
                <button
                    key={slideIndex}
                    onClick={() => goToSlide(slideIndex)}
                    className={`h-3 rounded-full transition-all duration-300 ${currentIndex === slideIndex ? 'w-8 bg-brand-accent' : 'w-3 bg-gray-300'}`}
                    aria-label={`Go to slide ${slideIndex + 1}`}
                ></button>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
import { useState, useEffect, ImgHTMLAttributes } from 'react';

interface ProgressiveImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
}

const ProgressiveImage = ({ src, alt, className, ...props }: ProgressiveImageProps) => {
  const [currentSrc, setCurrentSrc] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  
  // Create a low-quality placeholder URL from the original src
  const placeholderSrc = src.replace('/upload/', '/upload/w_30,e_blur:500,q_auto:low/');

  useEffect(() => {
    // Start with the placeholder
    setCurrentSrc(placeholderSrc);

    // Load the high-resolution image
    const highResImage = new Image();
    highResImage.src = src;
    highResImage.onload = () => {
      // Once loaded, update the src and set the loaded state
      setCurrentSrc(src);
      setIsLoaded(true);
    };
  }, [src, placeholderSrc]);

  return (
    <img
      src={currentSrc}
      alt={alt}
      // Apply a blur filter that transitions away when the full image is loaded
      className={`${className} transition-all duration-700 ease-in-out ${isLoaded ? 'blur-0' : 'blur-lg'}`}
      {...props}
    />
  );
};

export default ProgressiveImage;
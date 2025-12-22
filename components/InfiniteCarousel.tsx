
import React from 'react';

interface InfiniteCarouselProps {
  items: React.ReactNode[];
  speed?: 'slow' | 'medium' | 'fast';
  direction?: 'left' | 'right';
  className?: string;
  pauseOnHover?: boolean;
}

const InfiniteCarousel: React.FC<InfiniteCarouselProps> = ({ 
  items, 
  speed = 'medium', 
  direction = 'left',
  className = '',
  pauseOnHover = true
}) => {
  const speedClasses = {
    slow: 'duration-[60s]',
    medium: 'duration-[30s]',
    fast: 'duration-[15s]'
  };

  const animationClass = direction === 'left' ? 'animate-marquee' : 'animate-marquee-reverse';

  return (
    <div className={`overflow-hidden whitespace-nowrap relative ${className}`}>
      <div 
        className={`inline-block whitespace-nowrap ${animationClass} ${speedClasses[speed]} ${pauseOnHover ? 'hover:[animation-play-state:paused]' : ''}`}
      >
        {/* Render items twice for seamless loop */}
        <div className="inline-flex items-center gap-12 px-6">
          {items.map((item, idx) => (
            <div key={`set1-${idx}`} className="inline-block">
              {item}
            </div>
          ))}
        </div>
        <div className="inline-flex items-center gap-12 px-6">
          {items.map((item, idx) => (
            <div key={`set2-${idx}`} className="inline-block">
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InfiniteCarousel;

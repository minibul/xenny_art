import { useRef, useEffect, useState } from 'react';
import heroImage from 'figma:asset/7d9002935a47d3a9ed2a431f249bbc5c5be3e712.png';

const PARALLAX_RATE = 0.35;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const offset = rect.top < 0 ? -rect.top * PARALLAX_RATE : 0;
      setParallaxY(offset);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="hero" 
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Hero image with parallax */}
      <div
        className="absolute left-0 right-0 w-full"
        style={{
          top: '-20%',
          height: '120%',
          transform: `translate3d(0, ${parallaxY}px, 0)`,
          willChange: 'transform',
        }}
      >
        <img 
          src={heroImage}
          alt="Xenny Hirvi Portfolio"
          className="w-full h-full object-cover"
          style={{ 
            objectPosition: 'center 30%',
            imageRendering: 'high-quality',
            WebkitBackfaceVisibility: 'hidden',
            backfaceVisibility: 'hidden'
          }}
        />
      </div>
      {/* Optional overlay for better text readability if needed */}
      <div className="absolute inset-0 bg-black/10"></div>
      
      {/* Portfolio Title */}
      <div 
        className="absolute inset-0 flex flex-col items-center justify-center gap-2 md:gap-4 mt-8 px-4"
        style={{ transform: 'translateY(-5%)' }}
      >
        <h1 
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl drop-shadow-2xl tracking-wider text-center"
          style={{ 
            fontFamily: '"Quicksand", sans-serif',
            fontWeight: 600,
            color: '#D8C5EA'
          }}
        >
          PORTFOLIO
        </h1>
        <p 
          className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl drop-shadow-xl tracking-wide text-center"
          style={{ 
            fontFamily: '"Quicksand", sans-serif',
            fontWeight: 600,
            color: '#AB97C2'
          }}
        >
          XENNY HIRVI
        </p>
      </div>
    </section>
  );
}
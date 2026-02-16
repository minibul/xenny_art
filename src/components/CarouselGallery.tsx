import { useRef, useEffect } from 'react';

// Фото из public/carousel — base гарантирует правильный URL при любом base в Vite
const base = typeof import.meta.env.BASE_URL === 'string' ? import.meta.env.BASE_URL : '/';
const carouselBase = base.endsWith('/') ? `${base}carousel/` : `${base}/carousel/`;
const carouselImages: string[] = [
  `${carouselBase}photo_1_2026-02-03_17-42-00.jpg`,
  `${carouselBase}photo_2_2026-02-03_17-42-00.jpg`,
  `${carouselBase}photo_3_2026-02-03_17-42-00.jpg`,
  `${carouselBase}photo_4_2026-02-03_17-42-00.jpg`,
  `${carouselBase}photo_5_2026-02-03_17-42-00.jpg`,
  `${carouselBase}photo_6_2026-02-03_17-42-00.jpg`,
  `${carouselBase}photo_7_2026-02-03_17-42-00.jpg`,
  `${carouselBase}photo_8_2026-02-03_17-42-00.jpg`,
  `${carouselBase}photo_9_2026-02-03_17-42-00.jpg`,
  `${carouselBase}photo_10_2026-02-03_17-42-00.jpg`,
  `${carouselBase}photo_11_2026-02-03_17-42-00.jpg`,
];

const IMAGE_SIZE = 400;
const GAP = 12;
const SCROLL_DURATION = 35; // секунд на один полный цикл (один набор фото)
const ONE_SET_WIDTH = carouselImages.length * (IMAGE_SIZE + GAP);

export function CarouselGallery() {
  const stripRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const startTime = performance.now();
    const pixelsPerMs = ONE_SET_WIDTH / (SCROLL_DURATION * 1000);

    const tick = () => {
      const elapsed = performance.now() - startTime;
      const scroll = (elapsed * pixelsPerMs) % ONE_SET_WIDTH;
      if (stripRef.current) {
        stripRef.current.style.transform = `translateX(-${scroll}px)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const stripImages = [...carouselImages, ...carouselImages];

  return (
    <section id="gallery" className="py-16 bg-gradient-to-b from-[var(--creative-purple)]/5 to-transparent overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 mb-5">
        <h2 className="text-3xl md:text-4xl mb-4 text-center text-[#8B89FF]">
          Gallery
        </h2>
        <p className="text-center text-foreground/70 max-w-2xl mx-auto">
          Moments and inspiration
        </p>
      </div>

      {/* Лента от края до края экрана */}
      <div className="w-full overflow-hidden">
        <div
          ref={stripRef}
          className="flex w-max"
          style={{ gap: GAP }}
        >
          {stripImages.map((src, i) => (
            <img
              key={`${i}-${src}`}
              src={src}
              alt={`Gallery ${(i % carouselImages.length) + 1}`}
              width={IMAGE_SIZE}
              height={IMAGE_SIZE}
              className="flex-shrink-0 object-cover shadow-md"
              style={{ width: IMAGE_SIZE, height: IMAGE_SIZE }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState, useRef, useEffect } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { X, ChevronLeft, ChevronRight, ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import calendarImage from '../assets/24b9c09aa4a195a9d3df31be373d81c2b18c5c1d.png';
import calendarDetail1 from '../assets/0c60cdd00a25e3fd2129e034f53724728312db5b.png';
import calendarDetail2 from '../assets/295679c4be5c50fa8c9e7959260d652dc97b7d10.png';
import calendarDetail3 from '../assets/abc80a153fe92880a14ef305c5cd7548b3c032a0.png';
import shopBackground from '../assets/Nordic.jpg';

const shopItems = [
  {
    id: '1',
    title: "Magical 2026 Calendar",
    price: 20,
    image: calendarImage,
    description: "Beautiful illustrated calendar with kind wishes in every month",
    detailImages: [calendarDetail1, calendarDetail2, calendarDetail3]
  }
];

const PARALLAX_RATE = 0.35; // фон двигается медленнее скролла

export function Shop() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedItem, setSelectedItem] = useState<typeof shopItems[0] | null>(null);
  const [parallaxY, setParallaxY] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const setDesktop = () => setIsDesktop(mq.matches);
    setDesktop();
    mq.addEventListener('change', setDesktop);
    return () => mq.removeEventListener('change', setDesktop);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      // когда секция уезжает вверх (скролл вниз), сдвигаем фон вниз относительно секции — создаёт эффект «медленного» фона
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

  const openModal = (item: typeof shopItems[0]) => {
    setSelectedItem(item);
    setCurrentImageIndex(0);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
  };

  const nextImage = () => {
    if (selectedItem) {
      setCurrentImageIndex((prev) => 
        prev === selectedItem.detailImages.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedItem) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedItem.detailImages.length - 1 : prev - 1
      );
    }
  };

  return (
    <section 
      ref={sectionRef}
      id="shop" 
      className="py-20 px-6 relative overflow-hidden"
    >
      {/* Background image with parallax */}
      <div 
        className="absolute left-0 right-0 w-full"
        style={{
          top: '-15%',
          height: '130%',
          backgroundImage: `url(${shopBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: isDesktop ? 'center 95%' : 'center 35%',
          backgroundRepeat: 'no-repeat',
          imageRendering: 'high-quality',
          WebkitBackfaceVisibility: 'hidden',
          backfaceVisibility: 'hidden',
          transform: `translate3d(0, ${parallaxY}px, 0)`,
          willChange: 'transform'
        }}
      />
      
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/20"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-3xl md:text-4xl mb-4 text-center text-white drop-shadow-lg">
          Little Art Shop
        </h2>
        <p className="text-center text-white/90 mb-12 text-lg drop-shadow-md">
          Is now in the development and will be ready soon
        </p>
        
        <div className="flex justify-start">
          {shopItems.slice(0, 1).map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group cursor-pointer w-full max-w-sm"
              onClick={() => openModal(item)}
            >
              <div className="relative overflow-hidden">
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-[var(--creative-green)] text-white px-3 py-1 rounded-full text-sm">
                    €{item.price}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl mb-2 text-black">{item.title}</h3>
                <p className="text-foreground/70 mb-4">{item.description}</p>
                
                <Button
                  className="w-full bg-gradient-to-r from-[var(--creative-teal)] to-[var(--creative-green)] hover:from-[var(--creative-green)] hover:to-[var(--creative-teal)] text-white h-12 rounded-xl transition-all duration-300"
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(item);
                  }}
                >
                  Buy Now
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal with Carousel */}
      {isModalOpen && selectedItem && (
        <div 
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div 
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute -top-12 right-0 text-white hover:text-[var(--creative-red)] transition-colors"
            >
              <X size={32} />
            </button>

            {/* Carousel */}
            <div className="relative bg-white rounded-2xl overflow-hidden">
              <div className="relative h-[600px]">
                <img
                  src={selectedItem.detailImages[currentImageIndex]}
                  alt={`${selectedItem.title} - Image ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all"
              >
                <ChevronRight size={24} />
              </button>

              {/* Dots Indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {selectedItem.detailImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentImageIndex 
                        ? 'bg-[var(--creative-teal)] w-6' 
                        : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
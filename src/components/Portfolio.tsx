import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import rainIllustration from 'figma:asset/9b5e0f25d9356d11ff7035983dcefd397302f423.png';
import magicWorldIllustration from '../assets/IMG_1319.JPG';
import underwaterIllustration from 'figma:asset/ee7e0603c66ad39d679360427ee9be2234b674d9.png';
import mouseFlowersIllustration from 'figma:asset/c4f627a7b7b1aa3291bfac497cc7c61b1edd1f81.png';
import wolfChildIllustration from 'figma:asset/41bc4b4b28ac4444110ffda768a5c33ec6044279.png';
import fireDragonIllustration from 'figma:asset/7675a70394317edef7ae24ccb563fa472a0f1a75.png';
import whaleBoatIllustration from 'figma:asset/2348666b194d9c3042e4c31edec707e0f6196415.png';
import koiGirlIllustration from 'figma:asset/6148adee59a012bf867b7f2ead0e6db62bbd2c1b.png';
import spaceWhaleIllustration from 'figma:asset/404871f7d1f820bb379bf001d8ca28c840657ecb.png';
import spiritFoxIllustration from 'figma:asset/c123771780e99704d8136f1ed1fe417f32f52db7.png';
import halloweenCatIllustration from 'figma:asset/3d7cc2602f35278dcd08df53d0cceba522d31f18.png';
import storyTimeIllustration from 'figma:asset/a8324d537cd074639291814c54698fdcf2b8625a.png';
import lighthouseIllustration from '../assets/lighthouse.jpg';
import bulkaIllustration from '../assets/bulka.jpg';
import parisIllustration from '../assets/paris.jpg';
import pumkinLateIllustration from '../assets/pumkinLate.jpg';
import nikaIllustration from '../assets/nika.jpg';
import belkaIllustration from '../assets/belka.jpg';
import fishIllustration from '../assets/fish.jpg';
import siilIllustration from '../assets/siil.png';
import siilVideo from '../assets/video.mp4';
import foxFlowersIllustration from '../assets/fox-flowers.png';
import foxFlowersVideo from '../assets/foxvidio.mp4';

const portfolioItems: Array<{
  id: number;
  image: string;
  title: string;
  video?: string;
}> = [
  {
    id: 1,
    image: rainIllustration,
    title: "Rainy Day Magic"
  },
  {
    id: 2,
    image: magicWorldIllustration,
    title: "Magical Memories"
  },
  {
    id: 3,
    image: underwaterIllustration,
    title: "Ocean Dreams"
  },
  {
    id: 4,
    image: mouseFlowersIllustration,
    title: "Mouse Garden"
  },
  {
    id: 5,
    image: wolfChildIllustration,
    title: "Night Guardians"
  },
  {
    id: 6,
    image: fireDragonIllustration,
    title: "Fire Princess"
  },
  {
    id: 7,
    image: whaleBoatIllustration,
    title: "Arctic Adventure"
  },
  {
    id: 8,
    image: koiGirlIllustration,
    title: "Koi Pond Dreams"
  },
  {
    id: 9,
    image: spaceWhaleIllustration,
    title: "Cosmic Journey"
  },
  {
    id: 10,
    image: spiritFoxIllustration,
    title: "Spirit Fox"
  },
  {
    id: 11,
    image: halloweenCatIllustration,
    title: "Halloween Night"
  },
  {
    id: 12,
    image: storyTimeIllustration,
    title: "Story Time"
  },
  {
    id: 13,
    image: lighthouseIllustration,
    title: "Whale & Lighthouse"
  },
  {
    id: 14,
    image: nikaIllustration,
    title: "Nika & Fox"
  },
  {
    id: 15,
    image: pumkinLateIllustration,
    title: "Pumpkin Latte"
  },
  {
    id: 16,
    image: bulkaIllustration,
    title: "Friendship"
  },
  {
    id: 17,
    image: parisIllustration,
    title: "Paris Moment"
  },
  {
    id: 18,
    image: fishIllustration,
    title: "Golden Fish"
  },
  {
    id: 19,
    image: belkaIllustration,
    title: "Cozy Squirrel"
  },
  {
    id: 20,
    image: siilIllustration,
    title: "Autumn Hedgehog",
    video: siilVideo
  },
  {
    id: 21,
    image: foxFlowersIllustration,
    title: "Fox in Bloom",
    video: foxFlowersVideo
  }
];

export function Portfolio() {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const handleKeyDown = (e: React.KeyboardEvent, item: typeof portfolioItems[0]) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const index = portfolioItems.findIndex(i => i.id === item.id);
      setSelectedImageIndex(index);
    }
  };

  const handleModalKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      setSelectedImageIndex(null);
    } else if (e.key === 'ArrowLeft') {
      goToPrevious();
    } else if (e.key === 'ArrowRight') {
      goToNext();
    }
  };

  const goToPrevious = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex(selectedImageIndex > 0 ? selectedImageIndex - 1 : portfolioItems.length - 1);
    }
  };

  const goToNext = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex(selectedImageIndex < portfolioItems.length - 1 ? selectedImageIndex + 1 : 0);
    }
  };

  useEffect(() => {
    if (selectedImageIndex !== null) {
      document.addEventListener('keydown', handleModalKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.removeEventListener('keydown', handleModalKeyDown);
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleModalKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [selectedImageIndex]);

  return (
    <>
      <section id="portfolio" className="py-8 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-1 md:gap-3">
            {portfolioItems.map((item) => (
              <div
                key={item.id}
                tabIndex={0}
                role="button"
                aria-label={`Посмотреть изображение "${item.title}" в полном размере`}
                className="group relative overflow-hidden cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl aspect-square md:aspect-[3/4] focus:outline-none focus:ring-2 focus:ring-[#8B89FF] focus:ring-offset-2"
                onClick={() => {
                  const index = portfolioItems.findIndex(i => i.id === item.id);
                  setSelectedImageIndex(index);
                }}
                onKeyDown={(e) => handleKeyDown(e, item)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white text-xl mb-2 hidden md:block">{item.title}</h3>
                    <div className="w-12 h-1 bg-[var(--creative-orange)] rounded-full hidden md:block"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Модальное окно для увеличенного просмотра с каруселью */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            onClick={() => setSelectedImageIndex(null)}
          >
            <div className="relative w-full h-full max-w-6xl flex items-center justify-center">
              {/* Кнопка закрытия */}
              <button
                onClick={() => setSelectedImageIndex(null)}
                className="absolute top-4 right-4 text-white hover:text-[#8B89FF] transition-colors duration-200 z-20 bg-black/30 rounded-full p-2"
                aria-label="Закрыть изображение"
              >
                <X size={24} />
              </button>

              {/* Кнопка "Предыдущее" */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToPrevious();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-[#8B89FF] transition-all duration-200 z-20 bg-black/30 rounded-full p-3 hover:bg-black/50"
                aria-label="Предыдущее изображение"
              >
                <ChevronLeft size={32} />
              </button>

              {/* Кнопка "Следующее" */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToNext();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-[#8B89FF] transition-all duration-200 z-20 bg-black/30 rounded-full p-3 hover:bg-black/50"
                aria-label="Следующее изображение"
              >
                <ChevronRight size={32} />
              </button>

              {/* Контейнер изображения */}
              <motion.div
                key={selectedImageIndex}
                initial={{ scale: 0.8, opacity: 0, x: 100 }}
                animate={{ scale: 1, opacity: 1, x: 0 }}
                exit={{ scale: 0.8, opacity: 0, x: -100 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative w-full h-full flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative flex items-center justify-center">
                  {portfolioItems[selectedImageIndex].video ? (
                    <video
                      src={portfolioItems[selectedImageIndex].video}
                      controls
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
                    />
                  ) : (
                    <img
                      src={portfolioItems[selectedImageIndex].image}
                      alt={portfolioItems[selectedImageIndex].title}
                      className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
                    />
                  )}
                </div>
                
                {/* Информация об изображении - теперь привязана к нижнему краю родительского контейнера */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6"
                >
                  <div className="max-w-6xl mx-auto">
                    <h3 className="text-white text-2xl mb-2">{portfolioItems[selectedImageIndex].title}</h3>
                    <div className="flex items-center justify-between">
                      <div className="w-16 h-1 bg-[var(--creative-orange)] rounded-full"></div>
                      <span className="text-white/70 text-sm">
                        {selectedImageIndex + 1} из {portfolioItems.length}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Индикаторы */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
                {portfolioItems.map((_, index) => (
                  <button
                    key={index}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedImageIndex(index);
                    }}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === selectedImageIndex 
                        ? 'bg-[#8B89FF] scale-125' 
                        : 'bg-white/40 hover:bg-white/60'
                    }`}
                    aria-label={`Перейти к изображению ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
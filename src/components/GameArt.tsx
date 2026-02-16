import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import gameArtPreview from "../assets/c0c9f6deb34a512c255ced2a74446b1ca162caf5.png";
import gameArtFull from "../assets/5a1cd8cac7d619f42e6e5279c29433d7fe747929.png";
import charactersPreview from "../assets/af48bf8ab08f855f00a9b895a64efbcb8ec842f7.png";
import chickenFull from "../assets/baa4aca10593be1a07855374ca79b94fa1ab660e.png";
import volcanoPreview from "../assets/f66c67069553c81173d81d0d139bed0d5d3704ca.png";
import aztecFull from "../assets/5c3dd72e58e342d41f14204b11dbfb8f27395ae8.png";
import lemurPreview from "../assets/c0715eb1f5309bd7ed4b8b1e29dc12056d0acd39.png";
import lemurFull from "../assets/Lemur.webp";
import goldPreview from "../assets/1db43fd2862ed1d424a7301e4653c3cffe2a10eb.png";
import goldFull from "../assets/3fbf334c482ecfb1cd4fca932cb65b5b9c43242f.png";
import fruitsPreview from "../assets/b505fbea46439efb0978831d4bd722bec599f1c0.png";
import fruitsFull from "../assets/ab9b1e3d71d794fe52bf26837db2e62852fd1071.png";

const gameArtData = [
  {
    id: 1,
    preview: gameArtPreview,
    full: gameArtFull,
    title: "Alchemy Fortunes",
    alt: "Alchemy Fortunes - Game art title screen with magical atmosphere",
    fullAlt:
      "Alchemy Fortunes - Complete game art showcasing magical potions, crystals and mobile game interface",
    description: "Alchemy Fortunes is a cluster-based slot where symbol readability was the main focus. Since many icons appear on the reels at once and in smaller sizes, they had to stay clear and instantly recognizable.\n\nAll symbols were hand-drawn in Photoshop. I worked with bold shapes and bright, high-contrast colors to keep the grid clean, dynamic, and easy to read while maintaining a magical alchemy atmosphere.\n\nThis project reflects my ability to design visuals that support game mechanics without losing style and personality.",
  },
  {
    id: 2,
    preview: charactersPreview,
    full: chickenFull,
    title: "ChickenVille 2024",
    alt: "ChickenVille - Game characters preview",
    fullAlt:
      "ChickenVille 2024 - Complete game art showcasing characters, symbols and game interface",
    description: "Chickenville Power Combo was a fun and character-driven project with vibrant farm world full of personality and humor. The goal was to design a playful environment and memorable farm characters while keeping a strong, cohesive cartoon style throughout the game.\n\nAll visuals were illustrated by hand in Procreate. This project was created by my colleague and I, we were working as a team. I focused on building expressive characters, dynamic compositions, low symbols and experimenting with textures and custom brushes to give the artwork warmth and depth. It was important to keep the tone light, exaggerated, and comedic, while still ensuring clarity and readability for gameplay.\n\nThis project allowed me to fully embrace hand-drawn illustration, push stylization, and bring a joyful, animated energy into every detail of the game.",
    link: {
      text: "You can play the game here:",
      url: "https://slotcatalog.com/en/slots/chickenville-power-combo"
    },
  },
  {
    id: 3,
    preview: aztecFull,
    full: volcanoPreview,
    title: "Aztec Inferno: Gold Eruption",
    alt: "Aztec Inferno - Game art showcasing Aztec character, symbols and slot game interface",
    fullAlt:
      "Aztec Inferno: Gold Eruption - Complete game art with volcano eruption",
    description: "Aztec Inferno was a bold and experimental slot project where I explored the fusion of classic casino symbols with a dramatic Aztec-inspired visual style. The goal was to respect the traditional slot structure while giving it a powerful, fiery personality.",
    link: {
      text: "You can play the game here",
      url: "https://slotcatalog.com/en/slots/aztec-inferno-gold-eruption"
    },
    additionalText: "About 90% of the visual foundation was created using Leonardo AI and Adobe Firefly, which I then carefully refined and brought to life in Photoshop. The real work was in shaping, polishing, and unifying all elements so they felt like part of the same world.\n\nThis project allowed me to experiment with AI as a creative partner while maintaining full artistic control and preparing clean, animation-ready assets for production.",
  },
  {
    id: 4,
    preview: goldPreview,
    full: goldFull,
    title: "Gold Collector",
    alt: "Gold Collector - Mega Big Win screen with miner character",
    fullAlt:
      "Gold Collector - Complete game art showcasing mining theme, symbols, scatter, and game interface elements",
    description: "Gold Collector was the first game in a series built around a charismatic miner and a rewarding collector mechanic. The goal was to create a strong, energetic visual identity that supported dynamic gameplay.\n\nAll graphics were hand-drawn in Photoshop, including character design, symbols, and UI elements. The warm gold palette and expressive style helped enhance the game's intensity and reward feeling.\n\nThe successful combination of mechanics, pacing, and visuals led the game to achieve Gold status performance in international lobbies.",
    link: {
      text: "You can play the game",
      url: "https://slotcatalog.com/en/slots/Gold-Collector"
    },
  },
  {
    id: 5,
    preview: lemurPreview,
    full: lemurFull,
    title: "Lemur Loot",
    alt: "Lemur Loot - Game art title screen with jungle adventure theme",
    fullAlt:
      "Lemur Loot - Complete game art showcasing character design, game elements, symbols and interface",
    description: "Game concept:\nSymbols, Host Character, UI elements",
  },
  {
    id: 6,
    preview: fruitsPreview,
    full: fruitsFull,
    title: "Tropical Fruits Slot",
    alt: "Tropical Fruits Slot - Game symbols including wild toucan, cherries, plum, and watermelon",
    fullAlt:
      "Tropical Fruits Slot - Complete symbol set showcasing fruit theme with wild symbols and detailed design process",
  },
];

export function GameArt() {
  const [openModal, setOpenModal] = useState<number | null>(null);

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      setOpenModal(null);
    }
  };

  useEffect(() => {
    if (openModal !== null) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [openModal]);

  return (
    <>
      <section id="gameart" className="py-8 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 auto-rows-fr">
            {gameArtData.map((game) => (
              <div
                key={game.id}
                className="cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl overflow-hidden h-full"
                onClick={() => setOpenModal(game.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setOpenModal(game.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View full size ${game.title} image`}
              >
                <img
                  src={game.preview}
                  alt={game.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Модальное окно для увеличенного просмотра */}
      <AnimatePresence>
        {openModal !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm overflow-y-auto"
            onClick={() => setOpenModal(null)}
          >
            <div className="relative w-full min-h-full flex justify-center p-4">
              {/* Кнопка закрытия */}
              <button
                onClick={() => setOpenModal(null)}
                className="fixed top-4 right-4 text-white hover:text-[#8B89FF] transition-colors duration-200 z-20 bg-black/30 rounded-full p-2"
                aria-label="Закрыть изображение"
              >
                <X size={24} />
              </button>

              {/* Контейнер изображения */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative w-full max-w-6xl flex flex-col items-center"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative flex items-center justify-center w-full">
                  <img
                    src={gameArtData.find((g) => g.id === openModal)?.full}
                    alt={gameArtData.find((g) => g.id === openModal)?.fullAlt}
                    className="w-auto h-auto max-w-full rounded-lg shadow-2xl"
                  />
                </div>

                {/* Информация об изображении */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="w-full mt-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 rounded-lg"
                >
                  <div className="max-w-6xl mx-auto">
                    <h3 className="text-white text-2xl mb-2">
                      {gameArtData.find((g) => g.id === openModal)?.title}
                    </h3>
                    <div className="w-16 h-1 bg-[var(--creative-orange)] rounded-full mb-4"></div>
                    {(() => {
                      const currentGame = gameArtData.find((g) => g.id === openModal);
                      if (!currentGame) return null;
                      
                      return (
                        <div className="text-white/90 text-base leading-relaxed space-y-4">
                          {currentGame.description && (
                            <p className="whitespace-pre-line">{currentGame.description}</p>
                          )}
                          {currentGame.link && (
                            <p>
                              {currentGame.link.text}{" "}
                              <a
                                href={currentGame.link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#8B89FF] hover:text-[#a5a3ff] underline transition-colors duration-200"
                                onClick={(e) => e.stopPropagation()}
                              >
                                {currentGame.link.url}
                              </a>
                            </p>
                          )}
                          {currentGame.additionalText && (
                            <p className="whitespace-pre-line">{currentGame.additionalText}</p>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

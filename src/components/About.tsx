import { useState } from 'react';
import artistPortrait from 'figma:asset/8bf50ebec94826cccda37c3a437dd231a5021170.png';
import artistPhoto from 'figma:asset/271ddcb7d4d2725d403323b19cfe0eebedd08fc6.png';

export function About() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <section id="about" className="py-20 px-6 bg-gradient-to-br from-[var(--creative-teal)]/10 to-[var(--creative-purple)]/10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl mb-16 text-center text-[#8B89FF]">
          About Me
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-foreground/80">
                Hi! I'm Xenny, a passionate illustrator who believes in the magic of colors and the power of imagination. 
                My work focuses on creating vibrant, joyful illustrations that bring stories to life.
              </p>
              
              <p className="text-lg leading-relaxed text-foreground/80">
                I specialize in children's book illustrations, character design, and digital art. Each piece I create 
                is infused with warmth, creativity, and a touch of whimsy that appeals to both children and adults.
              </p>
              
              <p className="text-lg leading-relaxed text-foreground/80">
                When I'm not drawing, you can find me exploring nature for inspiration, reading fantasy novels, 
                or experimenting with new artistic techniques.
              </p>
              
              <div className="flex flex-wrap gap-3 mt-8">
                {['Digital Art', 'Character Design', 'Children\'s Books', 'Concept Art', 'Illustration'].map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-[var(--creative-orange)] text-white rounded-full text-sm hover:bg-[var(--creative-red)] transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-3 bg-gradient-to-r from-[var(--creative-red)] via-[var(--creative-orange)] to-[var(--creative-teal)] rounded-2xl blur-lg opacity-20"></div>
              
              {/* 3D Flip Card Container */}
              <div 
                className="relative w-80 h-[480px] cursor-pointer"
                style={{ perspective: '1000px' }}
                onMouseEnter={() => setIsFlipped(true)}
                onMouseLeave={() => setIsFlipped(false)}
              >
                <div 
                  className="relative w-full h-full transition-transform duration-700"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                  }}
                >
                  {/* Front Side - Artist Portrait */}
                  <div 
                    className="absolute w-full h-full rounded-2xl overflow-hidden border-4 border-white shadow-2xl"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <img
                      src={artistPortrait}
                      alt="Xenny Hirvi - Artist Portrait"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Back Side - Artist Photo */}
                  <div 
                    className="absolute w-full h-full rounded-2xl overflow-hidden border-4 border-white shadow-2xl"
                    style={{ 
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)'
                    }}
                  >
                    <img
                      src={artistPhoto}
                      alt="Xenny Hirvi - Photo"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
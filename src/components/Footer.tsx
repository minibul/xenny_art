import { Instagram, ExternalLink } from 'lucide-react';

export function Footer() {
  const socialLinks = [
    {
      name: 'Instagram',
      icon: Instagram,
      url: 'https://instagram.com/xennyhirvi',
      color: 'hover:text-[var(--creative-red)]'
    },
    {
      name: 'Behance',
      icon: ExternalLink,
      url: 'https://www.behance.net/XennyMe',
      color: 'hover:text-[var(--creative-teal)]'
    }
  ];

  return (
    <footer className="py-16 px-6 bg-gradient-to-t from-[var(--creative-purple)]/5 to-transparent" style={{ backgroundColor: '#ddd3ec' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h3 className="text-3xl mb-4 text-[#8B89FF]">
            Let's Stay Connected
          </h3>
          <p className="text-foreground/70 text-lg">
            Follow my journey and see my latest creations
          </p>
        </div>
        
        <div className="flex justify-center space-x-8 mb-8">
          {socialLinks.map((link) => {
            const IconComponent = link.icon;
            return (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex flex-col items-center space-y-2 text-foreground/60 transition-all duration-300 ${link.color} hover:scale-110 group`}
              >
                <div className="p-3 rounded-full bg-white shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                  <IconComponent size={24} />
                </div>
                <span className="text-sm">{link.name}</span>
              </a>
            );
          })}
        </div>
        
        <div className="text-center pt-8 border-t border-border">
          <p className="text-foreground/50">
            © 2024 Xenny Hirvi. All rights reserved. Made with ❤️ and lots of colors.
          </p>
        </div>
      </div>
    </footer>
  );
}
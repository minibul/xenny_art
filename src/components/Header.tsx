import { useState, useEffect, useRef } from 'react';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

export function Header({ onCartClick }: { onCartClick: () => void }) {
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isScrollingFromClick = useRef(false);
  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      // Меняем фон меню когда прокрутили больше высоты экрана (после hero-секции)
      setIsScrolled(window.scrollY > window.innerHeight - 100);

      // Автоматически обновляем activeSection только если скролл не был инициирован кликом
      if (!isScrollingFromClick.current) {
        const sections = ['hero', 'portfolio', 'gameart', 'about', 'contact', 'shop'];
        const headerHeight = 80;
        
        for (const sectionId of sections) {
          const element = document.getElementById(sectionId);
          if (element) {
            const rect = element.getBoundingClientRect();
            // Секция считается активной, если её верхняя часть находится в верхней половине экрана
            if (rect.top <= headerHeight + 100 && rect.bottom >= headerHeight) {
              setActiveSection(sectionId);
              break;
            }
          }
        }
      }
    };

    // Вызываем handleScroll при монтировании для установки начальной секции
    handleScroll();
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    // Устанавливаем активную секцию при клике
    setActiveSection(sectionId);
    
    // Закрываем мобильное меню при клике
    setIsMobileMenuOpen(false);
    
    // Отключаем автоматическое обновление на время программного скролла
    isScrollingFromClick.current = true;
    
    const element = document.getElementById(sectionId);
    if (element) {
      // Для hero-секции скроллим в самый верх
      if (sectionId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        // Для остальных секций учитываем высоту хедера
        const headerHeight = 80;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - headerHeight;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
    
    // Включаем автоматическое обновление через 1 секунду после завершения скролла
    setTimeout(() => {
      isScrollingFromClick.current = false;
    }, 1000);
  };

  const menuItems = [
    { id: 'hero', label: 'Home' },
    { id: 'portfolio', label: 'Illustrations' },
    { id: 'gameart', label: 'Game Art' },
    { id: 'about', label: 'About me' },
    { id: 'contact', label: 'Contact' },
    { id: 'shop', label: 'Shop' }
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#5f576c] shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4">
        {/* Desktop Navigation */}
        <nav className="hidden md:flex flex-wrap justify-center gap-8 items-center">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`px-6 py-3 transition-all duration-300 hover:scale-105 relative ${
                activeSection === item.id
                  ? 'text-white'
                  : 'text-white/80 hover:text-white'
              }`}
              style={{ fontFamily: 'Roboto, sans-serif' }}
            >
              {item.label}
              {activeSection === item.id && (
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-white"></div>
              )}
            </button>
          ))}
          
          {/* Cart Icon - Desktop */}
          <button
            onClick={onCartClick}
            className="relative text-white/80 hover:text-white transition-all duration-300 hover:scale-105 ml-4"
            aria-label="Shopping cart"
          >
            <ShoppingCart size={24} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-[var(--creative-orange)] text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </button>
        </nav>

        {/* Mobile Navigation */}
        <div className="md:hidden flex justify-between items-center">
          {/* Home button - левый верхний угол */}
          <button
            onClick={() => scrollToSection('hero')}
            className="text-white text-lg px-4 py-2"
            style={{ fontFamily: 'Roboto, sans-serif' }}
          >
            Home
          </button>

          <div className="flex items-center gap-2">
            {/* Burger menu button - правый верхний угол */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white p-2"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Cart Icon - Mobile */}
            <button
              onClick={onCartClick}
              className="relative text-white p-2"
              aria-label="Shopping cart"
            >
              <ShoppingCart size={24} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[var(--creative-orange)] text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-[#5f576c] shadow-lg">
            <nav className="flex flex-col">
              {menuItems.slice(1).map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-6 py-4 text-left transition-colors border-b border-white/10 ${
                    activeSection === item.id
                      ? 'text-white bg-white/10'
                      : 'text-white/80 hover:text-white hover:bg-white/5'
                  }`}
                  style={{ fontFamily: 'Roboto, sans-serif' }}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
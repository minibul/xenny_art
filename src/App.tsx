import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Portfolio } from './components/Portfolio';
import { GameArt } from './components/GameArt';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Shop } from './components/Shop';
import { CarouselGallery } from './components/CarouselGallery';
import { Footer } from './components/Footer';
import { Cart } from './components/Cart';
import { Checkout } from './components/Checkout';
import { OrderSuccess } from './components/OrderSuccess';
import { CartProvider } from './contexts/CartContext';

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handlePaymentSuccess = () => {
    setIsCheckoutOpen(false);
    setOrderNumber(`ORD-${Date.now()}`);
    setIsSuccessOpen(true);
  };

  return (
    <CartProvider>
      <div className="min-h-screen">
        <Header onCartClick={() => setIsCartOpen(true)} />
        <Hero />
        <main style={{ backgroundColor: '#ddd3ec' }}>
          <Portfolio />
          <GameArt />
          <About />
          <Contact />
          <Shop />
          <CarouselGallery />
        </main>
        <Footer />
        
        <Cart 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)}
          onCheckout={handleCheckout}
        />
        
        <Checkout 
          isOpen={isCheckoutOpen} 
          onClose={() => setIsCheckoutOpen(false)}
          onPaymentSuccess={handlePaymentSuccess}
        />
        
        <OrderSuccess 
          isOpen={isSuccessOpen} 
          onClose={() => setIsSuccessOpen(false)}
          orderNumber={orderNumber}
        />
      </div>
    </CartProvider>
  );
}
import React from 'react';
import { StoreProvider } from './context/StoreContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ScentConstellation } from './components/ScentConstellation';
import { CollectionExplorer } from './components/CollectionExplorer';
import { PerfumeSommelier } from './components/PerfumeSommelier';
import { HouseStory } from './components/HouseStory';
import { ContactAndTerms } from './components/ContactAndTerms';
import { Footer } from './components/Footer';
import { ProductSensoryModal } from './components/ProductSensoryModal';
import { CartDrawer, ToastStack, WishlistDrawer } from './components/CartDrawer';

export const App: React.FC = () => {
  return (
    <StoreProvider>
      <div className="min-h-[100dvh] flex flex-col bg-linen text-espresso dark:bg-cedar dark:text-parchment transition-colors duration-300">
        <Header />
        <main className="flex-1">
          <HeroSection />
          <ScentConstellation />
          <CollectionExplorer />
          <PerfumeSommelier />
          <HouseStory />
          <ContactAndTerms />
        </main>
        <Footer />

        <ProductSensoryModal />
        <CartDrawer />
        <WishlistDrawer />
        <ToastStack />
      </div>
    </StoreProvider>
  );
};

export default App;


import React from 'react';
import { Screen } from '../types';

interface NavigationProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentScreen, onNavigate }) => {
  return (
    <nav className="fixed bottom-0 z-50 flex h-20 w-full max-w-[480px] items-center justify-around border-t border-gray-100 bg-white/95 px-6 pb-6 dark:border-gray-800 dark:bg-[#121212]/95 backdrop-blur-md">
      <button 
        onClick={() => onNavigate('home')}
        className={`flex flex-col items-center gap-1 ${currentScreen === 'home' ? 'text-black dark:text-white' : 'text-black/30 dark:text-white/30'}`}
      >
        <span className={`material-symbols-outlined text-[26px] ${currentScreen === 'home' ? 'fill-1' : ''}`}>home</span>
        <span className="text-[10px] font-bold">Главная</span>
      </button>
      <button 
        onClick={() => onNavigate('catalog')}
        className={`flex flex-col items-center gap-1 ${currentScreen === 'catalog' ? 'text-black dark:text-white' : 'text-black/30 dark:text-white/30'}`}
      >
        <span className={`material-symbols-outlined text-[26px] ${currentScreen === 'catalog' ? 'fill-1' : ''}`}>search</span>
        <span className="text-[10px] font-bold">Поиск</span>
      </button>
      <button 
        onClick={() => onNavigate('cart')}
        className={`flex flex-col items-center gap-1 ${currentScreen === 'cart' ? 'text-black dark:text-white' : 'text-black/30 dark:text-white/30'}`}
      >
        <span className={`material-symbols-outlined text-[26px] ${currentScreen === 'cart' ? 'fill-1' : ''}`}>shopping_bag</span>
        <span className="text-[10px] font-bold">Корзина</span>
      </button>
      <button 
        className="flex flex-col items-center gap-1 text-black/30 dark:text-white/30"
      >
        <span className="material-symbols-outlined text-[26px]">person</span>
        <span className="text-[10px] font-bold">Профиль</span>
      </button>
    </nav>
  );
};

export default Navigation;

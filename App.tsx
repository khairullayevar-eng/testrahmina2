
import React, { useState, useCallback, useMemo } from 'react';
import { Screen, CartItem, Product } from './types';
import { PRODUCTS, CATEGORIES } from './constants';
import Navigation from './components/Navigation';

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('home');
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: '101',
      name: 'Летнее платье в цветочек',
      price: 5900,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVGrlqgSEypr4D4DIHt9udcAPv1ZknfZknJB8ibqhCd8RfARUm49vMh6yegKuRiRZjKtXstdLub6g4wIwBuTZaLJ9MdkFna_REV0MDC7WLv2RhZdDQal6oypxAAavrNKHxL8CFwTrFD6ueU4s1e73VievFtNCYseqG0twBJNAxzyoteRl3tt_eAwn2M-L8HfwjRnTkstjwuimG0aOusN3KBVfwAeshZ4c2UbGiysCUAo4Hnexc0uzXlqDM43qW-8QAGkuCWwP4jBc',
      category: 'Платья',
      size: 'M',
      color: 'Нежно-розовый',
      quantity: 1
    },
    {
      id: '102',
      name: 'Шелковая блузка',
      price: 4500,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCIuBNFWjGTbccYus8kYxB0Oe8Pg3CtTAaVf6AvCKZdZa7AUkC5djoy3ylfKseOcxU2OlprvlObp6kyfdv4i7gn2AdObW0QSB29AJs8AqzGwugflKxkR78pRCvsXIvUCjhqj4FK-l0xN_z6pKtnc680ZyTjot4-Xlep2QTRTIHOefde-KNJH1ZWfdOBs1UgzJoSXX66UiXWlyJGu0ZHwrZfhng7Tj2JkuBszt4k50eq_sUZcSYrMYATkM8PbKR2IeLDKBTrt_UT-Cw',
      category: 'Рубашки',
      size: 'S',
      color: 'Кремовый',
      quantity: 1
    },
    {
      id: '103',
      name: 'Кожаная мини-сумка',
      price: 8900,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWFobKvRHe53Bpl8pKSj8utQkdrYEE_5fzNWe-JFNPiSuABpXWrqp1XJdXv_AqAsjNwdHij7hgngyKwrM5_o849-Xs8xktXXBYeeCIKlebhOIdhSjzMu-CeW1XvmvQ7q4lwajJA6QXME52mFqt-vnpT5QQaoJIGIGzga8iMO090cI44KbE7eBQ1diyVoQAsdEaILDsHiVXVlAWF3h98yx9Vkbrg1zdTvbq4h19_cdFF-L8ATSrr7eyi8ijsl95cQjHkrkEXsy523I',
      category: 'Аксессуары',
      color: 'Рыжий',
      quantity: 1
    }
  ]);

  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }, []);

  const updateQuantity = useCallback((id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  }, []);

  const cartTotal = useMemo(() => cart.reduce((acc, item) => acc + (item.price * item.quantity), 0), [cart]);

  // Screen Components
  const HomeScreen = () => (
    <div className="pb-24">
      <header className="sticky top-0 z-50 flex h-16 w-full items-center justify-between bg-white/90 dark:bg-[#121212]/90 px-6 backdrop-blur-md">
        <button className="flex items-center justify-center">
          <span className="material-symbols-outlined text-[28px]">menu</span>
        </button>
        <h1 className="text-xl font-bold tracking-[0.15em] uppercase">Boutique</h1>
        <button className="relative flex items-center justify-center" onClick={() => setScreen('cart')}>
          <span className="material-symbols-outlined text-[28px]">shopping_bag</span>
          {cart.length > 0 && (
            <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-black text-[9px] font-bold text-white dark:bg-white dark:text-black">
              {cart.reduce((a, b) => a + b.quantity, 0)}
            </span>
          )}
        </button>
      </header>

      <section className="px-4 py-4">
        <div className="relative h-[480px] w-full overflow-hidden rounded-3xl bg-pastel-pink">
          <div className="absolute inset-0 bg-cover bg-center opacity-70" 
            style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCs__EcSaEcx-8wyb8zKfbb6ZyVXyhcP8a0MSC8NVF9QuhtEnqz-KcIwSBZBr7Wwhd_Iud3RH5bJa_gBJ32C5XNvtwVqNp1DUXDQHd4XIYxDh5djyd6o0PqaIUh0NbwBMPzSfgVMf0H8t4x1Eo9bYAINrdsFy2mgJpvODkCJkhPH_XMqa8DW_Kbp5kNJ13iHCrk_k7HxjgCq-eA3b9t_UTh_heDS581OPmy311_kpMnsmuyuHX6RjsIolgXo6uAa-jqId7mls3UBps')` }}>
          </div>
          <div className="relative flex h-full flex-col items-center justify-end p-10 text-center bg-gradient-to-t from-white/40 to-transparent">
            <span className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-black/60">Новая коллекция</span>
            <h2 className="mb-6 text-4xl font-extrabold leading-tight text-black">Летняя<br/>коллекция</h2>
            <button 
              onClick={() => setScreen('catalog')}
              className="flex min-w-[180px] cursor-pointer items-center justify-center rounded-full bg-black px-10 py-4 text-sm font-bold text-white shadow-xl transition-transform active:scale-95">
              В каталог
            </button>
          </div>
        </div>
      </section>

      <section className="mt-10 px-6">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-xl font-bold tracking-tight">Категории</h3>
          <button className="text-xs font-bold text-black/40 uppercase tracking-widest" onClick={() => setScreen('catalog')}>Все</button>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {CATEGORIES.slice(0, 3).map((cat) => (
            <div key={cat} className="group cursor-pointer" onClick={() => setScreen('catalog')}>
              <div className="mb-3 aspect-[4/5] overflow-hidden rounded-2xl bg-gray-50 border border-gray-100">
                <img 
                  className="h-full w-full object-cover grayscale-[0.2] transition-transform duration-500 group-hover:scale-105" 
                  src={PRODUCTS.find(p => p.category === cat)?.image || 'https://picsum.photos/200/250'} 
                  alt={cat}
                />
              </div>
              <p className="text-center text-[13px] font-semibold">{cat}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14 mb-10">
        <div className="mb-6 flex items-center justify-between px-6">
          <h3 className="text-xl font-bold tracking-tight">Новинки</h3>
          <button className="text-xs font-bold text-black/40 uppercase tracking-widest" onClick={() => setScreen('catalog')}>Смотреть всё</button>
        </div>
        <div className="no-scrollbar flex gap-5 overflow-x-auto px-6 pb-4">
          {PRODUCTS.map(p => (
            <div key={p.id} className="min-w-[190px] shrink-0" onClick={() => addToCart(p)}>
              <div className="relative mb-4 aspect-[3/4] overflow-hidden rounded-2xl bg-gray-50">
                <img className="h-full w-full object-cover" src={p.image} alt={p.name} />
                <button className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-white/90 shadow-sm">
                  <span className="material-symbols-outlined text-[20px] text-black">favorite</span>
                </button>
              </div>
              <p className="text-[14px] font-bold">{p.name}</p>
              <p className="mt-1 text-[13px] font-medium text-black/50">{p.price.toLocaleString()} ₽</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  const CatalogScreen = () => (
    <div className="pb-24">
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md">
        <div className="flex items-center justify-between p-4 pb-2">
          <div className="flex size-10 items-center justify-start" onClick={() => setScreen('home')}>
            <span className="material-symbols-outlined text-2xl cursor-pointer">arrow_back_ios</span>
          </div>
          <h1 className="text-lg font-bold leading-tight uppercase tracking-widest flex-1 text-center">Каталог товаров</h1>
          <div className="flex size-10 items-center justify-end" onClick={() => setScreen('cart')}>
            <button className="relative">
              <span className="material-symbols-outlined text-2xl">shopping_bag</span>
              {cart.length > 0 && <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-black"></span>}
            </button>
          </div>
        </div>
        <div className="flex gap-3 px-4 py-3 overflow-x-auto no-scrollbar">
          <button className="flex h-10 shrink-0 items-center justify-center rounded-full bg-black px-6 text-white text-sm font-semibold">
            Все
          </button>
          {CATEGORIES.map(cat => (
            <button key={cat} className="flex h-10 shrink-0 items-center justify-center rounded-full bg-white border border-[#eee] px-6 text-sm font-medium">
              {cat}
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between px-4 py-2 border-b border-[#f0f0f0]">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[#888]">Найдено: {PRODUCTS.length * 2}</p>
          <button className="flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-white text-xs font-bold">
            <span className="material-symbols-outlined text-[18px]">tune</span>
            <span>Фильтры</span>
          </button>
        </div>
      </header>
      <main className="p-4 grid grid-cols-2 gap-4">
        {[...PRODUCTS, ...PRODUCTS].map((p, idx) => (
          <div key={`${p.id}-${idx}`} className="flex flex-col gap-2 group" onClick={() => addToCart(p)}>
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-card-beige">
              <img className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src={p.image} alt={p.name} />
              <button className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-white/90 text-black shadow-sm">
                <span className={`material-symbols-outlined text-[20px] ${idx % 3 === 0 ? 'fill-1' : ''}`}>favorite</span>
              </button>
            </div>
            <div className="px-1">
              <h3 className="text-xs font-medium text-gray-500 truncate">{p.name}</h3>
              <p className="text-sm font-bold">{p.price.toLocaleString()} ₽</p>
            </div>
          </div>
        ))}
      </main>
    </div>
  );

  const CartScreen = () => (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-10 flex items-center bg-white/90 backdrop-blur-md p-4 pb-4 justify-between border-b border-gray-100">
        <div onClick={() => setScreen('home')} className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-100 cursor-pointer transition-colors">
          <span className="material-symbols-outlined">chevron_left</span>
        </div>
        <h1 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center">Корзина покупок</h1>
        <div className="flex w-10 items-center justify-end">
          <span className="material-symbols-outlined">more_horiz</span>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 space-y-6 pb-64">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <span className="material-symbols-outlined text-6xl mb-4">shopping_cart_off</span>
            <p className="text-lg">Корзина пуста</p>
            <button onClick={() => setScreen('catalog')} className="mt-4 text-black font-bold underline">Перейти в каталог</button>
          </div>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="flex gap-4 p-2 relative">
              <div className="aspect-square rounded-xl size-28 shrink-0 bg-gray-50 border border-gray-100 overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col justify-between py-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-base font-semibold leading-tight">{item.name}</h3>
                    <p className="text-gray-500 text-xs mt-1">
                      {item.size ? `Размер: ${item.size} | ` : ''}Цвет: {item.color || 'Оригинальный'}
                    </p>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-black/30 hover:text-black transition-colors">
                    <span className="material-symbols-outlined text-xl">close</span>
                  </button>
                </div>
                <div className="flex items-end justify-between">
                  <p className="font-bold text-lg">{item.price.toLocaleString()} ₽</p>
                  <div className="flex items-center gap-4 bg-gray-100 p-1 px-2 rounded-full">
                    <button onClick={() => updateQuantity(item.id, -1)} className="flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-sm">
                      <span className="material-symbols-outlined text-sm">remove</span>
                    </button>
                    <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-sm">
                      <span className="material-symbols-outlined text-sm">add</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </main>

      {cart.length > 0 && (
        <footer className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white p-6 pt-8 space-y-6 border-t border-gray-100 shadow-[0_-10px_40px_rgba(0,0,0,0.04)] z-50">
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Промежуточный итог</span>
              <span className="font-medium">{cartTotal.toLocaleString()} ₽</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Доставка</span>
              <span className="font-medium uppercase tracking-wider text-[10px]">Бесплатно</span>
            </div>
            <div className="pt-4 mt-4 border-t border-gray-50 flex justify-between items-center">
              <span className="text-base font-bold">Итого к оплате</span>
              <span className="text-2xl font-black">{cartTotal.toLocaleString()} ₽</span>
            </div>
          </div>
          <button 
            onClick={() => setScreen('checkout')}
            className="w-full bg-black hover:bg-gray-900 text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
            <span className="uppercase tracking-widest text-sm">Оформить заказ</span>
          </button>
          <div className="h-4"></div>
        </footer>
      )}
    </div>
  );

  const CheckoutScreen = () => (
    <div className="bg-white min-h-screen">
      <header className="flex items-center p-4 justify-between sticky top-0 bg-white/90 backdrop-blur-md z-30">
        <button onClick={() => setScreen('cart')} className="flex size-10 items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </button>
        <h1 className="text-base font-bold leading-tight tracking-tight flex-1 text-center mr-10 uppercase">Оформление заказа</h1>
      </header>

      <div className="px-8 py-8">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-4 left-0 w-full h-[1px] bg-gray-200 z-0"></div>
          <div className="absolute top-4 left-0 w-1/2 h-[1px] bg-black z-0"></div>
          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className="size-8 rounded-full bg-black text-white flex items-center justify-center text-[10px] font-bold">1</div>
            <span className="text-[10px] font-bold uppercase tracking-widest">Доставка</span>
          </div>
          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className="size-8 rounded-full bg-black text-white flex items-center justify-center text-[10px] font-bold">2</div>
            <span className="text-[10px] font-bold uppercase tracking-widest">Оплата</span>
          </div>
          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className="size-8 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center text-[10px] font-bold">3</div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Проверка</span>
          </div>
        </div>
      </div>

      <main className="px-6 pb-48">
        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-bold mb-1">Способ оплаты</h2>
            <p className="text-xs text-gray-400 uppercase tracking-wider">Безопасная зашифрованная транзакция</p>
          </div>
          <div className="space-y-5">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 text-gray-500">Имя владельца карты</label>
              <input className="w-full h-12 bg-transparent border border-black rounded-none px-4 text-sm focus:ring-0 transition-all placeholder:text-gray-300" defaultValue="Александр Иванов" type="text" />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 text-gray-500">Адрес доставки</label>
              <input className="w-full h-12 bg-transparent border border-black rounded-none px-4 text-sm focus:ring-0 transition-all placeholder:text-gray-300" defaultValue="Москва, ул. Тверская, 12, кв. 45" type="text" />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 text-gray-500">Номер карты</label>
              <div className="relative">
                <input className="w-full h-12 bg-transparent border border-black rounded-none px-4 pr-12 text-sm focus:ring-0 transition-all placeholder:text-gray-300" defaultValue="4242 4242 4242 4242" type="text" />
                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">credit_card</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 text-gray-500">Срок действия</label>
                <input className="w-full h-12 bg-transparent border border-black rounded-none px-4 text-sm focus:ring-0 transition-all placeholder:text-gray-300" defaultValue="09/26" type="text" />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 text-gray-500">CVV</label>
                <div className="relative">
                  <input className="w-full h-12 bg-transparent border border-black rounded-none px-4 text-sm focus:ring-0 transition-all placeholder:text-gray-300" defaultValue="123" type="password" />
                  <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 text-sm">help</span>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-2 pt-1 opacity-70">
              <span className="material-symbols-outlined text-sm">info</span>
              <p className="text-[11px] font-medium leading-relaxed">Пожалуйста, убедитесь, что CVV совпадает с кодом на обороте вашей карты.</p>
            </div>
          </div>

          <div className="bg-pastel-bg p-5 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold uppercase tracking-widest">Ваш заказ</h3>
              <button className="text-[10px] font-bold border-b border-black uppercase" onClick={() => setScreen('cart')}>Изменить</button>
            </div>
            <div className="flex gap-4">
              {cart.slice(0, 2).map((item) => (
                <div key={item.id} className="size-16 bg-white overflow-hidden shrink-0 border border-gray-100">
                  <img className="w-full h-full object-cover" src={item.image} alt={item.name} />
                </div>
              ))}
              {cart.length > 2 && (
                <div className="size-16 bg-white shrink-0 flex items-center justify-center border border-dashed border-gray-300">
                  <span className="text-[10px] font-bold text-gray-400">+{cart.length - 2}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white/95 backdrop-blur-xl border-t border-gray-100 p-6 pb-10 z-40">
        <div className="flex items-center justify-between mb-6">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400">Итого к оплате</span>
          <span className="text-xl font-bold tracking-tight">{cartTotal.toLocaleString()} ₽</span>
        </div>
        <button 
          onClick={() => alert('Заказ успешно размещен!')}
          className="w-full bg-black text-white font-bold py-5 rounded-none flex items-center justify-center gap-3 transition-all active:scale-[0.98] uppercase text-xs tracking-[0.2em]">
          <span>Разместить заказ</span>
          <span className="material-symbols-outlined text-base">arrow_forward</span>
        </button>
        <div className="mt-4 flex items-center justify-center gap-2 opacity-30">
          <span className="material-symbols-outlined text-xs">lock</span>
          <span className="text-[9px] font-bold uppercase tracking-[0.2em]">Защищенное соединение SSL</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="mx-auto min-h-screen max-w-[480px] bg-white shadow-2xl overflow-x-hidden relative flex flex-col">
      {screen === 'home' && <HomeScreen />}
      {screen === 'catalog' && <CatalogScreen />}
      {screen === 'cart' && <CartScreen />}
      {screen === 'checkout' && <CheckoutScreen />}
      
      {['home', 'catalog'].includes(screen) && (
        <Navigation currentScreen={screen} onNavigate={setScreen} />
      )}
    </div>
  );
};

export default App;

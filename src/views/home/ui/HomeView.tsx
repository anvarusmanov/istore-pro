'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Truck, RefreshCw, Sparkles, X } from 'lucide-react';
import { Product, productApi, ProductCard, useShopStore } from '@/entities/product';

const TABS = ['Все', 'iPhone', 'Mac', 'iPad', 'Watch', 'AirPods', 'Аксессуары'] as const;

export function HomeView() {
  const [products, setProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState<string>('Все');
  const [quickProduct, setQuickProduct] = useState<Product | null>(null);
  const [quickPhone, setQuickPhone] = useState('');
  const { favorites, toggleFavorite, addToCart } = useShopStore();

  useEffect(() => {
    productApi.getAll().then(setProducts);
  }, []);

  const filteredProducts =
    activeTab === 'Все' ? products : products.filter((p) => p.category === activeTab);

  const handleQuickOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickProduct || !quickPhone.trim()) return;
    alert(`Заявка на «${quickProduct.title}» принята! Менеджер перезвонит на ${quickPhone}.`);
    setQuickProduct(null);
    setQuickPhone('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* 1. Главный Hero-баннер как на макете */}
      <section className="rounded-3xl bg-gradient-to-r from-gray-950 via-gray-900 to-blue-950 text-white p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 overflow-hidden">
        <div className="space-y-4 max-w-xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> Официальная гарантия 1 год
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            iPhone 16 Pro Max — титановый флагман уже в наличии
          </h1>
          <p className="text-sm text-gray-300 leading-relaxed">
            Оригинальная техника Apple с быстрой доставкой, программой Trade-in и беспроцентной рассрочкой без переплат.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/catalog"
              className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition"
            >
              Перейти в каталог
            </Link>
            <button
              type="button"
              onClick={() => products[0] && setQuickProduct(products[0])}
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition cursor-pointer"
            >
              Купить в 1 клик
            </button>
          </div>
        </div>

        <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-blue-600/20 border border-blue-400/20 flex flex-col items-center justify-center shrink-0">
          <span className="text-7xl font-black text-white/90"></span>
          <span className="text-xs font-semibold text-blue-300 mt-2">iStore.Pro Official</span>
        </div>
      </section>

      {/* 2. Преимущества магазина */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gray-50 rounded-2xl p-5 flex items-center gap-4">
          <ShieldCheck className="w-8 h-8 text-blue-600 shrink-0" />
          <div>
            <h3 className="text-sm font-bold text-gray-900">100% оригинал Apple</h3>
            <p className="text-xs text-gray-500">Проверка серийного номера до оплаты</p>
          </div>
        </div>
        <div className="bg-gray-50 rounded-2xl p-5 flex items-center gap-4">
          <Truck className="w-8 h-8 text-blue-600 shrink-0" />
          <div>
            <h3 className="text-sm font-bold text-gray-900">Доставка за 2 часа</h3>
            <p className="text-xs text-gray-500">Курьером до двери или самовывоз</p>
          </div>
        </div>
        <div className="bg-gray-50 rounded-2xl p-5 flex items-center gap-4">
          <RefreshCw className="w-8 h-8 text-blue-600 shrink-0" />
          <div>
            <h3 className="text-sm font-bold text-gray-900">Выгодный Trade-in</h3>
            <p className="text-xs text-gray-500">Скидка до 70% при обмене старого iPhone</p>
          </div>
        </div>
      </section>

      {/* 3. Витрина товаров с фильтром по вкладкам */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-2xl font-extrabold text-gray-900">Популярные товары</h2>

          <div className="flex flex-wrap items-center gap-1.5">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  activeTab === tab
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={favorites.includes(product.id)}
              onToggleFavorite={toggleFavorite}
              onAddToCart={addToCart}
              onQuickBuy={setQuickProduct}
            />
          ))}
        </div>
      </section>

      {/* Модальное окно "Купить в 1 клик" */}
      {quickProduct && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">Купить в 1 клик</h3>
              <button
                type="button"
                onClick={() => setQuickProduct(null)}
                className="p-1.5 rounded-xl text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-gray-50">
              <p className="text-sm font-bold text-gray-900">{quickProduct.title}</p>
              <p className="text-base font-extrabold text-blue-600 mt-1">
                {quickProduct.price.toLocaleString('ru-RU')} ₽
              </p>
            </div>

            <form onSubmit={handleQuickOrder} className="space-y-3">
              <input
                type="tel"
                required
                value={quickPhone}
                onChange={(e) => setQuickPhone(e.target.value)}
                placeholder="+7 (999) 123-45-67"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition cursor-pointer"
              >
                Жду звонка менеджера
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

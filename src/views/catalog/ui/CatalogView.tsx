'use client';

import { useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  SlidersHorizontal,
  RotateCcw,
  Smartphone,
  Laptop,
  Tablet,
  Watch,
  Headphones,
  Cable,
} from 'lucide-react';
import { Product, productApi, ProductCard, useShopStore } from '@/entities/product';

const CATEGORY_CARDS = [
  { name: 'Все', label: 'Все товары', icon: SlidersHorizontal },
  { name: 'iPhone', label: 'iPhone', icon: Smartphone },
  { name: 'Mac', label: 'MacBook и iMac', icon: Laptop },
  { name: 'iPad', label: 'iPad', icon: Tablet },
  { name: 'Watch', label: 'Apple Watch', icon: Watch },
  { name: 'AirPods', label: 'AirPods', icon: Headphones },
  { name: 'Аксессуары', label: 'Аксессуары', icon: Cable },
];

export function CatalogView() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'Все';
  const initialTag = searchParams.get('tag') || 'all';
  const onlyFavParam = searchParams.get('fav') === 'true';

  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedTag, setSelectedTag] = useState<'all' | 'hit' | 'new'>(
    initialTag === 'hit' || initialTag === 'new' ? initialTag : 'all'
  );
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');
  const [maxPrice, setMaxPrice] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(onlyFavParam);

  const { favorites, toggleFavorite, addToCart } = useShopStore();

  useEffect(() => {
    productApi.getAll().then(setProducts);
  }, []);

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'Все');
    const tag = searchParams.get('tag');
    setSelectedTag(tag === 'hit' || tag === 'new' ? tag : 'all');
    setOnlyFavorites(searchParams.get('fav') === 'true');
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const filtered = products.filter((item) => {
      const matchCat = selectedCategory === 'Все' || item.category === selectedCategory;
      const matchTag =
        selectedTag === 'all' ||
        (selectedTag === 'hit' && item.isHit) ||
        (selectedTag === 'new' && item.isNew);
      const matchPrice = !maxPrice || item.price <= Number(maxPrice);
      const matchFav = !onlyFavorites || favorites.includes(item.id);
      return matchCat && matchTag && matchPrice && matchFav;
    });

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    return filtered;
  }, [products, selectedCategory, selectedTag, maxPrice, onlyFavorites, favorites, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('Все');
    setSelectedTag('all');
    setSortBy('default');
    setMaxPrice('');
    setOnlyFavorites(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* 1. Заголовок и сортировка */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
          {onlyFavorites
            ? `Избранное (${filteredProducts.length})`
            : `Каталог техники (${filteredProducts.length})`}
        </h1>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'default' | 'price-asc' | 'price-desc')}
          className="px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer w-fit"
        >
          <option value="default">По умолчанию</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
        </select>
      </div>

      {/* 2. Верхняя витрина плиток категорий как в макете */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {CATEGORY_CARDS.map((cat) => {
          const Icon = cat.icon;
          const isActive = selectedCategory === cat.name;
          return (
            <button
              key={cat.name}
              type="button"
              onClick={() => setSelectedCategory(cat.name)}
              className={`p-4 rounded-2xl border text-center flex flex-col items-center justify-center gap-2.5 transition cursor-pointer ${
                isActive
                  ? 'border-blue-600 bg-blue-50/70 text-blue-700 shadow-2xs'
                  : 'border-gray-100 bg-gray-50/70 text-gray-700 hover:border-blue-200 hover:bg-white'
              }`}
            >
              <Icon className={`w-6 h-6 ${isActive ? 'text-blue-600' : 'text-gray-500'}`} />
              <span className="text-xs font-bold leading-tight">{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* 3. Основной блок: левый сайдбар + сетка товаров */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <aside className="bg-gray-50 rounded-3xl p-5 border border-gray-100 space-y-6 h-fit">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-gray-900">Фильтры</span>
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-gray-500 hover:text-blue-600 flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Сбросить
            </button>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Подборка</p>
            <div className="grid grid-cols-3 gap-1.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setSelectedTag('all')}
                className={`py-2 rounded-xl cursor-pointer ${
                  selectedTag === 'all' ? 'bg-gray-900 text-white' : 'bg-white text-gray-700'
                }`}
              >
                Все
              </button>
              <button
                type="button"
                onClick={() => setSelectedTag('hit')}
                className={`py-2 rounded-xl cursor-pointer ${
                  selectedTag === 'hit' ? 'bg-amber-500 text-white' : 'bg-white text-gray-700'
                }`}
              >
                Хиты
              </button>
              <button
                type="button"
                onClick={() => setSelectedTag('new')}
                className={`py-2 rounded-xl cursor-pointer ${
                  selectedTag === 'new' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'
                }`}
              >
                Новинки
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Цена до (₽)</p>
            <input
              type="number"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="Например: 100000"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-gray-200 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <label className="flex items-center gap-2.5 text-xs font-semibold text-gray-700 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={onlyFavorites}
              onChange={(e) => setOnlyFavorites(e.target.checked)}
              className="w-4 h-4 rounded accent-blue-600"
            />
            Только избранные товары
          </label>
        </aside>

        <div className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="bg-gray-50 rounded-3xl p-12 text-center space-y-3 border border-gray-100">
              <p className="text-sm font-semibold text-gray-700">По выбранным фильтрам товаров нет</p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold cursor-pointer"
              >
                Сбросить фильтры
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isFavorite={favorites.includes(product.id)}
                  onToggleFavorite={toggleFavorite}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

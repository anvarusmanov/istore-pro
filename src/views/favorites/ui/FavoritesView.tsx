'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { Product, productApi, ProductCard, useShopStore } from '@/entities/product';

export function FavoritesView() {
  const [products, setProducts] = useState<Product[]>([]);
  const { favorites, toggleFavorite, addToCart } = useShopStore();

  useEffect(() => {
    productApi.getAll().then(setProducts);
  }, []);

  const favoriteProducts = products.filter((p) => favorites.includes(p.id));

  const handleAddAllToCart = () => {
    favoriteProducts.forEach((p) => addToCart(p.id));
    alert(`Добавлено в корзину: ${favoriteProducts.length} шт.`);
  };

  const handleClearFavorites = () => {
    favoriteProducts.forEach((p) => toggleFavorite(p.id));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
          Избранное ({favoriteProducts.length})
        </h1>

        {favoriteProducts.length > 0 && (
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleAddAllToCart}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Всё в корзину</span>
            </button>

            <button
              type="button"
              onClick={handleClearFavorites}
              className="px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:text-rose-600 hover:border-rose-200 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>Очистить</span>
            </button>
          </div>
        )}
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="bg-gray-50 rounded-3xl p-14 text-center space-y-4 border border-gray-100">
          <Heart className="w-12 h-12 text-gray-300 mx-auto" />
          <h2 className="text-lg font-bold text-gray-900">В избранном пока пусто</h2>
          <p className="text-sm text-gray-500 max-w-md mx-auto">
            Нажимайте на сердечко в карточках товаров, чтобы сохранить понравившуюся технику Apple.
          </p>
          <Link
            href="/catalog"
            className="inline-block px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition"
          >
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {favoriteProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={true}
              onToggleFavorite={toggleFavorite}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
}

'use client';

import { Heart, ShoppingCart, Check } from 'lucide-react';
import { Product } from '../model/types';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (id: string) => void;
  onQuickBuy?: (product: Product) => void;
}

export function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onQuickBuy,
}: ProductCardProps) {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 p-5 shadow-2xs hover:shadow-lg transition flex flex-col justify-between group">
      <div>
        {/* Верхняя строка: бейджи и лайк */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5">
            {product.isHit && (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
                Хит
              </span>
            )}
            {product.isNew && (
              <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[11px] font-bold">
                Новинка
              </span>
            )}
            <span className="px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600 text-[11px] font-medium">
              {product.category}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onToggleFavorite(product.id)}
            aria-label="В избранное"
            className={`p-1.5 rounded-full transition cursor-pointer ${
              isFavorite ? 'text-rose-500 bg-rose-50' : 'text-gray-400 hover:text-rose-500 hover:bg-gray-50'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500' : ''}`} />
          </button>
        </div>

        {/* Визуал карточки */}
        <div className="h-44 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col items-center justify-center p-4 mb-4 relative overflow-hidden">
          <span className="text-4xl font-black text-gray-300 group-hover:scale-110 transition-transform select-none">
            
          </span>
          <span className="text-[11px] font-semibold text-gray-400 mt-1">
            {product.category}
          </span>
          {product.inStock && (
            <span className="absolute bottom-2.5 left-2.5 flex items-center gap-1 text-[11px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              <Check className="w-3 h-3" /> В наличии
            </span>
          )}
        </div>

        {/* Название и характеристики */}
        <Link href={`/product/${product.id}`}>
        <h3 className="text-sm font-bold text-gray-900 line-clamp-2 mb-2 min-h-[40px]">
          {product.title}
        </h3>
        </Link>
       

        <ul className="space-y-1 mb-4">
          {product.specs.slice(0, 2).map((spec, idx) => (
            <li key={idx} className="text-xs text-gray-500 truncate">
              • {spec}
            </li>
          ))}
        </ul>
      </div>

      {/* Цена и кнопки */}
      <div className="pt-3 border-t border-gray-100 space-y-2.5">
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-extrabold text-gray-900">
            {product.price.toLocaleString('ru-RU')} ₽
          </span>
          {product.oldPrice && (
            <span className="text-xs text-gray-400 line-through">
              {product.oldPrice.toLocaleString('ru-RU')} ₽
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onAddToCart(product.id)}
            className="flex-1 py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>В корзину</span>
          </button>

          {onQuickBuy && (
            <button
              type="button"
              onClick={() => onQuickBuy(product)}
              className="py-2.5 px-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold transition cursor-pointer"
            >
              1 клик
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

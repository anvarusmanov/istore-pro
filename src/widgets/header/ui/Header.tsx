"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Phone,
  Search,
  Heart,
  ShoppingBag,
  LayoutGrid,
  Smartphone,
  Laptop,
  Tablet,
  Watch,
  Headphones,
  Cable,
  X,
} from "lucide-react";
import { Product, productApi, useShopStore } from "@/entities/product";
import { User } from 'lucide-react'

const CATEGORIES = [
  { name: "iPhone", icon: Smartphone },
  { name: "Mac", icon: Laptop },
  { name: "iPad", icon: Tablet },
  { name: "Watch", icon: Watch },
  { name: "AirPods", icon: Headphones },
  { name: "Аксессуары", icon: Cable },
];

export function Header() {
  const { favorites, totalCartCount, addToCart } = useShopStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    productApi.getAll().then(setProducts);
  }, []);

  const searchResults = searchQuery.trim()
    ? products.filter((p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : [];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
      <div className="bg-[#F9FAFB] border-b border-gray-100 text-xs text-gray-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <Link href="/catalog" className="hover:text-blue-600 transition">
              Весь каталог
            </Link>
            <Link
              href="/catalog?tag=hit"
              className="hidden sm:inline hover:text-blue-600 transition"
            >
              Акции и скидки
            </Link>
            <Link
              href="/catalog?tag=new"
              className="hidden md:inline hover:text-blue-600 transition"
            >
              Trade-in и рассрочка
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">Ежедневно с 10:00 до 21:00</span>
            <a
              href="tel:+78127048697"
              className="font-semibold text-gray-800 hover:text-blue-600 flex items-center gap-1"
            >
              <Phone className="w-3.5 h-3.5 text-blue-600" />
              +7 812 704 86 97
            </a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4 relative">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gray-900 text-white flex items-center justify-center font-bold text-lg">
              
            </div>
            <span className="text-xl font-extrabold tracking-tight text-gray-900">
              iStore<span className="text-blue-600">.Pro</span>
            </span>
          </Link>
          <Link
            href="/catalog"
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 transition"
          >
            <LayoutGrid className="w-4 h-4" />
            <span>Каталог</span>
          </Link>
        </div>
        <div className="flex-1 max-w-xl relative">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setIsSearchOpen(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              placeholder="Поиск по каталогу техники Apple..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-gray-100 border border-transparent focus:bg-white focus:border-blue-500 text-sm text-gray-900 focus:outline-none transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {isSearchOpen && searchQuery.trim() && (
            <div className="absolute left-0 right-0 top-12 bg-white rounded-2xl shadow-2xl border border-gray-100 p-3 z-50 space-y-2">
              <div className="flex items-center justify-between px-2 text-xs text-gray-400">
                <span>Найдено товаров: {searchResults.length}</span>
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  className="text-gray-400 hover:text-gray-700 cursor-pointer"
                >
                  Закрыть
                </button>
              </div>

              {searchResults.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-6">
                  Ничего не найдено
                </p>
              ) : (
                <div className="max-h-72 overflow-y-auto divide-y divide-gray-50">
                  {searchResults.map((item) => (
                    <div
                      key={item.id}
                      className="py-2.5 px-2 flex items-center justify-between gap-3 hover:bg-gray-50 rounded-xl transition"
                    >
                      <Link
                        href={`/product/${item.id}`}
                        onClick={() => setIsSearchOpen(false)}
                        className="flex-1"
                      >
                        <span className="text-[11px] font-semibold text-blue-600">
                          {item.category}
                        </span>
                        <p className="text-sm font-medium text-gray-900">
                          {item.title}
                        </p>
                        <p className="text-xs font-bold text-gray-800 mt-0.5">
                          {item.price.toLocaleString("ru-RU")} ₽
                        </p>
                      </Link>
                      <button
                        type="button"
                        onClick={() => addToCart(item.id)}
                        className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shrink-0 cursor-pointer"
                      >
                        В корзину
                      </button>
                      <Link
                        href="/profile"
                        aria-label="Личный кабинет"
                        className="p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 transition"
                      >
                        <User className="w-5 h-5" />
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Избранное и Корзина */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/favorites"
            className="relative p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 transition"
          >
            <Heart className="w-5 h-5" />
            {favorites.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                {favorites.length}
              </span>
            )}
          </Link>

          <Link
            href="/basket"
            className="relative flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-gray-900 hover:bg-gray-800 text-white text-xs sm:text-sm font-semibold transition"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Корзина</span>
            {totalCartCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-blue-500 text-white text-[11px] font-bold">
                {totalCartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Нижняя панель категорий как на макете */}
      <nav className="border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-4 overflow-x-auto text-xs font-semibold text-gray-700">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                href={`/catalog?category=${cat.name}`}
                className="flex items-center gap-1.5 py-1 px-2.5 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition shrink-0"
              >
                <Icon className="w-4 h-4 text-blue-600" />
                <span>{cat.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}

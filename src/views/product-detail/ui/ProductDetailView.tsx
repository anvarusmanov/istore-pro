'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Heart,
  ShoppingCart,
  Check,
  ShieldCheck,
  Truck,
  BadgePercent,
  RefreshCw,
  X,
} from 'lucide-react';
import { Product, productApi, useShopStore } from '@/entities/product';

interface ProductDetailViewProps {
  productId: string;
}

export function ProductDetailView({ productId }: ProductDetailViewProps) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedMemory, setSelectedMemory] = useState('256 ГБ');
  const [selectedColor, setSelectedColor] = useState('Natural Titanium');
  const [activeModal, setActiveModal] = useState<'quick' | 'cheaper' | 'tradein' | null>(null);
  const [modalInput, setModalInput] = useState('');
  const [modalPhone, setModalPhone] = useState('');

  const { favorites, toggleFavorite, addToCart } = useShopStore();

  useEffect(() => {
    productApi.getById(productId).then((data) => {
      setProduct(data);
      setLoading(false);
    });
  }, [productId]);

  if (loading) {
    return <div className="max-w-7xl mx-auto px-6 py-16 text-sm text-gray-500">Загрузка товара...</div>;
  }

  if (!product) {
    return (
      <div className="max-w-xl mx-auto px-6 py-20 text-center space-y-4">
        <h1 className="text-xl font-bold text-gray-900">Товар не найден</h1>
        <Link href="/catalog" className="inline-block px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-semibold">
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  const isFav = favorites.includes(product.id);

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalPhone.trim()) return;
    alert('Заявка принята! Менеджер iStore.Pro свяжется с вами в течение 5 минут.');
    setActiveModal(null);
    setModalInput('');
    setModalPhone('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <Link
        href="/catalog"
        className="inline-flex items-center gap-2 text-xs font-semibold text-gray-500 hover:text-blue-600 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Назад в каталог</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Левая колонка: фото товара */}
        <div className="bg-gray-50 rounded-3xl p-8 flex flex-col items-center justify-center min-h-[380px] border border-gray-100 relative">
          <span className="text-8xl font-black text-gray-300 select-none"></span>
          <span className="text-sm font-bold text-gray-400 mt-3">{product.category}</span>
          {product.inStock && (
            <span className="absolute top-5 left-5 flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
              <Check className="w-3.5 h-3.5" /> В наличии в магазине
            </span>
          )}
        </div>

        {/* Правая колонка: выбор конфигурации и покупка */}
        <div className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              {product.category}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
              {product.title}
            </h1>
          </div>

          {/* Выбор памяти и цвета */}
          <div className="space-y-3">
            <div>
              <p className="text-xs font-bold text-gray-500 mb-2">Объём памяти:</p>
              <div className="flex flex-wrap gap-2">
                {['128 ГБ', '256 ГБ', '512 ГБ', '1 ТБ'].map((mem) => (
                  <button
                    key={mem}
                    type="button"
                    onClick={() => setSelectedMemory(mem)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                      selectedMemory === mem
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-gray-200 text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {mem}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-gray-500 mb-2">Цвет корпуса:</p>
              <div className="flex flex-wrap gap-2">
                {['Natural Titanium', 'Black Titanium', 'White Titanium', 'Desert Titanium'].map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                      selectedColor === color
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-gray-200 text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Цена и главные кнопки */}
          <div className="p-5 rounded-3xl bg-gray-50 border border-gray-100 space-y-4">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-gray-900">
                {product.price.toLocaleString('ru-RU')} ₽
              </span>
              {product.oldPrice && (
                <span className="text-sm text-gray-400 line-through">
                  {product.oldPrice.toLocaleString('ru-RU')} ₽
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => addToCart(product.id)}
                className="flex-1 py-3.5 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Добавить в корзину</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveModal('quick')}
                className="py-3.5 px-5 rounded-xl bg-gray-900 hover:bg-gray-800 text-white text-sm font-semibold transition cursor-pointer"
              >
                Купить в 1 клик
              </button>

              <button
                type="button"
                onClick={() => toggleFavorite(product.id)}
                className={`p-3.5 rounded-xl border transition cursor-pointer ${
                  isFav
                    ? 'border-rose-200 bg-rose-50 text-rose-600'
                    : 'border-gray-200 bg-white text-gray-500 hover:text-rose-600'
                }`}
              >
                <Heart className={`w-5 h-5 ${isFav ? 'fill-rose-600' : ''}`} />
              </button>
            </div>

            {/* Дополнительные кнопки из макета: Нашли дешевле и Trade-in */}
            <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-gray-200/70">
              <button
                type="button"
                onClick={() => setActiveModal('cheaper')}
                className="py-2.5 px-3 rounded-xl bg-white border border-gray-200 hover:border-blue-400 text-xs font-semibold text-gray-700 flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <BadgePercent className="w-4 h-4 text-blue-600" />
                <span>Нашли дешевле?</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveModal('tradein')}
                className="py-2.5 px-3 rounded-xl bg-white border border-gray-200 hover:border-blue-400 text-xs font-semibold text-gray-700 flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <RefreshCw className="w-4 h-4 text-blue-600" />
                <span>Сдать в Trade-in</span>
              </button>
            </div>
          </div>

          {/* Характеристики */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-gray-900">Основные характеристики:</h3>
            <ul className="space-y-1.5 text-xs text-gray-600">
              {product.specs.map((spec, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  {spec}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs text-gray-600 pt-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Официальная гарантия 12 мес.</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Доставка по городу за 3 часа</span>
            </div>
          </div>
        </div>
      </div>

      {/* Универсальное модальное окно для всех 3 сценариев из макета */}
      {activeModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">
                {activeModal === 'quick'
                  ? 'Купить в 1 клик'
                  : activeModal === 'cheaper'
                  ? 'Нашли дешевле? Сделаем скидку!'
                  : 'Оценка устройства по Trade-in'}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="p-1.5 rounded-xl text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-gray-50">
              <p className="text-sm font-bold text-gray-900">{product.title}</p>
              <p className="text-xs text-gray-500 mt-0.5">
                {selectedMemory} • {selectedColor}
              </p>
              <p className="text-base font-extrabold text-blue-600 mt-1">
                {product.price.toLocaleString('ru-RU')} ₽
              </p>
            </div>

            <form onSubmit={handleModalSubmit} className="space-y-3 text-sm">
              {activeModal !== 'quick' && (
                <input
                  type="text"
                  required
                  value={modalInput}
                  onChange={(e) => setModalInput(e.target.value)}
                  placeholder={
                    activeModal === 'cheaper'
                      ? 'Вставьте ссылку на магазин конкурента'
                      : 'Укажите модель вашего старого iPhone'
                  }
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              )}

              <input
                type="tel"
                required
                value={modalPhone}
                onChange={(e) => setModalPhone(e.target.value)}
                placeholder="Ваш телефон для связи *"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition cursor-pointer"
              >
                Отправить заявку
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}


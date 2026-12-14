'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Trash2, Plus, Minus, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { Product, productApi, useShopStore } from '@/entities/product';

export function BasketView() {
  const { cart, updateQuantity, removeFromCart, clearCart } = useShopStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [ordered, setOrdered] = useState(false);

  useEffect(() => {
    productApi.getAll().then(setProducts);
  }, []);

  const basketItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.id);
      return product ? { ...product, quantity: item.quantity } : null;
    })
    .filter(Boolean) as (Product & { quantity: number })[];

  const totalAmount = basketItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

   const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;

    const newOrder = {
      id: `ORD-${Date.now().toString().slice(-5)}`,
      date: new Date().toLocaleDateString('ru-RU'),
      phone: phone.trim(),
      address: address.trim() || 'Самовывоз из магазина',
      total: totalAmount,
      status: 'В обработке',
      items: basketItems.map((i) => ({
        title: i.title,
        quantity: i.quantity,
        price: i.price,
      })),
    };

    const existing = JSON.parse(localStorage.getItem('istore_orders') || '[]');
    localStorage.setItem('istore_orders', JSON.stringify([newOrder, ...existing]));

    clearCart();
    setOrdered(true);
  };


  if (ordered) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-4">
        <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto" />
        <h1 className="text-2xl font-extrabold text-gray-900">Заказ оформлен!</h1>
        <p className="text-sm text-gray-500">
          Заказ сохранён в вашем личном кабинете. Менеджер свяжется с вами в течение 5 минут.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <Link
            href="/profile"
            className="px-5 py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold"
          >
            Мои заказы
          </Link>
          <Link
            href="/"
            className="px-5 py-3 rounded-xl bg-gray-100 text-gray-800 text-sm font-semibold"
          >
            На главную
          </Link>
        </div>
      </div>
    );
  }


  if (basketItems.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-4">
        <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto" />
        <h1 className="text-xl font-bold text-gray-900">Корзина пуста</h1>
        <p className="text-sm text-gray-500">Добавьте технику Apple из каталога или поиска.</p>
        <Link
          href="/"
          className="inline-block px-6 py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold"
        >
          Перейти к покупкам
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-extrabold text-gray-900 mb-6">Корзина ({basketItems.length})</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-3">
          {basketItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <span className="text-xs font-semibold text-blue-600">{item.category}</span>
                <h3 className="text-sm font-bold text-gray-900">{item.title}</h3>
                <p className="text-sm font-extrabold text-gray-900 mt-1">
                  {(item.price * item.quantity).toLocaleString('ru-RU')} ₽
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-1">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, -1)}
                    className="p-1.5 rounded-lg hover:bg-white cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs font-bold w-5 text-center">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, 1)}
                    className="p-1.5 rounded-lg hover:bg-white cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-gray-400 hover:text-rose-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleOrder}
          className="bg-gray-50 rounded-3xl p-6 space-y-4 h-fit border border-gray-100"
        >
          <h2 className="text-lg font-bold text-gray-900">Оформление заказа</h2>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Итого к оплате:</span>
            <span className="text-xl font-extrabold text-gray-900">
              {totalAmount.toLocaleString('ru-RU')} ₽
            </span>
          </div>

          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Ваш телефон *"
            className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Адрес доставки или самовывоз"
            className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition cursor-pointer"
          >
            Подтвердить заказ
          </button>
        </form>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { User, Phone, Package, LogOut, ShoppingBag, CheckCircle2 } from 'lucide-react';

interface OrderItem {
  title: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  date: string;
  phone: string;
  address: string;
  total: number;
  status: string;
  items: OrderItem[];
}

interface UserProfile {
  name: string;
  phone: string;
}

export function ProfileView() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [nameInput, setNameInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('istore_user');
      if (savedUser) setUser(JSON.parse(savedUser));
      const savedOrders = localStorage.getItem('istore_orders');
      if (savedOrders) setOrders(JSON.parse(savedOrders));
    } catch {
      // ignore storage errors
    }
    setIsLoaded(true);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim() || !phoneInput.trim()) return;
    const profile = { name: nameInput.trim(), phone: phoneInput.trim() };
    localStorage.setItem('istore_user', JSON.stringify(profile));
    setUser(profile);
  };

  const handleLogout = () => {
    localStorage.removeItem('istore_user');
    setUser(null);
  };

  if (!isLoaded) {
    return <div className="max-w-7xl mx-auto px-6 py-16 text-sm text-gray-500">Загрузка профиля...</div>;
  }

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <form
          onSubmit={handleLogin}
          className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm space-y-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <User className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-extrabold text-gray-900">Вход в личный кабинет</h1>
          <p className="text-xs text-gray-500">
            Войдите, чтобы отслеживать историю заказов и статус доставки техники Apple.
          </p>

          <input
            type="text"
            required
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Ваше имя *"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="tel"
            required
            value={phoneInput}
            onChange={(e) => setPhoneInput(e.target.value)}
            placeholder="+7 (999) 123-45-67 *"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition cursor-pointer"
          >
            Войти в кабинет
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Карточка пользователя */}
      <section className="bg-white rounded-3xl border border-gray-100 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold text-xl shrink-0">
            {user.name[0]?.toUpperCase()}
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-gray-900">{user.name}</h1>
            <p className="text-xs text-gray-500 flex items-center gap-1.5 mt-1">
              <Phone className="w-3.5 h-3.5 text-blue-600" />
              {user.phone}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:text-rose-600 hover:border-rose-200 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer w-fit"
        >
          <LogOut className="w-4 h-4" />
          <span>Выйти</span>
        </button>
      </section>

      {/* История заказов */}
      <section className="space-y-4">
        <h2 className="text-lg font-extrabold text-gray-900 flex items-center gap-2">
          <Package className="w-5 h-5 text-blue-600" />
          <span>История заказов ({orders.length})</span>
        </h2>

        {orders.length === 0 ? (
          <div className="bg-gray-50 rounded-3xl p-12 text-center space-y-3 border border-gray-100">
            <ShoppingBag className="w-10 h-10 text-gray-300 mx-auto" />
            <p className="text-sm font-bold text-gray-900">У вас пока нет оформленных заказов</p>
            <p className="text-xs text-gray-500">
              Перейдите в каталог, добавьте товары в корзину и оформите первый заказ.
            </p>
            <Link
              href="/catalog"
              className="inline-block px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-semibold"
            >
              Перейти в каталог
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-3xl border border-gray-100 p-5 space-y-3 shadow-2xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-extrabold text-gray-900">Заказ #{order.id}</span>
                    <span className="text-xs text-gray-400">от {order.date}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {order.status}
                  </span>
                </div>

                <div className="space-y-1.5">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs text-gray-700">
                      <span>
                        {item.title} × {item.quantity} шт.
                      </span>
                      <span className="font-semibold">
                        {(item.price * item.quantity).toLocaleString('ru-RU')} ₽
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-gray-50 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-gray-400">Доставка: {order.address}</span>
                  <span className="text-base font-extrabold text-gray-900">
                    Итого: {order.total.toLocaleString('ru-RU')} ₽
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

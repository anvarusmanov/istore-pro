"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  X,
  Percent,
  Truck,
  Wallet,
  Landmark,
  ShieldCheck,
  Mail,
} from "lucide-react";
import {
  Product,
  productApi,
  ProductCard,
  useShopStore,
} from "@/entities/product";

const TABS = [
  "Все",
  "iPhone",
  "Mac",
  "iPad",
  "Watch",
  "AirPods",
  "Аксессуары",
] as const;

const ADVANTAGES = [
  {
    title: "Акции и подарки",
    desc: "Постоянные акции, бонусы и скидки. Покупайте технику Apple по самым выгодным ценам",
    gradient: "from-rose-400 to-pink-500",
    icon: Percent,
  },
  {
    title: "Доставим за 3 часа",
    desc: "Быстрая и бесплатная доставка по Москве. Доставим за 3 часа в день заказа или самовывоз",
    gradient: "from-violet-400 to-purple-600",
    icon: Truck,
  },
  {
    title: "Удобные способы оплаты",
    desc: "Наличными или картой при получении, оплата на сайте или в кредит",
    gradient: "from-cyan-400 to-sky-500",
    icon: Wallet,
  },
  {
    title: "Покупка в кредит",
    desc: "Получите самое выгодное кредитное предложение от более чем 30 ведущих банков страны",
    gradient: "from-amber-400 to-orange-500",
    icon: Landmark,
  },
  {
    title: "Гарантия",
    desc: "Все товары, представленные в нашем сайте, имеют гарантию от нашего магазина или Apple",
    gradient: "from-emerald-400 to-teal-500",
    icon: ShieldCheck,
  },
];

export function HomeView() {
  const [products, setProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState<string>("Все");
  const [quickProduct, setQuickProduct] = useState<Product | null>(null);
  const [quickPhone, setQuickPhone] = useState("");
  const [subPhone, setSubPhone] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const { favorites, toggleFavorite, addToCart } = useShopStore();

  useEffect(() => {
    productApi.getAll().then(setProducts);
  }, []);

  const filteredProducts =
    activeTab === "Все"
      ? products
      : products.filter((p) => p.category === activeTab);

  const handleQuickOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickProduct || !quickPhone.trim()) return;
    alert(
      `Заявка на «${quickProduct.title}» принята! Менеджер перезвонит на ${quickPhone}.`,
    );
    setQuickProduct(null);
    setQuickPhone("");
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subPhone.trim()) return;
    setSubscribed(true);
    setSubPhone("");
  };

  return (
    <div className="space-y-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 space-y-12">
        <section className="rounded-3xl bg-gradient-to-r from-gray-950 via-gray-900 to-blue-950 text-white p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 overflow-hidden">
          <div className="space-y-4 max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" /> Официальная гарантия 1 год
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              iPhone 16 Pro Max — титановый флагман уже в наличии
            </h1>
            <p className="text-sm text-gray-300 leading-relaxed">
              Оригинальная техника Apple с быстрой доставкой, программой
              Trade-in и беспроцентной рассрочкой без переплат.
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
            <span className="text-xs font-semibold text-blue-300 mt-2">
              iStore.Pro Official
            </span>
          </div>
        </section>

        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-2xl font-extrabold text-gray-900">
              Популярные товары
            </h2>

            <div className="flex flex-wrap items-center gap-1.5">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    activeTab === tab
                      ? "bg-gray-900 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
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

        <section className="space-y-8 py-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-center text-gray-900">
            Наши преимущества
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {ADVANTAGES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#F9FAFB] rounded-3xl overflow-hidden flex flex-col justify-between text-center border border-gray-100 shadow-2xs hover:shadow-md transition min-h-[340px]"
                >
                  <div>
                    <div
                      className={`h-32 w-full bg-gradient-to-br ${item.gradient} text-white flex items-center justify-center`}
                    >
                      <Icon className="w-12 h-12 stroke-[1.75]" />
                    </div>

                    <div className="p-5 space-y-2.5">
                      <h3 className="text-base font-bold text-gray-900 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <Link
                      href="/catalog"
                      className="w-full py-2.5 rounded-xl border border-blue-200 bg-white text-blue-600 hover:bg-blue-600 hover:text-white text-xs font-semibold transition block"
                    >
                      подробнее
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      <section className="bg-[#F3F4F6] py-16 px-4 sm:px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="w-56 h-72 rounded-[36px] bg-gray-900 p-2.5 shadow-2xl shrink-0 -rotate-6 border-2 border-gray-800 relative">
            <div className="w-20 h-4 bg-gray-900 rounded-b-xl mx-auto absolute top-2.5 left-1/2 -translate-x-1/2 z-10" />
            <div className="w-full h-full rounded-[28px] bg-white overflow-hidden flex flex-col items-center justify-center relative">
              <img
                src="/promo-phone.png"
                alt="Промо акция"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
                className="w-full h-full object-cover absolute inset-0 z-10"
              />
              <div className="flex flex-col items-center justify-center p-4 text-center">
                <div className="w-14 h-14 rounded-2xl bg-blue-600/10 text-blue-600 flex items-center justify-center mb-2">
                  <Mail className="w-7 h-7" />
                </div>
                <span className="text-xs font-extrabold text-gray-900">
                  Скидка 10%
                </span>
                <span className="text-[10px] text-gray-400 mt-0.5">
                  public/promo-phone.png
                </span>
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-5 max-w-lg w-full">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
                Подписка на рассылку акций!
              </h2>
              <p className="text-sm text-gray-500 mt-1.5">
                Подпишитесь на рассылку, чтобы узнавать о всех акциях первым
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-r from-rose-500 via-pink-600 to-purple-600 p-6 text-white space-y-4 shadow-xl">
              <div>
                <p className="text-2xl font-extrabold">Скидка 10%</p>
                <p className="text-xs text-white/90 mt-0.5">
                  на первую покупку за подписку
                </p>
              </div>

              {subscribed ? (
                <div className="py-3 px-4 rounded-xl bg-white/20 text-xs font-semibold">
                  Вы успешно подписались! Промокод на скидку 10% отправлен в
                  SMS.
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-2.5"
                >
                  <input
                    type="tel"
                    required
                    value={subPhone}
                    onChange={(e) => setSubPhone(e.target.value)}
                    placeholder="+7 (___) ___-__-__"
                    className="flex-1 px-4 py-3 rounded-xl bg-white text-gray-900 text-sm placeholder:text-gray-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-white/95 hover:bg-white text-gray-900 text-xs font-bold uppercase tracking-wider transition cursor-pointer shrink-0 shadow-sm"
                  >
                    подписаться
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {quickProduct && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">
                Купить в 1 клик
              </h3>
              <button
                type="button"
                onClick={() => setQuickProduct(null)}
                className="p-1.5 rounded-xl text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-gray-50">
              <p className="text-sm font-bold text-gray-900">
                {quickProduct.title}
              </p>
              <p className="text-base font-extrabold text-blue-600 mt-1">
                {quickProduct.price.toLocaleString("ru-RU")} ₽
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

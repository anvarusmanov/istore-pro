import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 text-gray-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs">
        {/* 1. Логотип и копирайт */}
        <div className="space-y-3">
          <div className="text-3xl font-black text-blue-600 select-none"></div>
          <p className="text-gray-400">
            © 2013–2026 <br />
            Продажа iPhone и техники Apple
          </p>
          <p className="text-[11px] text-gray-400 leading-relaxed">
            Сайт не является публичной офертой. Вся информация носит ознакомительный характер.
          </p>
        </div>

        {/* 2. Информация */}
        <div className="flex flex-col gap-2 text-gray-700 font-medium">
          <Link href="/catalog" className="hover:text-blue-600 transition">Гарантия</Link>
          <Link href="/catalog" className="hover:text-blue-600 transition">Политика возврата</Link>
          <Link href="/catalog" className="hover:text-blue-600 transition">Кредит и рассрочка</Link>
          <Link href="/catalog" className="hover:text-blue-600 transition">Доставка и оплата</Link>
          <Link href="/catalog" className="hover:text-blue-600 transition">Отзывы</Link>
          <Link href="/catalog" className="hover:text-blue-600 transition">Контакты</Link>
        </div>

        {/* 3. Категории */}
        <div className="flex flex-col gap-2 text-gray-700 font-medium">
          <Link href="/catalog?category=iPhone" className="hover:text-blue-600 transition">iPhone</Link>
          <Link href="/catalog?category=iPad" className="hover:text-blue-600 transition">iPad</Link>
          <Link href="/catalog?category=Mac" className="hover:text-blue-600 transition">MacBook и iMac</Link>
          <Link href="/catalog?category=Watch" className="hover:text-blue-600 transition">Watch</Link>
          <Link href="/catalog?category=AirPods" className="hover:text-blue-600 transition">AirPods и аксессуары</Link>
          <Link href="/catalog?tag=hit" className="hover:text-blue-600 transition">Акции</Link>
        </div>

        {/* 4. Телефон и адрес */}
        <div className="space-y-2.5">
          <a href="tel:+78127048697" className="text-lg font-extrabold text-gray-900 block hover:text-blue-600">
            +7 812 704 86 97
          </a>
          <p className="text-gray-400">
            Бесплатная консультация <br />
            С 10:00 до 21:00, без выходных
          </p>
          <Link href="/basket" className="text-blue-600 font-semibold hover:underline inline-block">
            Заказать звонок
          </Link>
          <div className="pt-2 text-gray-700 space-y-1">
            <p>Москва, ул. Барклая 8</p>
            <p>Москва, ул. Барклая 8</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
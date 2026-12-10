import { Suspense } from 'react';
import { CatalogView } from '@/views/catalog/ui/CatalogView';

export default function CatalogPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-12 text-sm text-gray-500">Загрузка каталога...</div>}>
      <CatalogView />
    </Suspense>
  );
}

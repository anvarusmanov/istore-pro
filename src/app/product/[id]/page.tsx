import { Suspense } from 'react';
import { ProductDetailView } from '@/views/product-detail';

async function ProductContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProductDetailView productId={id} />;
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-6 py-16 text-sm text-gray-500">
          Загрузка товара...
        </div>
      }
    >
      <ProductContent params={params} />
    </Suspense>
  );
}

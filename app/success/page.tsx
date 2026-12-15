import { Suspense } from 'react';
import { demoCommerceEnabled } from '@/lib/demo-commerce';
import type { Metadata } from 'next';
import { SuccessView } from '@/components/views/SuccessView';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta('Order placed', 'Your order confirmation.', '/success', { noindex: true });

export default function SuccessPage() {
  if (!demoCommerceEnabled) {
    return <main className="wrap page"><h1>Order status is unavailable here</h1></main>;
  }
  return (
    <Suspense fallback={<div className="wrap page" aria-busy="true" />}>
      <SuccessView />
    </Suspense>
  );
}

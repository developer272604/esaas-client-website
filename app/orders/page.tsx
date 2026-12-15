import type { Metadata } from 'next';
import { demoCommerceEnabled } from '@/lib/demo-commerce';
import { OrdersView } from '@/components/views/OrdersView';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta('My orders', 'Track orders placed in this browser.', '/orders', { noindex: true });

export default function OrdersPage() {
  return demoCommerceEnabled ? <OrdersView /> : <main className="wrap page">
    <h1>Online order history is unavailable</h1>
  </main>;
}

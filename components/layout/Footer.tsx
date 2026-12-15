"use client";
import Link from '@/components/common/Link';
import { demoCommerceEnabled } from '@/lib/demo-commerce';
import { useCatalog } from '@/lib/hooks';
import { Txt, useText } from '@/components/demo/Txt';
import { useUiStore } from '@/store/ui';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Icon } from '@/components/common/Icon';
import { Newsletter, Socials } from '@/components/storefront/bits';
import { inr } from '@/lib/format';

const X = { label: 'X', d: 'M3 3h3.4l5.2 7 5.4-7H21l-7.2 9.1L21.2 21h-3.4l-5.5-7.4L6.4 21H3l7.4-9.3z' };

export function Footer() {
  const { template } = useCatalog();
  const brand = useText('brand.name', template.name);
  const openCart = useUiStore((s) => s.openCart);
  const openWishlist = useUiStore((s) => s.openWishlist);
  return (
    <footer className="foot">
      <section className="foot-news" aria-label="Newsletter">
        <div className="wrap foot-news-in">
          <div className="foot-news-copy">
            <span aria-hidden="true"><Icon name="mail" size={18} /></span>
            <div>
              <small>Stay updated</small>
              <b>Subscribe to our newsletter</b>
              <p>New arrivals and offers, straight to your inbox.</p>
            </div>
          </div>
          <Newsletter id="footer-email" button="Subscribe" placeholder="Enter your email" />
          <ul className="foot-news-perks">
            <li><Icon name="truck" size={18} /><span><b>Free shipping</b><small>On orders over {inr(template.freeShipAt)}</small></span></li>
            <li><Icon name="shield" size={18} /><span><b>Secure payment</b><small>UPI, cards and cash</small></span></li>
          </ul>
        </div>
      </section>
      <div className="wrap">
        <div className="fg">
          <div>
            <Link className="logo" href="/">
              <BrandLogo><span className="le" aria-hidden="true">{template.logo}</span></BrandLogo>
              <Txt id="brand.name" text={template.name} />
            </Link>
            <Txt as="p" id="brand.foot" text={template.foot} />
            <Socials extra={X} />
          </div>
          <div>
            <h2 className="fh">Shop</h2>
            <ul>
              {template.cats.slice(0, 6).map((c) => (
                <li key={c.slug}>
                  <Link href={`/category/${c.slug}`}>{c.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="fh">Help</h2>
            <ul>
              {demoCommerceEnabled && <li><Link href="/orders">Track an order</Link></li>}
              <li><button type="button" className="linkbtn" onClick={openCart}>Your cart</button></li>
              <li><button type="button" className="linkbtn" onClick={openWishlist}>Wishlist</button></li>
              <li><Link href="/returns">7-day easy returns</Link></li>
              <li><Link href="/privacy">Privacy policy</Link></li>
              <li><Link href="/terms">Terms of sale</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="fh">Contact</h2>
            <ul className="fcontact">
              <li><Icon name="truck" size={14} /> Ships across India</li>
              <li><Icon name="chat" size={14} /> Order updates on WhatsApp</li>
            </ul>
          </div>
        </div>
        <div className="fb">
          <span>© {new Date().getFullYear()} {brand}. Demo store, no real orders.</span>
          <span className="fb-built"><img className="foot-heart" src="/images/brand/footer-heart.png" alt="" width="16" height="16" />Built on Devduo ESaas</span>
          <div className="chips2">
            <span>UPI</span>
            <span>Cards</span>
            <span>COD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import Toast from './Toast';
import styles from './Layout.module.css';

const ROUTE_TITLES = [
  { match: (p) => p === '/', title: 'Home — Nimbus Coffee Roasters' },
  { match: (p) => p === '/about', title: 'About — Nimbus Coffee Roasters' },
  { match: (p) => p === '/menu', title: 'Menu — Nimbus Coffee Roasters' },
  {
    match: (p) => p.startsWith('/menu/'),
    title: 'Product Details — Nimbus Coffee Roasters',
  },
  { match: (p) => p === '/cart', title: 'Your Cart — Nimbus Coffee Roasters' },
  {
    match: (p) => p === '/checkout',
    title: 'Checkout — Nimbus Coffee Roasters',
  },
  {
    match: (p) => p.startsWith('/order/'),
    title: 'Order Confirmation — Nimbus Coffee Roasters',
  },
  {
    match: (p) => p === '/orders',
    title: 'Order History — Nimbus Coffee Roasters',
  },
  {
    match: (p) => p === '/contact',
    title: 'Contact Us — Nimbus Coffee Roasters',
  },
];

function getPageTitle(pathname) {
  const found = ROUTE_TITLES.find((entry) => entry.match(pathname));
  return found ? found.title : 'Page Not Found — Nimbus Coffee Roasters';
}

export default function Layout() {
  const location = useLocation();
  const mainRef = useRef(null);
  const [announcement, setAnnouncement] = useState('');
  const isFirstRender = useRef(true);

  useEffect(() => {
    const title = getPageTitle(location.pathname);
    document.title = title;
    setAnnouncement(`Navigated to ${title}`);

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    window.scrollTo({ top: 0, behavior: 'auto' });

    const heading = mainRef.current?.querySelector('h1');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    } else if (mainRef.current) {
      mainRef.current.focus({ preventScroll: true });
    }
  }, [location.pathname]);

  return (
    <div className={styles.shell}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Accessible route-change announcement for screen readers */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <Header />

      <main
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        key={location.pathname}
        className={`${styles.main} route-fade`}
      >
        <Outlet />
      </main>

      <Footer />
      <CartDrawer />
      <Toast />
    </div>
  );
}

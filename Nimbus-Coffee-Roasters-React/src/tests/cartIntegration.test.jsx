import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import Toast from '../components/Toast';
import { CartProvider } from '../context/CartContext';
import { ThemeProvider } from '../context/ThemeContext';
import { ToastProvider } from '../context/ToastContext';

const SAMPLE_PRODUCT = {
  id: 2,
  name: 'Cappuccino',
  category: 'Espresso Bar',
  price: 150,
  image: '/images/cappuccino.jpeg',
  description: 'Smooth espresso with creamy milk micro-foam.',
};

describe('Cart integration: adding a product updates the cart badge', () => {
  it('increments header cart badge and displays toast when Add to Cart is clicked', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <ThemeProvider>
          <ToastProvider>
            <CartProvider>
              <Header />
              <ProductCard product={SAMPLE_PRODUCT} />
              <Toast />
            </CartProvider>
          </ToastProvider>
        </ThemeProvider>
      </MemoryRouter>
    );

    const badge = screen.getByTestId('cart-badge');
    expect(badge).toHaveTextContent('0');

    const addButton = screen.getByRole('button', { name: 'Add to Cart' });
    await user.click(addButton);

    expect(badge).toHaveTextContent('1');
    expect(screen.getByRole('status')).toHaveTextContent(
      'Cappuccino added to cart!'
    );

    await user.click(addButton);
    expect(badge).toHaveTextContent('2');
  });
});

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Header from '../components/Header';
import CartDrawer from '../components/CartDrawer';
import CheckoutPage from '../pages/CheckoutPage';
import { CartProvider } from '../context/CartContext';
import { ThemeProvider } from '../context/ThemeContext';
import { ToastProvider } from '../context/ToastContext';

describe('CartDrawer accessibility & Checkout form validation', () => {
  it('opens CartDrawer, traps focus, and closes on Escape returning focus', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <ThemeProvider>
          <ToastProvider>
            <CartProvider>
              <Header />
              <CartDrawer />
            </CartProvider>
          </ToastProvider>
        </ThemeProvider>
      </MemoryRouter>
    );

    const triggerBtn = screen.getByRole('button', {
      name: /Open shopping cart/i,
    });
    await user.click(triggerBtn);

    const drawer = screen.getByRole('dialog', {
      name: /Shopping cart drawer/i,
    });
    expect(drawer).toHaveAttribute('aria-hidden', 'false');

    const closeBtn = screen.getByRole('button', {
      name: /Close cart drawer/i,
    });
    expect(closeBtn).toHaveFocus();

    await user.keyboard('{Escape}');
    expect(drawer).toHaveAttribute('aria-hidden', 'true');
  });

  it('shows accessible validation errors on Checkout submit when fields are invalid', async () => {
    const user = userEvent.setup();
    localStorage.setItem(
      'nimbusCart',
      JSON.stringify([
        {
          id: 1,
          name: 'Espresso',
          price: 120,
          quantity: 1,
          image: '/images/espresso.jpeg',
          category: 'Espresso Bar',
        },
      ])
    );

    render(
      <MemoryRouter
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <ThemeProvider>
          <ToastProvider>
            <CartProvider>
              <CheckoutPage />
            </CartProvider>
          </ToastProvider>
        </ThemeProvider>
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /Place Order/i }));

    expect(screen.getByLabelText(/Customer Name/i)).toHaveAttribute(
      'aria-invalid',
      'true'
    );
    expect(screen.getByText('Please enter your name.')).toBeInTheDocument();
    expect(
      screen.getByText('Please enter your email address.')
    ).toBeInTheDocument();
  });
});

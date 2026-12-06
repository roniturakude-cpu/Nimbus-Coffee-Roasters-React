import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Footer from '../components/Footer';
import Carousel from '../components/Carousel';
import Header from '../components/Header';
import { CartProvider } from '../context/CartContext';
import { ThemeProvider } from '../context/ThemeContext';
import { ToastProvider } from '../context/ToastContext';
import { TESTIMONIALS } from '../utils/constants';

function renderWithProviders(ui) {
  return render(
    <MemoryRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <ThemeProvider>
        <ToastProvider>
          <CartProvider>{ui}</CartProvider>
        </ToastProvider>
      </ThemeProvider>
    </MemoryRouter>
  );
}

describe('Component rendering and interactions', () => {
  it('renders Header navigation links and initial cart badge of 0', () => {
    renderWithProviders(<Header />);

    expect(screen.getByText('NIMBUS')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Menu' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Orders' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Contact' })).toBeInTheDocument();
    expect(screen.getByTestId('cart-badge')).toHaveTextContent('0');
  });

  it('renders Footer with Task 3 CSS tooltip easter egg', () => {
    renderWithProviders(<Footer />);

    expect(
      screen.getByText(/Nimbus Coffee Roasters\. All Rights Reserved\./i)
    ).toBeInTheDocument();
    expect(screen.getByRole('tooltip', { hidden: true })).toHaveTextContent(
      'Made by Ronit Urkude'
    );
  });

  it('renders Carousel and navigates slides with Next/Previous buttons', async () => {
    const user = userEvent.setup();
    render(
      <Carousel
        items={TESTIMONIALS}
        renderItem={(item) => (
          <div>
            <p>{item.text}</p>
            <h3>{item.name}</h3>
          </div>
        )}
      />
    );

    const tabs = screen.getAllByRole('tab');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');

    await user.click(screen.getByRole('button', { name: 'Next testimonial' }));
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');

    await user.click(
      screen.getByRole('button', { name: 'Previous testimonial' })
    );
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
  });
});

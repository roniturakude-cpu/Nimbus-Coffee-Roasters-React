import {
  hasFormErrors,
  validateAddress,
  validateCheckoutForm,
  validateEmail,
  validateName,
  validatePhone,
} from '../utils/validation';

describe('validation utilities', () => {
  it('validates required customer name', () => {
    expect(validateName('')).toBe('Please enter your name.');
    expect(validateName('A')).toBe('Name must be at least 2 characters long.');
    expect(validateName('Ronit Urkude')).toBe('');
  });

  it('validates email format', () => {
    expect(validateEmail('')).toBe('Please enter your email address.');
    expect(validateEmail('not-an-email')).toBe(
      'Please enter a valid email address.'
    );
    expect(validateEmail('ronit@nimbuscoffee.com')).toBe('');
  });

  it('validates 10-digit phone numbers', () => {
    expect(validatePhone('')).toBe('Please enter your phone number.');
    expect(validatePhone('12345')).toBe(
      'Please enter a valid 10-digit phone number.'
    );
    expect(validatePhone('9876643210')).toBe('');
  });

  it('validates address length', () => {
    expect(validateAddress('')).toBe(
      'Please enter your delivery or pickup address.'
    );
    expect(validateAddress('Short')).toBe(
      'Please enter a complete address (at least 8 characters).'
    );
    expect(validateAddress('123 Coffee Street, Nagpur City')).toBe('');
  });

  it('validates full checkout form object', () => {
    const invalidErrors = validateCheckoutForm({
      name: '',
      email: 'bad',
      phone: '999',
      address: '',
    });
    expect(hasFormErrors(invalidErrors)).toBe(true);

    const validErrors = validateCheckoutForm({
      name: 'Ronit Urkude',
      email: 'ronit@example.com',
      phone: '9876543210',
      address: '123 Coffee Street, Nagpur',
    });
    expect(hasFormErrors(validErrors)).toBe(false);
  });
});

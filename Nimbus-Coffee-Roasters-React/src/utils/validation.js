const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9]{10}$/;

export function validateName(value) {
  const trimmed = String(value ?? '').trim();
  if (!trimmed) {
    return 'Please enter your name.';
  }
  if (trimmed.length < 2) {
    return 'Name must be at least 2 characters long.';
  }
  return '';
}

export function validateEmail(value) {
  const trimmed = String(value ?? '').trim();
  if (!trimmed) {
    return 'Please enter your email address.';
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return 'Please enter a valid email address.';
  }
  return '';
}

export function validatePhone(value) {
  const digits = String(value ?? '')
    .trim()
    .replace(/[\s-]/g, '');
  if (!digits) {
    return 'Please enter your phone number.';
  }
  if (!PHONE_PATTERN.test(digits)) {
    return 'Please enter a valid 10-digit phone number.';
  }
  return '';
}

export function validateAddress(value) {
  const trimmed = String(value ?? '').trim();
  if (!trimmed) {
    return 'Please enter your delivery or pickup address.';
  }
  if (trimmed.length < 8) {
    return 'Please enter a complete address (at least 8 characters).';
  }
  return '';
}

export function validateMessage(value) {
  const trimmed = String(value ?? '').trim();
  if (!trimmed) {
    return 'Please enter your message.';
  }
  if (trimmed.length < 10) {
    return 'Message must be at least 10 characters long.';
  }
  return '';
}

export function validateCheckoutForm(values) {
  return {
    name: validateName(values.name),
    email: validateEmail(values.email),
    phone: validatePhone(values.phone),
    address: validateAddress(values.address),
  };
}

export function validateContactForm(values) {
  return {
    name: validateName(values.name),
    email: validateEmail(values.email),
    phone: validatePhone(values.phone),
    message: validateMessage(values.message),
  };
}

export function hasFormErrors(errors) {
  return Object.values(errors).some((error) => Boolean(error));
}

/**
 * Format a numeric amount in Indian Rupees (INR).
 * Shows decimals only when needed (e.g., ₹150 or ₹157.50).
 */
export function formatCurrency(amount) {
  const safeAmount = Number.isFinite(Number(amount)) ? Number(amount) : 0;
  const isWhole = Math.abs(safeAmount % 1) < 0.001;

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(safeAmount);
}

/**
 * Derive cart financial totals from cart items.
 * Never store derived totals in state.
 */
export function calculateCartTotals(items, taxRate = 0.05) {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = Math.round(subtotal * taxRate * 100) / 100;
  const total = Math.round((subtotal + tax) * 100) / 100;

  return { itemCount, subtotal, tax, total };
}

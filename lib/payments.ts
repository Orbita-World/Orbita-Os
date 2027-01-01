// NOT switched on. For a later stage: verified merchant account, saved orders and admin verification come first.
export function upiLink(o: { payee: string; name: string; amount: number; orderId: string }) {
  return `upi://pay?pa=${o.payee}&pn=${encodeURIComponent(o.name)}&am=${o.amount.toFixed(2)}&cu=INR&tn=${encodeURIComponent(o.orderId)}`;
}

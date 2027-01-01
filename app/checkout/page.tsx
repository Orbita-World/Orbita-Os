import QRCode from "qrcode";
export const dynamic = "force-dynamic";

export default async function Checkout() {
  const orderId = `TEST-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  // Plain text on purpose: scanning this can never start a payment.
  const qr = await QRCode.toDataURL(`ORBITA TEST ONLY. Not a payment. Order ${orderId}`, { width: 240 });
  return (
    <main className="mx-auto max-w-md px-5 py-6">
      <h1 className="text-3xl font-extrabold">Checkout (test mode)</h1>
      <dl className="mt-5 grid grid-cols-2 gap-y-2">
        <dt>Item</dt><dd>Sample template</dd>
        <dt>Amount</dt><dd>₹1.00 (not charged)</dd>
        <dt>Order ID</dt><dd>{orderId}</dd>
        <dt>Status</dt><dd>Payments switched off</dd>
      </dl>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={qr} width={240} height={240} alt="Test QR code, not for payment" className="mx-auto mt-6 rounded-xl" />
      <p className="mt-4">Do not send money. This code only contains test text, and the order is not saved.</p>
    </main>
  );
}

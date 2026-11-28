import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, clearCart } from '../store/cartSlice';
import { API_URL } from '../config';

export default function Checkout() {
  const items = useSelector((state) => state.cart.items);
  const discount = useSelector((state) => state.cart.discount);
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({ customerName: '', phone: '', address: '' });
  const [errors, setErrors] = useState({});
  const [receipt, setReceipt] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const discountAmount = Math.round((subtotal * discount) / 100);
  const finalTotal = subtotal - discountAmount;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (formData.customerName.trim().length < 3) newErrors.customerName = 'Enter at least 3 characters.';
    if (!/^[6-9]\d{9}$/.test(formData.phone)) newErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (formData.address.trim().length < 6) newErrors.address = 'Enter a valid Kaithal delivery address.';

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const orderPayload = {
      orderId: `KTH-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: formData.customerName.trim(),
      phone: formData.phone,
      address: formData.address.trim(),
      items: items.map(({ name, price, category }) => ({ name, price, category })),
      finalTotal,
    };

    try {
      setSubmitting(true);
      const res = await fetch(`${API_URL}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });

      if (!res.ok) throw new Error('Failed to send order to server');
      const savedOrder = await res.json();

      setReceipt({
        ...savedOrder,
        itemCount: items.length,
      });

      dispatch(clearCart());
      setFormData({ customerName: '', phone: '', address: '' });
    } catch (err) {
      alert('❌ Could not place order. Make sure your backend server is running!');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    return (
      <div style={{ padding: '20px', backgroundColor: '#dcfce7', border: '1px solid #4ade80', borderRadius: '10px' }}>
        <h2 style={{ marginTop: 0, color: '#166534' }}>✅ Order Confirmed! (#{receipt.orderId})</h2>
        <p>Thank you, <strong>{receipt.customerName}</strong>! Your {receipt.itemCount} item(s) have been sent to the cafe kitchen.</p>
        <p><strong>Delivery Address:</strong> {receipt.address} ({receipt.phone})</p>
        <h3>Total Paid: ₹{receipt.finalTotal}</h3>
        <Link to="/menu">Order More Items ➔</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>🛍️ Cart & Delivery Checkout ({items.length} items)</h2>

      {items.length === 0 ? (
        <p>Your cart is currently empty. <Link to="/menu">Browse Menu</Link></p>
      ) : (
        <>
          <ul style={{ listStyle: 'none', padding: 0, marginBottom: '16px' }}>
            {items.map((item, idx) => (
              <li
                key={idx}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '8px 12px',
                  marginBottom: '6px',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #cbd5e1',
                  borderRadius: '6px',
                }}
              >
                <span>{item.name} — ₹{item.price}</span>
                <button
                  onClick={() => dispatch(removeFromCart(idx))}
                  style={{ color: '#ef4444', border: 'none', background: 'none', cursor: 'pointer' }}
                >
                  Remove ✖
                </button>
              </li>
            ))}
          </ul>

          <div style={{ padding: '14px', backgroundColor: '#f1f5f9', borderRadius: '8px', marginBottom: '20px' }}>
            <div>Subtotal: ₹{subtotal}</div>
            {discount > 0 && <div style={{ color: '#16a34a' }}>Auto Offer ({discount}% OFF): -₹{discountAmount}</div>}
            <h3 style={{ margin: '6px 0 0' }}>Final Payable: ₹{finalTotal}</h3>
          </div>

          <h3>📍 Delivery Details</h3>
          <form onSubmit={handlePlaceOrder} style={{ display: 'grid', gap: '12px' }}>
            <div>
              <input
                type="text"
                name="customerName"
                placeholder="Your Full Name"
                value={formData.customerName}
                onChange={handleChange}
                style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
              />
              {errors.customerName && <small style={{ color: '#dc2626' }}>{errors.customerName}</small>}
            </div>

            <div>
              <input
                type="tel"
                name="phone"
                placeholder="10-digit Mobile Number"
                value={formData.phone}
                onChange={handleChange}
                style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
              />
              {errors.phone && <small style={{ color: '#dc2626' }}>{errors.phone}</small>}
            </div>

            <div>
              <input
                type="text"
                name="address"
                placeholder="Delivery Address (e.g. Sector 19, Kaithal)"
                value={formData.address}
                onChange={handleChange}
                style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
              />
              {errors.address && <small style={{ color: '#dc2626' }}>{errors.address}</small>}
            </div>

            <button
              type="submit"
              disabled={submitting}
              style={{
                padding: '12px',
                backgroundColor: submitting ? '#94a3b8' : '#16a34a',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontWeight: 'bold',
                cursor: submitting ? 'not-allowed' : 'pointer',
              }}
            >
              {submitting ? '⏳ Sending Order...' : `✅ Confirm & Place Order (₹${finalTotal})`}
            </button>
          </form>
        </>
      )}
    </div>
  );
}

import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Navbar() {
  const items = useSelector((state) => state.cart.items);
  const discount = useSelector((state) => state.cart.discount);

  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const finalTotal = subtotal - Math.round((subtotal * discount) / 100);

  const linkStyle = ({ isActive }) => ({
    color: isActive ? '#38bdf8' : 'white',
    fontWeight: isActive ? 'bold' : 'normal',
    textDecoration: 'none',
    padding: '6px 10px',
    borderRadius: '6px',
    backgroundColor: isActive ? '#0f172a' : 'transparent',
  });

  return (
    <nav
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#1e293b',
        color: 'white',
        padding: '12px 18px',
        borderRadius: '8px',
        marginBottom: '20px',
      }}
    >
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        <strong style={{ marginRight: '8px' }}>☕ Redux Cafe</strong>
        <NavLink to="/" style={linkStyle}>Home</NavLink>
        <NavLink to="/menu" style={linkStyle}>Menu</NavLink>
        <NavLink to="/cart" style={linkStyle}>
          🛒 Cart ({items.length})
        </NavLink>
      </div>

      <span>
        Bill: <strong>₹{finalTotal}</strong>
        {discount > 0 && <span style={{ color: '#4ade80' }}> ({discount}% OFF)</span>}
      </span>
    </nav>
  );
}

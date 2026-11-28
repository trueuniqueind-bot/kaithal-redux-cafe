import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Navbar() {
  const items = useSelector((state) => state.cart.items);
  const discount = useSelector((state) => state.cart.discount);
  const { isAdmin, name } = useSelector((state) => state.user);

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
        flexWrap: 'wrap',
        gap: '10px',
        backgroundColor: '#1e293b',
        color: 'white',
        padding: '12px 18px',
        borderRadius: '8px',
        marginBottom: '20px',
      }}
    >
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
        <strong style={{ marginRight: '8px', fontSize: '17px' }}>☕ Kaithal Redux Cafe</strong>
        <NavLink to="/" style={linkStyle}>Home</NavLink>
        <NavLink to="/menu" style={linkStyle}>Menu</NavLink>
        <NavLink to="/checkout" style={linkStyle}>
          🛒 Cart ({items.length})
        </NavLink>
        <NavLink to="/admin" style={linkStyle}>
          🛡️ {isAdmin ? `Admin (${name})` : 'Staff Login'}
        </NavLink>
      </div>

      <div>
        Bill: <strong>₹{finalTotal}</strong>
        {discount > 0 && <span style={{ color: '#4ade80' }}> ({discount}% OFF)</span>}
      </div>
    </nav>
  );
}

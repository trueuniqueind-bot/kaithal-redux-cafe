import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';

export default function ItemDetail() {
  const { itemId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const item = useSelector((state) => state.menu.items.find((m) => m.id === itemId));

  if (!item) {
    return (
      <div style={{ padding: '16px', backgroundColor: '#fef2f2', borderRadius: '8px', color: '#dc2626' }}>
        <h3>❌ Item not found!</h3>
        <button onClick={() => navigate('/menu')}>⬅ Back to Menu</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '10px' }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: '12px', cursor: 'pointer' }}>
        ⬅ Back
      </button>

      <h2 style={{ margin: '0 0 8px' }}>{item.name} — ₹{item.price}</h2>
      <p style={{ color: '#475569', marginBottom: '16px' }}>{item.desc}</p>

      <button
        onClick={() => {
          dispatch(addToCart(item));
          navigate('/checkout');
        }}
        style={{
          padding: '10px 18px',
          backgroundColor: '#2563eb',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          fontWeight: 'bold',
          cursor: 'pointer',
        }}
      >
        Add to Cart & Checkout 🛒
      </button>
    </div>
  );
}

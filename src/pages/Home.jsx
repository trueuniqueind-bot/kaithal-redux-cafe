import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '20px', backgroundColor: '#f8fafc', borderRadius: '10px', border: '1px solid #cbd5e1' }}>
      <h1 style={{ marginTop: 0 }}>☕ Welcome to Kaithal Redux Cafe</h1>
      <p style={{ color: '#475569', fontSize: '16px' }}>
        Freshly brewed coffee & warm desserts delivered across Kaithal—powered by React Router & Redux Toolkit.
      </p>

      <div style={{ padding: '14px', backgroundColor: '#ecfdf5', border: '1px solid #6ee7b7', borderRadius: '8px', margin: '16px 0' }}>
        <h3 style={{ margin: '0 0 8px', color: '#065f46' }}>🎉 Live Cafe Offers (Applied Automatically in Cart!)</h3>
        <ul style={{ margin: 0, color: '#047857' }}>
          <li>Order above <strong>₹500</strong> → Get instant <strong>20% OFF</strong></li>
          <li>Order <strong>5 or more items</strong> → Get instant <strong>50% MEGA OFF</strong></li>
        </ul>
      </div>

      <button
        onClick={() => navigate('/menu')}
        style={{
          padding: '12px 20px',
          backgroundColor: '#2563eb',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '16px',
          fontWeight: 'bold',
          cursor: 'pointer',
        }}
      >
        Explore Today's Menu ➔
      </button>
    </div>
  );
}

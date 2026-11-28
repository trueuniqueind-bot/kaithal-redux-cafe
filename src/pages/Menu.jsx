import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';

export default function Menu() {
  const menuItems = useSelector((state) => state.menu.items);
  const dispatch = useDispatch();

  const [searchParams, setSearchParams] = useSearchParams();
  const [searchText, setSearchText] = useState('');

  const activeCategory = searchParams.get('category') || 'all';

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchText.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const btnStyle = (cat) => ({
    padding: '8px 14px',
    backgroundColor: activeCategory === cat ? '#1e293b' : '#e2e8f0',
    color: activeCategory === cat ? 'white' : '#0f172a',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: activeCategory === cat ? 'bold' : 'normal',
  });

  return (
    <div>
      <h2>📋 Cafe Menu</h2>

      {/* Filter Buttons & Search Input */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '18px', flexWrap: 'wrap' }}>
        <button onClick={() => setSearchParams({})} style={btnStyle('all')}>All</button>
        <button onClick={() => setSearchParams({ category: 'hot' })} style={btnStyle('hot')}>☕ Hot</button>
        <button onClick={() => setSearchParams({ category: 'cold' })} style={btnStyle('cold')}>🧊 Cold</button>
        <button onClick={() => setSearchParams({ category: 'bakery' })} style={btnStyle('bakery')}>🧁 Bakery</button>

        <input
          type="text"
          placeholder="Search drink or snack..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ flex: 1, minWidth: '160px', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        />
      </div>

      {/* Menu Cards */}
      {filteredItems.length === 0 ? (
        <p style={{ color: '#64748b' }}>No menu items match your filter.</p>
      ) : (
        <div style={{ display: 'grid', gap: '12px' }}>
          {filteredItems.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '14px',
                border: '1px solid #cbd5e1',
                borderRadius: '8px',
                backgroundColor: '#f8fafc',
              }}
            >
              <div>
                <Link
                  to={`/menu/${item.id}`}
                  style={{ fontSize: '17px', fontWeight: 'bold', color: '#1d4ed8', textDecoration: 'none' }}
                >
                  {item.name}
                </Link>
                <span
                  style={{
                    marginLeft: '8px',
                    fontSize: '12px',
                    padding: '2px 8px',
                    backgroundColor: '#e2e8f0',
                    borderRadius: '12px',
                    textTransform: 'uppercase',
                  }}
                >
                  {item.category}
                </span>
                <p style={{ margin: '4px 0 0', color: '#475569', fontSize: '14px' }}>{item.desc}</p>
              </div>

              <div style={{ textAlign: 'right', marginLeft: '12px' }}>
                <div style={{ fontWeight: 'bold', fontSize: '16px', marginBottom: '6px' }}>₹{item.price}</div>
                <button
                  onClick={() => dispatch(addToCart(item))}
                  style={{
                    padding: '7px 14px',
                    backgroundColor: '#16a34a',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                  }}
                >
                  + Add
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

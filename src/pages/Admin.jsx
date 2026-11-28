import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { loginAdmin, logoutAdmin } from '../store/userSlice';
import { addMenuItem, deleteMenuItem } from '../store/menuSlice';

export default function Admin() {
  const { isAdmin, name } = useSelector((state) => state.user);
  const menuItems = useSelector((state) => state.menu.items);
  const dispatch = useDispatch();

  const [staffName, setStaffName] = useState('');
  const [newItem, setNewItem] = useState({ name: '', category: 'hot', price: '', desc: '' });

  // Staff Login Gate
  if (!isAdmin) {
    return (
      <div style={{ padding: '20px', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '10px' }}>
        <h2>🔑 Cafe Staff Login</h2>
        <p style={{ color: '#475569' }}>Log in to add new drinks or remove out-of-stock items from the live menu.</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (staffName.trim()) dispatch(loginAdmin(staffName.trim()));
          }}
          style={{ display: 'flex', gap: '10px' }}
        >
          <input
            type="text"
            placeholder="Enter staff name..."
            value={staffName}
            onChange={(e) => setStaffName(e.target.value)}
            style={{ padding: '8px', flex: 1, borderRadius: '6px', border: '1px solid #cbd5e1' }}
          />
          <button
            type="submit"
            style={{ padding: '8px 16px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
          >
            Login
          </button>
        </form>
      </div>
    );
  }

  // Add New Drink Handler
  const handleAddDrink = (e) => {
    e.preventDefault();
    if (!newItem.name.trim() || !newItem.price) return;

    dispatch(
      addMenuItem({
        id: newItem.name.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now(),
        name: newItem.name.trim(),
        category: newItem.category,
        price: Number(newItem.price),
        desc: newItem.desc.trim() || 'Freshly prepared cafe specialty.',
      })
    );

    setNewItem({ name: '', category: 'hot', price: '', desc: '' });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h2 style={{ margin: 0 }}>🛡️ Admin Menu Manager (Hi, {name})</h2>
        <button
          onClick={() => dispatch(logoutAdmin())}
          style={{ padding: '6px 12px', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
        >
          Logout
        </button>
      </div>

      {/* Add Item Form */}
      <form
        onSubmit={handleAddDrink}
        style={{ display: 'grid', gap: '10px', padding: '14px', backgroundColor: '#f1f5f9', borderRadius: '8px', marginBottom: '20px' }}
      >
        <strong>➕ Add New Item to Live Menu</strong>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Item Name (e.g. Hazelnut Latte)"
            value={newItem.name}
            onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
            style={{ flex: 2, padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          />
          <select
            value={newItem.category}
            onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
            style={{ flex: 1, padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          >
            <option value="hot">Hot</option>
            <option value="cold">Cold</option>
            <option value="bakery">Bakery</option>
          </select>
          <input
            type="number"
            placeholder="Price (₹)"
            value={newItem.price}
            onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
            style={{ flex: 1, padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          />
        </div>
        <input
          type="text"
          placeholder="Short description..."
          value={newItem.desc}
          onChange={(e) => setNewItem({ ...newItem, desc: e.target.value })}
          style={{ padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        />
        <button
          type="submit"
          style={{ padding: '10px', backgroundColor: '#16a34a', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}
        >
          Add to Menu
        </button>
      </form>

      {/* Existing Menu Items with Delete */}
      <h3>Current Menu Items ({menuItems.length})</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {menuItems.map((item) => (
          <li
            key={item.id}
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
            <span><strong>{item.name}</strong> ({item.category}) — ₹{item.price}</span>
            <button
              onClick={() => dispatch(deleteMenuItem(item.id))}
              style={{ color: '#ef4444', border: 'none', background: 'none', cursor: 'pointer', fontWeight: 'bold' }}
            >
              Delete ✖
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

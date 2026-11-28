import { useState, useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { loginAdmin, logoutAdmin } from '../store/userSlice';
import { addMenuItem, deleteMenuItem } from '../store/menuSlice';
import { API_URL } from '../config';

export default function Admin() {
  const { isAdmin, name } = useSelector((state) => state.user);
  const menuItems = useSelector((state) => state.menu.items);
  const dispatch = useDispatch();

  const [staffName, setStaffName] = useState('');
  const [newItem, setNewItem] = useState({ name: '', category: 'hot', price: '', desc: '' });
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  const fetchOrders = useCallback(async () => {
    try {
      setLoadingOrders(true);
      const res = await fetch(`${API_URL}/api/orders`);
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error('Error fetching orders:', err);
    } finally {
      setLoadingOrders(false);
    }
  }, []);

  useEffect(() => {
    if (!isAdmin) return;
    fetchOrders();
    // Auto-check for new customer orders every 10 seconds
    const timer = setInterval(fetchOrders, 10000);
    return () => clearInterval(timer);
  }, [isAdmin, fetchOrders]);

  const handleStatusChange = async (id, status) => {
    try {
      const res = await fetch(`${API_URL}/api/orders/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      const updated = await res.json();
      setOrders((prev) => prev.map((o) => (o._id === id ? updated : o)));
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  if (!isAdmin) {
    return (
      <div style={{ padding: '20px', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '10px' }}>
        <h2>🔑 Cafe Owner / Staff Login</h2>
        <p style={{ color: '#475569' }}>Log in to view incoming customer orders and manage the live menu.</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (staffName.trim()) dispatch(loginAdmin(staffName.trim()));
          }}
          style={{ display: 'flex', gap: '10px' }}
        >
          <input
            type="text"
            placeholder="Enter owner/staff name..."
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
        <h2 style={{ margin: 0 }}>🛡️ Owner Dashboard (Hi, {name})</h2>
        <button
          onClick={() => dispatch(logoutAdmin())}
          style={{ padding: '6px 12px', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
        >
          Logout
        </button>
      </div>

      {/* Live Customer Orders Section */}
      <div style={{ padding: '16px', backgroundColor: '#eff6ff', border: '1px solid #93c5fd', borderRadius: '10px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <h3 style={{ margin: 0 }}>📦 Incoming Customer Orders ({orders.length})</h3>
          <button
            onClick={fetchOrders}
            style={{ padding: '6px 12px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
          >
            {loadingOrders ? 'Refreshing...' : '🔄 Refresh Orders'}
          </button>
        </div>

        {orders.length === 0 ? (
          <p style={{ color: '#475569', margin: 0 }}>No customer orders yet. Place a test order from Checkout!</p>
        ) : (
          <div style={{ display: 'grid', gap: '12px' }}>
            {orders.map((order) => (
              <div
                key={order._id}
                style={{
                  padding: '12px',
                  backgroundColor: 'white',
                  border: '1px solid #cbd5e1',
                  borderRadius: '8px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <strong>#{order.orderId} — {order.customerName} ({order.phone})</strong>
                  <span style={{ fontWeight: 'bold', color: '#16a34a' }}>₹{order.finalTotal}</span>
                </div>
                <div style={{ fontSize: '14px', color: '#475569', marginBottom: '6px' }}>
                  📍 {order.address}
                </div>
                <div style={{ fontSize: '14px', marginBottom: '10px' }}>
                  <strong>Items:</strong> {order.items.map((i) => i.name).join(', ')}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span>Status: <strong>{order.status}</strong></span>
                  <button
                    onClick={() => handleStatusChange(order._id, 'Preparing')}
                    style={{ padding: '4px 10px', backgroundColor: '#f59e0b', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                  >
                    👨‍🍳 Preparing
                  </button>
                  <button
                    onClick={() => handleStatusChange(order._id, 'Delivered')}
                    style={{ padding: '4px 10px', backgroundColor: '#16a34a', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                  >
                    ✅ Delivered
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Item Form */}
      <form
        onSubmit={handleAddDrink}
        style={{ display: 'grid', gap: '10px', padding: '14px', backgroundColor: '#f1f5f9', borderRadius: '8px', marginBottom: '20px' }}
      >
        <strong>➕ Add New Item to Menu</strong>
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

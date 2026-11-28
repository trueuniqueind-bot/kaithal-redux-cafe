import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import ErrorBoundary from './components/ErrorBoundary';
import Home from './pages/Home';
import Menu from './pages/Menu';
import ItemDetail from './pages/ItemDetail';
import Checkout from './pages/Checkout';

// Unit 7: Lazy-load Admin Dashboard chunk only when visited
const Admin = lazy(() => import('./pages/Admin'));

function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '30px' }}>
      <h2>404 — Page Not Found ❌</h2>
      <Link to="/">Return to Cafe Home</Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '750px', margin: '0 auto' }}>
        <Navbar />

        <ErrorBoundary>
          <Suspense fallback={<p style={{ color: '#2563eb', fontWeight: 'bold' }}>⏳ Loading page...</p>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/menu/:itemId" element={<ItemDetail />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </div>
    </BrowserRouter>
  );
}

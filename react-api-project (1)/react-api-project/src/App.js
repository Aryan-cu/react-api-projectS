import React, { useState, useEffect } from 'react';
import ProductCard from './Components/ProductCard';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [categories, setCategories] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('https://fakestoreapi.com/products');
      if (!res.ok) throw new Error('Failed to fetch products');
      const data = await res.json();
      setProducts(data);
      setFiltered(data);
      const cats = ['all', ...new Set(data.map(p => p.category))];
      setCategories(cats);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    let result = products;
    if (category !== 'all') {
      result = result.filter(p => p.category === category);
    }
    if (search.trim()) {
      result = result.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }
    setFiltered(result);
    setCurrentPage(1);
  }, [search, category, products]);

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <header className="header">
        <div className="header-inner">
          <div>
            <h1 className="app-title">🛍️ ShopView</h1>
            <p className="app-subtitle">Product Explorer — Powered by FakeStore API</p>
          </div>
          <button className="dark-toggle" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </header>

      <main className="main">
        <div className="controls">
          <input
            type="text"
            className="search-bar"
            placeholder="🔍 Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <div className="control-row">
            <div className="category-filters">
              {categories.map(cat => (
                <button
                  key={cat}
                  className={`cat-btn ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <button className="refresh-btn" onClick={fetchProducts}>
              🔄 Refresh
            </button>
          </div>
        </div>

        {/* Conditional Rendering */}
        {loading && (
          <div className="status-box">
            <div className="spinner"></div>
            <p>Loading products...</p>
          </div>
        )}

        {error && !loading && (
          <div className="status-box error-box">
            <p>⚠️ Error: {error}</p>
            <button className="refresh-btn" onClick={fetchProducts}>Try Again</button>
          </div>
        )}

        {!loading && !error && (
          <>
            <p className="result-count">
              Showing {paginated.length} of {filtered.length} products
            </p>
            <div className="grid">
              {paginated.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="pagination">
                <button
                  className="page-btn"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(p => p - 1)}
                >
                  ← Prev
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                  <button
                    key={n}
                    className={`page-btn ${currentPage === n ? 'active' : ''}`}
                    onClick={() => setCurrentPage(n)}
                  >
                    {n}
                  </button>
                ))}
                <button
                  className="page-btn"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(p => p + 1)}
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </main>

      <footer className="footer">
        <p>Built with React.js · Data from FakeStore API</p>
      </footer>
    </div>
  );
}

export default App;

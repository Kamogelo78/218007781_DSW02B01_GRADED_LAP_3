import { useState, useEffect } from "react";
import { Search, X, AlertTriangle, RotateCcw, Cog } from "lucide-react";
import "./ProductCatalog.css";

const API_URL = "https://fakestoreapi.com/products";

export default function ProductCatalog() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    setLoading(true);
    setError(false);
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Bad response");
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  };

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    const term = query.trim().toLowerCase();
    if (term === "") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(
        products.filter((p) => p.title.toLowerCase().includes(term))
      );
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
    setFilteredProducts(products);
  };

  const sku = (id) => `SKU-${String(id).padStart(4, "0")}`;

  return (
    <div className="ic-root">
      <header className="ic-header">
        <p className="ic-eyebrow">Est. 2026</p>
        <h1 className="ic-title">
          ROCKET<span>LIGHT</span>
        </h1>
        <p className="ic-sub"> FULL INVENTORY CATALOG — SEARCH </p>
      </header>

      <div className="ic-search-wrap">
        <div className="ic-search-plate">
          <Search size={18} className="ic-search-icon" />
          <input
            type="text"
            placeholder="Search by name..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
          {searchQuery && (
            <button className="ic-clear-btn" onClick={clearSearch} aria-label="Clear search">
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="ic-status-bar">
        {!loading && !error && (
          <span>
            {filteredProducts.length} of {products.length} items on the shelf
          </span>
        )}
      </div>

      <div className="ic-content">
        {loading && (
          <div className="ic-loading">
            <Cog size={30} className="ic-spin" />
            <p>Loading inventory...</p>
          </div>
        )}

        {!loading && error && (
          <div className="ic-error">
            <AlertTriangle size={30} className="ic-error-icon" />
            <h3>Requisition Failed</h3>
            <p>Could not pull inventory from supply command. Check the line and try again.</p>
            <button className="ic-retry-btn" onClick={fetchProducts}>
              <RotateCcw size={13} /> Retry Fetch
            </button>
          </div>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <div className="ic-empty">
            <p>No Results found in inventory for "{searchQuery}"</p>
          </div>
        )}

        {!loading && !error && filteredProducts.length > 0 && (
          <div className="ic-grid">
            {filteredProducts.map((p) => (
              <div className="ic-card" key={p.id}>
                <span className="ic-rivet tl" />
                <span className="ic-rivet tr" />
                <span className="ic-rivet bl" />
                <span className="ic-rivet br" />
                <div className="ic-card-img-wrap">
                  <span className="ic-category-tag">{p.category}</span>
                  <img src={p.image} alt={p.title} />
                </div>
                <div className="ic-card-body">
                  <div className="ic-card-title">{p.title}</div>
                  <div className="ic-card-sku">{sku(p.id)}</div>
                  <div className="ic-card-footer">
                    <span className="ic-price">{p.price.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <footer className="ic-footer">
        <span>RocketLight</span>
        <span>Inventory</span>
      </footer>
    </div>
  );
}

import React, { useState, useEffect, useCallback } from 'react';
import { searchOrders } from '../services/api';
import { useDebounce } from '../hooks/useDebounce'; // We will create this custom hook next

const ClothingStore = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Debounce the search term to avoid excessive API calls
  const debouncedSearchTerm = useDebounce(searchTerm, 500); // 500ms delay

  const performSearch = useCallback(async () => {
    if (debouncedSearchTerm) {
      setLoading(true);
      const searchResults = await searchOrders(debouncedSearchTerm);
      setResults(searchResults);
      setLoading(false);
    } else {
      setResults([]); // Clear results if search is empty
    }
  }, [debouncedSearchTerm]);

  // useEffect hook to trigger the search when the debounced term changes
  useEffect(() => {
    performSearch();
  }, [performSearch]);

  return (
    <div style={styles.container}>
      <div style={styles.searchContainer}>
        <h1 style={styles.header}>Clothing Store</h1>
        <input
          type="text"
          placeholder="Search for products, customers, categories..."
          style={styles.searchInput}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading && <p style={styles.loadingText}>Searching...</p>}

      <div style={styles.resultsGrid}>
        {results.map((hit) => (
          <div key={hit.id} style={styles.card}>
            <h3 style={styles.cardHeader}>Order ID: {hit.source.order_id}</h3>
            <p><strong>Customer:</strong> {hit.source.customer_full_name}</p>
            <div style={styles.productsSection}>
              <strong>Products:</strong>
              {hit.source.products.map(product => (
                <div key={product._id} style={styles.productItem}>
                  <span>{product.product_name}</span>
                  <span style={styles.badge}>${product.price.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- STYLES ---
const styles = {
    container: { padding: '20px' },
    searchContainer: { textAlign: 'center', marginBottom: '40px' },
    header: { color: '#333' },
    searchInput: { width: '50%', padding: '12px', fontSize: '1.1em', borderRadius: '5px', border: '1px solid #ccc' },
    loadingText: { textAlign: 'center', fontSize: '1.2em', color: '#555' },
    resultsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' },
    card: { backgroundColor: '#ffffff', borderRadius: '8px', padding: '20px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' },
    cardHeader: { marginTop: 0, borderBottom: '1px solid #eee', paddingBottom: '10px' },
    productsSection: { marginTop: '15px' },
    productItem: { display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f0f0f0' },
    badge: { backgroundColor: '#e0e7ff', color: '#4f46e5', padding: '5px 10px', borderRadius: '12px', fontSize: '0.9em' }
};

export default ClothingStore;

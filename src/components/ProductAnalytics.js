import React, { useState, useEffect } from 'react';
import { getProductAnalytics } from '../services/api';

const ProductAnalytics = () => {
  // State to hold our data, loading status, and active filters
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({}); // NEW: State to hold filters

  // useEffect hook will now re-run whenever the 'filters' state changes
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      // Pass the current filters to the API call
      const data = await getProductAnalytics(filters);
      setAnalyticsData(data);
      setLoading(false);
    };

    fetchData();
  }, [filters]); // Dependency array now includes 'filters'

  // --- NEW: Handler functions for filtering ---
  const handleCategoryClick = (category) => {
    setFilters({ category: category });
  };

  const clearFilters = () => {
    setFilters({});
  };


  // Display a loading message while fetching data
  if (loading) {
    return <div style={styles.container}><h2>Loading Analytics...</h2></div>;
  }

  // Display an error or empty message if data is not available
  if (!analyticsData || !analyticsData.top_selling_products) {
    return <div style={styles.container}><h2>Could not load analytics data.</h2></div>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Product Intelligence Analyzer</h1>
      
      {/* NEW: Display current filter and a clear button */}
      {filters.category && (
        <div style={styles.filterBar}>
          <span>Filtering by Category: <strong>{filters.category}</strong></span>
          <button onClick={clearFilters} style={styles.clearButton}>Clear Filter</button>
        </div>
      )}

      <div style={styles.dashboardGrid}>
        <div style={styles.card}>
          <h2 style={styles.cardHeader}>Top 10 Selling Products</h2>
          {analyticsData.top_selling_products.buckets.length > 0 ? (
            <ol style={styles.list}>
              {analyticsData.top_selling_products.buckets.map((item) => (
                <li key={item.key} style={styles.listItem}>
                  <span>{item.key}</span>
                  <span style={styles.badge}>{item.doc_count} units</span>
                </li>
              ))}
            </ol>
          ) : (
            <p>No products found for this filter.</p>
          )}
        </div>
        <div style={styles.card}>
          <h2 style={styles.cardHeader}>Sales by Category</h2>
          <ul style={styles.list}>
            {analyticsData.sales_by_category.buckets.map((item) => (
              <li 
                key={item.key} 
                style={styles.clickableListItem} // MODIFIED: Style for clickable items
                onClick={() => handleCategoryClick(item.key)} // MODIFIED: Added onClick handler
              >
                <span>{item.key}</span>
                <span style={styles.badge}>${item.total_sales.value.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

// --- STYLES (Updated with new styles) ---
const styles = {
    container: { fontFamily: 'Arial, sans-serif', padding: '20px', backgroundColor: '#f4f6f8', minHeight: '100vh' },
    header: { textAlign: 'center', color: '#333', marginBottom: '20px' },
    filterBar: { textAlign: 'center', marginBottom: '20px', fontSize: '1.1em', color: '#555' },
    clearButton: { marginLeft: '15px', padding: '5px 10px', border: '1px solid #ccc', borderRadius: '5px', cursor: 'pointer', backgroundColor: '#fff' },
    dashboardGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', maxWidth: '1200px', margin: '0 auto' },
    card: { backgroundColor: '#ffffff', borderRadius: '8px', padding: '20px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' },
    cardHeader: { marginTop: 0, borderBottom: '1px solid #eee', paddingBottom: '10px', color: '#555' },
    list: { listStyle: 'none', padding: 0 },
    listItem: { display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f0f0f0' },
    clickableListItem: { display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #f0f0f0', borderRadius: '5px', cursor: 'pointer', transition: 'background-color 0.2s' },
    badge: { backgroundColor: '#e0e7ff', color: '#4f46e5', padding: '5px 10px', borderRadius: '12px', fontSize: '0.9em', whiteSpace: 'nowrap' }
};

// Add a hover effect for clickable list items using a dynamic style element
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = `.clickable:hover { background-color: #f9fafb; }`;
document.head.appendChild(styleSheet);
// A bit of a hack for inline styles, but for this component it's clean.
// We can apply the class name now.
styles.clickableListItem.className = 'clickable';


export default ProductAnalytics;

import React, { useState } from 'react';
import { searchByLocation } from '../services/api';

const GeoStore = () => {
  const [city, setCity] = useState('cairo');
  const [distance, setDistance] = useState('5000');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const searchResults = await searchByLocation(city, `${distance}km`);
    
    if (searchResults.error) {
        setError(searchResults.error);
        setResults([]);
    } else {
        setResults(searchResults);
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.searchContainer}>
        <h1 style={styles.header}>Geo Store</h1>
        <p style={styles.subHeader}>Find the 10 nearest sales to a city</p>
        <form onSubmit={handleSearch} style={styles.form}>
          <input
            type="text"
            placeholder="Enter city name (e.g., cairo, london)"
            style={styles.input}
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <input
            type="number"
            placeholder="Distance in km"
            style={styles.input}
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
          />
          <button type="submit" style={styles.searchButton} disabled={loading}>
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>
      </div>

      {error && <p style={styles.errorText}>{error}</p>}

      <div style={styles.resultsGrid}>
        {results.map((hit) => (
          <div key={hit._id} style={styles.card}>
             <div style={styles.cardHeader}>
                <span>Order ID: {hit._source.order_id}</span>
                <span style={styles.distanceBadge}>{hit.distance_km.toFixed(2)} km away</span>
            </div>
            <p><strong>Customer:</strong> {hit._source.customer_full_name}</p>
            <p><strong>Location:</strong> {hit._source.geoip.city_name || 'N/A'}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
    container: { padding: '20px' },
    searchContainer: { textAlign: 'center', marginBottom: '40px' },
    header: { color: '#333' },
    subHeader: { color: '#666', marginTop: '-10px' },
    form: { display: 'flex', justifyContent: 'center', gap: '10px', alignItems: 'center' },
    input: { padding: '10px', fontSize: '1em', borderRadius: '5px', border: '1px solid #ccc', width: '250px' },
    searchButton: { padding: '10px 20px', fontSize: '1em', borderRadius: '5px', border: 'none', backgroundColor: '#4f46e5', color: '#fff', cursor: 'pointer' },
    errorText: { textAlign: 'center', color: 'red', fontSize: '1.1em' },
    resultsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' },
    card: { backgroundColor: '#ffffff', borderRadius: '8px', padding: '20px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' },
    cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 0, borderBottom: '1px solid #eee', paddingBottom: '10px', fontWeight: 'bold' },
    distanceBadge: { backgroundColor: '#d1fae5', color: '#065f46', padding: '5px 10px', borderRadius: '12px', fontSize: '0.9em' }
};

export default GeoStore;

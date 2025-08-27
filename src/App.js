import React, { useState } from 'react';
import ClothingStore from './components/ClothingStore';
// We will create GeoStore in the next step
import GeoStore from './components/GeoStore'; 

const App = () => {
  const [activePage, setActivePage] = useState('clothing'); // 'clothing' or 'geo'

  return (
    <div style={styles.appContainer}>
      <nav style={styles.nav}>
        <button 
          style={activePage === 'clothing' ? styles.activeButton : styles.button}
          onClick={() => setActivePage('clothing')}
        >
          Clothing Store
        </button>
        <button 
          style={activePage === 'geo' ? styles.activeButton : styles.button}
          onClick={() => setActivePage('geo')} // We'll enable this later
        >
          Geo Store
        </button>
      </nav>

      <main>
        {activePage === 'clothing' && <ClothingStore />}
        {activePage === 'geo' && <GeoStore />}
      </main>
    </div>
  );
};

const styles = {
  appContainer: { fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f6f8', minHeight: '100vh' },
  nav: { display: 'flex', justifyContent: 'center', padding: '20px', backgroundColor: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
  button: { fontSize: '1em', padding: '10px 20px', margin: '0 10px', border: '1px solid #ccc', borderRadius: '5px', backgroundColor: '#fff', cursor: 'pointer' },
  activeButton: { fontSize: '1em', padding: '10px 20px', margin: '0 10px', border: '1px solid #4f46e5', borderRadius: '5px', backgroundColor: '#e0e7ff', color: '#4f46e5', cursor: 'pointer' }
};

export default App;

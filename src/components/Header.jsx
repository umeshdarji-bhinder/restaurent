import React from 'react';

const Header = ({ onNavigate, onLogout, onGenerateKOT }) => {
  return (
    <header style={styles.header}>
      <div style={styles.logo}>🍽️ MyRestaurant</div>
      <nav style={styles.nav}>
        <button onClick={() => onNavigate('home')} style={styles.linkBtn}>
          Home
        </button>
        <button onClick={() => onNavigate('add')} style={styles.linkBtn}>
          Add Item
        </button>
        <button onClick={() => onNavigate('list')} style={styles.linkBtn}>
          Item List
        </button>
        <button onClick={() => onNavigate('pos')} style={styles.linkBtn}>
          POS
        </button>
        <button onClick={onGenerateKOT} style={styles.linkBtn}>
          Generate KOT
        </button>
        <button onClick={onLogout} style={styles.logoutBtn}>
          Logout
        </button>
      </nav>
    </header>
  );
};

const styles = {
  header: {
    width: '100%',
    boxSizing: 'border-box',
    backgroundColor: '#004080',
    color: 'white',
    padding: '10px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    overflowX: 'hidden',
  },
  logo: {
    fontWeight: 'bold',
    fontSize: '20px',
  },
  nav: {
    display: 'flex',
    gap: '15px',
    alignItems: 'center',
  },
  linkBtn: {
    background: 'none',
    border: 'none',
    color: 'white',
    fontWeight: '500',
    cursor: 'pointer',
    padding: 0,
    fontSize: '16px',
  },
  logoutBtn: {
    backgroundColor: '#ff4d4d',
    border: 'none',
    color: 'white',
    padding: '6px 12px',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};

export default Header;


import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTableCart } from '../context/TableCartContext';

const POSComponent = ({ allItems, onGenerateKOT }) => {
  const navigate = useNavigate();
  const { selectedTable, tableCarts, addToCart, removeFromCart } = useTableCart();

  const selectedItems = selectedTable ? tableCarts[selectedTable] || [] : [];

  const itemsWithQuantity = allItems.map(item => {
    const selected = selectedItems.find(i => i._id === item._id);
    return { ...item, quantity: selected ? selected.quantity : 0 };
  });

  const selectedItemsFiltered = itemsWithQuantity.filter(item => item.quantity > 0);

  const handleGenerateKOTClick = () => {
    if (!selectedTable) {
      alert("Please select a table before generating KOT.");
      return;
    }
    onGenerateKOT(selectedItemsFiltered, selectedTable);
  };

  return (
    <div style={styles.container}>
      {/* LEFT: Food Display */}
      <div style={styles.leftPanel}>
        {/* Banner */}
        <div style={styles.banner}>
          <h1 style={styles.bannerTitle}>Healthy Food is the key to your good mood</h1>
          <p style={styles.bannerSubtitle}>For all biryani lovers get ₹13 off all Biryani based meals.</p>
          <button style={styles.bannerBtn}>🍛 Order Food</button>
        </div>

        {/* Categories */}
        <h3 style={styles.sectionTitle}>EXPLORE OUR BEST MENU</h3>
        <div style={styles.categoryRow}>
          {['Pizza', 'Burger', 'Pasta', 'Salad', 'Indian', 'Drinks', 'Ice-cream', 'Chicken'].map((cat, i) => (
            <div
              key={i}
              onClick={() => navigate(`/pos/category/${cat}`)}
              style={styles.categoryBox}
            >
              <span style={{ fontSize: '20px' }}>
                {cat === 'Pizza' ? '🍕' :
                  cat === 'Burger' ? '🍔' :
                    cat === 'Pasta' ? '🍝' :
                      cat === 'Salad' ? '🥗' :
                        cat === 'Indian' ? '🍛' :
                          cat === 'Drinks' ? '🥤' :
                            cat === 'Ice-cream' ? '🍨' :
                              cat === 'Chicken' ? '🍗' : '🍽️'}
              </span>
              {cat}
            </div>
          ))}
        </div>

        {/* Item Cards */}
        <div style={styles.itemsGrid}>
          {itemsWithQuantity.map((item) => (
            <div key={item._id} style={styles.itemCard}>
              {item.tag && (
                <div style={{
                  ...styles.tag,
                  backgroundColor: item.tag === 'Best Seller' ? '#f43f5e' : '#8b5cf6',
                }}>
                  {item.tag}
                </div>
              )}
              {item.image && (
                <img
                  src={`http://localhost:4000${item.image}`}
                  alt={item.name}
                  style={styles.itemImage}
                />
              )}
              <h4 style={styles.itemName}>{item.name}</h4>
              <p style={styles.itemDesc}>Delicious and Spicy</p>
              <div style={styles.itemPrice}>
                <span style={styles.strike}>₹{item.price + 20}</span>
                <span style={styles.bold}>₹{item.price}</span>
              </div>
              <div style={styles.itemActions}>
                <button onClick={() => addToCart(item)} style={styles.cartBtn}>🛒</button>
                <button style={styles.likeBtn}>❤️</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT: Cart */}
      <div style={styles.rightPanel}>
        <h3 style={styles.cartTitle}>Total Items ({selectedItemsFiltered.length.toString().padStart(2, '0')})</h3>

        {selectedItemsFiltered.length === 0 ? (
          <p style={styles.emptyText}>No items added</p>
        ) : (
          selectedItemsFiltered.map(item => (
            <div key={item._id} style={styles.cartItem}>
              {item.image && (
                <img
                  src={`http://localhost:4000${item.image}`}
                  alt={item.name}
                  style={styles.cartImage}
                />
              )}
              <div style={{ flexGrow: 1 }}>
                <h4 style={styles.cartName}>{item.name}</h4>
                <p style={styles.cartInfo}>Qty: {item.quantity}</p>
                <p style={styles.cartInfo}>₹{item.price} x {item.quantity}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 'bold' }}>₹{item.quantity * item.price}</div>
                <div style={styles.qtyRow}>
                  <button onClick={() => removeFromCart(item)} style={styles.qtyBtn}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => addToCart(item)} style={styles.qtyBtn}>+</button>
                </div>
              </div>
            </div>
          ))
        )}

        {selectedItemsFiltered.length > 0 && (
          <div style={{ marginTop: '30px' }}>
            <button
              onClick={handleGenerateKOTClick}
              style={styles.kotBtn}
            >
              ➕ Generate KOT
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// Inline Styles
const styles = {
  container: {
    display: 'flex',
    flexWrap: 'nowrap',
    height: '100vh',
    backgroundColor: '#f9fafb',
    fontFamily: 'sans-serif',
  },
  leftPanel: {
    width: '70%',
    padding: '20px 30px',
    overflowY: 'auto',
  },
  banner: {
    background: 'url(https://images.unsplash.com/photo-1600891964599-f61ba0e24092)',
    backgroundSize: 'cover',
    borderRadius: '12px',
    color: 'white',
    padding: '40px 30px',
    marginBottom: '30px',
    minHeight: '220px',
  },
  bannerTitle: {
    fontSize: '32px',
    fontWeight: 'bold',
    marginBottom: '10px',
  },
  bannerSubtitle: {
    fontSize: '16px',
    marginBottom: '20px',
  },
  bannerBtn: {
    background: '#fff',
    color: '#333',
    padding: '10px 20px',
    borderRadius: '8px',
    fontWeight: 'bold',
    border: 'none',
    cursor: 'pointer',
  },
  sectionTitle: {
    marginBottom: '10px',
    color: '#555',
    fontSize: '18px',
  },
  categoryRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    marginBottom: '20px',
  },
  categoryBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#fff',
    padding: '10px 16px',
    borderRadius: '8px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '14px',
  },
  itemsGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
  },
  itemCard: {
    width: '180px',
    backgroundColor: '#fff',
    padding: '12px',
    borderRadius: '10px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    position: 'relative',
  },
  itemImage: {
    width: '100%',
    height: '100px',
    objectFit: 'cover',
    borderRadius: '8px',
    marginBottom: '10px',
  },
  itemName: {
    fontSize: '1rem',
    margin: '4px 0 2px',
  },
  itemDesc: {
    fontSize: '12px',
    color: '#999',
    marginBottom: '4px',
  },
  itemPrice: {
    fontSize: '13px',
    color: '#888',
    marginBottom: '6px',
  },
  strike: {
    textDecoration: 'line-through',
    marginRight: '6px',
  },
  bold: {
    fontWeight: 'bold',
    color: '#000',
  },
  itemActions: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cartBtn: {
    backgroundColor: '#5d55fa',
    color: '#fff',
    border: 'none',
    padding: '6px 10px',
    borderRadius: '6px',
    fontSize: '14px',
    cursor: 'pointer',
  },
  likeBtn: {
    backgroundColor: '#fef2f2',
    border: '1px solid #fca5a5',
    color: '#ef4444',
    borderRadius: '6px',
    padding: '6px',
    fontSize: '14px',
    cursor: 'pointer',
  },
  tag: {
    position: 'absolute',
    top: '10px',
    right: '-5px',
    color: '#fff',
    fontSize: '11px',
    fontWeight: 'bold',
    padding: '2px 6px',
    borderRadius: '4px 0 0 4px',
    zIndex: 1,
  },
  rightPanel: {
    width: '30%',
    backgroundColor: '#fff',
    padding: '20px',
    overflowY: 'auto',
    borderLeft: '1px solid #eee',
  },
  cartTitle: {
    fontSize: '16px',
    marginBottom: '10px',
    color: '#555',
  },
  emptyText: {
    fontSize: '14px',
    color: '#aaa',
  },
  cartItem: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
    padding: '12px',
    borderRadius: '12px',
    backgroundColor: '#f9fafb',
    marginBottom: '14px',
    border: '1px solid #f0f0f0',
    boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
  },
  cartImage: {
    width: '60px',
    height: '60px',
    objectFit: 'cover',
    borderRadius: '8px',
    flexShrink: 0,
  },
  cartName: {
    margin: 0,
    fontSize: '15px',
  },
  cartInfo: {
    fontSize: '12px',
    margin: '2px 0',
    color: '#777',
  },
  qtyRow: {
    marginTop: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  qtyBtn: {
    padding: '4px 8px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    cursor: 'pointer',
  },
  kotBtn: {
    background: '#5d55fa',
    color: '#fff',
    padding: '14px 26px',
    border: 'none',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    width: '100%',
  },
};

export default POSComponent;


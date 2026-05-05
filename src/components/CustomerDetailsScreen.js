import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import './CustomerDetailsScreen.css';

const CustomerDetailsScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const selectedItemsInit = location?.state?.selectedItems || [];
  const prefilledTableNumber = location?.state?.tableNumber || '';

  const [name, setName] = useState('');
  const [tableNumber, setTableNumber] = useState(prefilledTableNumber);
  const [phone, setPhone] = useState('');
  const [selectedItems, setSelectedItems] = useState(selectedItemsInit);
  const [menuOpen, setMenuOpen] = useState(null);
  const [allItems, setAllItems] = useState([]);
  const [showAddItemsPanel, setShowAddItemsPanel] = useState(false);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await axios.get('http://localhost:4000/api/items');
        setAllItems(res.data);
      } catch (error) {
        console.error("Failed to fetch menu items:", error);
      }
    };
    fetchItems();
  }, []);

  const handleRemoveItem = (itemId) => {
    const updatedItems = selectedItems.filter(item => item._id !== itemId);
    setSelectedItems(updatedItems);
  };

  const handleAddItem = (itemToAdd) => {
    const exists = selectedItems.find(item => item._id === itemToAdd._id);
    if (exists) {
      const updatedItems = selectedItems.map(item =>
        item._id === itemToAdd._id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setSelectedItems(updatedItems);
    } else {
      setSelectedItems([...selectedItems, { ...itemToAdd, quantity: 1 }]);
    }
  };

  const toggleMenu = (itemId) => {
    setMenuOpen(menuOpen === itemId ? null : itemId);
  };

  const handleContinue = async () => {
    if (!name || !tableNumber) {
      alert("Please fill required fields (Name and Table No)");
      return;
    }

    const kotData = {
      tableNumber,
      customerName: name,
      phone,
      items: selectedItems,
      timestamp: new Date().toISOString(),
    };

    try {
      await axios.post('http://localhost:4000/api/kot', kotData);
      setSelectedItems([]);
      navigate('/kot-print', { state: { ...kotData } });
    } catch (err) {
      console.error('Error saving KOT:', err);
      alert('Failed to save KOT data');
    }
  };

  const handleClose = () => {
    navigate('/home', { state: { clearCart: true } });
  };

  const renderInputLine = (label, value, onChange, type = "text", disabled = false) => (
    <div style={styles.inputLineWrapper}>
      <input
        type={type}
        placeholder={label}
        style={styles.inputLine}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
      />
    </div>
  );

  return (
    <div className="fade-in" style={styles.container}>
      <div className="fade-in-left" style={styles.leftPanel}>
        <div style={styles.formBox}>
          <h2 style={styles.formTitle}>Customer Details</h2>
          {renderInputLine("Name *", name, setName)}
          {renderInputLine("Table No *", tableNumber, setTableNumber, "text")}
          {renderInputLine("Phone Number", phone, setPhone)}

          <div style={styles.buttonRow}>
            <button
              className="button-animate"
              style={{ ...styles.button, backgroundColor: '#007bff' }}
              onClick={handleContinue}
            >
              Generate KOT
            </button>
            <button
              className="button-animate"
              style={{ ...styles.button, backgroundColor: '#6c757d' }}
              onClick={handleClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>

      <div className="fade-in-right" style={styles.rightPanel}>
        <div>
          <button
            className="button-animate"
            style={styles.toggleMenuBtn}
            onClick={() => setShowAddItemsPanel(!showAddItemsPanel)}
          >
            {showAddItemsPanel ? 'Hide Menu' : '➕ Add More Items'}
          </button>

          {showAddItemsPanel && (
            <>
              <h4 style={styles.subHeading}>🍽️ Menu</h4>
              {allItems.map((item) => (
                <div key={item._id} style={styles.menuItem}>
                  <img src={`http://localhost:4000${item.image}`} alt={item.name} style={styles.itemImage} />
                  <div style={styles.itemDetails}>
                    <div>{item.name}</div>
                  </div>
                  <button
                    className="button-animate"
                    style={styles.addBtn}
                    onClick={() => handleAddItem(item)}
                  >
                    Add
                  </button>
                </div>
              ))}
            </>
          )}

          <h3 style={styles.subHeading}>🧾 Selected Items</h3>
          {selectedItems.map((item) => (
            <div key={item._id} style={styles.menuItem}>
              <img src={`http://localhost:4000${item.image}`} alt={item.name} style={styles.itemImage} />
              <div style={styles.itemDetails}>
                <div>{item.name} (x{item.quantity})</div>
              </div>
              <button onClick={() => toggleMenu(item._id)} style={styles.menuButton}>⋮</button>
              {menuOpen === item._id && (
                <div style={styles.dropdown}>
                  <button onClick={() => handleRemoveItem(item._id)}>Remove</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    height: '100vh',
    fontFamily: 'sans-serif'
  },
  leftPanel: {
    width: '40%',
    background: 'linear-gradient(to bottom right, #4e54c8, #8f94fb)',
    color: '#fff',
    padding: '60px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  rightPanel: {
    width: '60%',
    backgroundColor: '#f8f9fa',
    padding: '40px',
    overflowY: 'auto'
  },
  formBox: {
    width: '100%',
    maxWidth: '400px'
  },
  formTitle: {
    fontSize: '26px',
    marginBottom: '20px'
  },
  inputLineWrapper: {
    borderBottom: '2px solid #ccc',
    marginBottom: '20px'
  },
  inputLine: {
    width: '100%',
    border: 'none',
    outline: 'none',
    padding: '10px 0',
    fontSize: '16px',
    background: 'transparent',
    color: '#fff'
  },
  buttonRow: {
    display: 'flex',
    gap: '12px',
    marginTop: '20px'
  },
  button: {
    flex: 1,
    padding: '10px',
    borderRadius: '8px',
    color: '#fff',
    fontWeight: 'bold',
    border: 'none',
    cursor: 'pointer'
  },
  toggleMenuBtn: {
    padding: '10px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    marginBottom: '15px'
  },
  subHeading: {
    fontSize: '18px',
    margin: '20px 0 10px',
    color: '#333'
  },
  menuItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '10px',
    borderBottom: '1px solid #ddd',
    gap: '10px',
    backgroundColor: '#fff',
    borderRadius: '8px',
    marginBottom: '10px',
    position: 'relative'
  },
  itemImage: {
    width: '50px',
    height: '50px',
    objectFit: 'cover',
    borderRadius: '6px'
  },
  itemDetails: {
    flex: 1,
    fontSize: '15px',
    color: '#333'
  },
  addBtn: {
    padding: '6px 12px',
    backgroundColor: '#28a745',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  menuButton: {
    fontSize: '18px',
    background: 'transparent',
    border: 'none',
    color: '#333',
    cursor: 'pointer'
  },
  dropdown: {
    position: 'absolute',
    background: '#fff',
    border: '1px solid #ccc',
    padding: '6px 10px',
    borderRadius: '6px',
    top: '40px',
    right: '10px',
    zIndex: 5,
    boxShadow: '0px 4px 8px rgba(0,0,0,0.1)'
  }
};

export default CustomerDetailsScreen;


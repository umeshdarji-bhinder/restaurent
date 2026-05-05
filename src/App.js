import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import axios from 'axios';

import { useTableCart, TableCartProvider } from './context/TableCartContext';

import LoginSignup from './LoginSignup';
import Header from './components/Header';
import AdItem from './components/AdItem';
import ItemList from './components/ItemList';
import Home from './Pages/Home';
import Invoice from './components/Invoice';
import CustomerDetailsScreen from './components/CustomerDetailsScreen';
import POSComponent from './components/POSComponent';
import TableSelectionScreen from './components/TableSelectionScreen';
import CategoryItemsPage from './components/CategoryItemsPage';
import KotPrintPage from './components/KotPrintPage';
import POSCategoryPage from './components/POSCategoryPage';

const AppContent = () => {
  const navigate = useNavigate();
  const {
    selectedTable,
    cart,
    addToCart,
    removeFromCart,
    clearCart,
  } = useTableCart();

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('isLoggedIn') === 'true';
  });

  const [items, setItems] = useState([]);
  const [activeComponent, setActiveComponent] = useState('home');
  const [invoiceItems, setInvoiceItems] = useState([]);
  const [showInvoice, setShowInvoice] = useState(false);

  useEffect(() => {
    if (isLoggedIn) {
      fetchItemsFromBackend();
    }
  }, [isLoggedIn]);

  const fetchItemsFromBackend = async () => {
    try {
      const res = await axios.get('http://localhost:4000/api/items');
      setItems(res.data);
    } catch (error) {
      console.error('Error fetching items:', error);
    }
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    localStorage.setItem('isLoggedIn', 'true');
    setActiveComponent('home');
    navigate('/home');
  };

  const handleSignup = () => {
    setIsLoggedIn(true);
    localStorage.setItem('isLoggedIn', 'true');
    setActiveComponent('home');
    navigate('/home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('isLoggedIn');
    navigate('/login');
  };

  const handleNavigation = (componentName) => {
    setActiveComponent(componentName);
    navigate('/home');
  };

  const handleAddItem = async (newItem) => {
    try {
      const itemData = {
        name: newItem.name,
        price: Number(newItem.price),
        gst: newItem.gst ? Number(newItem.gst) : 0,
        imageURL: newItem.imageURL || '',
        quantity: 0,
      };

      await axios.post('http://localhost:4000/api/items', itemData);
      await fetchItemsFromBackend();
      setActiveComponent('list');
      navigate('/home');
    } catch (error) {
      console.error('Error adding item:', error);
      alert('Failed to add item. Check console for details.');
    }
  };

  // Use context's addToCart and removeFromCart to update cart properly
  const handleIncreaseQuantity = (item) => {
    addToCart(item);
  };

  const handleDecreaseQuantity = (item) => {
    removeFromCart(item);
  };

  const handleDeleteItem = async (id) => {
    try {
      await axios.delete(`http://localhost:4000/api/items/${id}`);
      await fetchItemsFromBackend();
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  const handleGenerateInvoice = (selectedItems) => {
    if (selectedItems.length === 0) {
      alert('Please select at least one item for Invoice.');
      return;
    }
    setInvoiceItems(selectedItems);
    setShowInvoice(true);
  };

  // UPDATED handleGenerateKOT to receive selectedItems and validate selectedTable
  const handleGenerateKOT = async (selectedItems) => {
    if (!selectedItems || selectedItems.length === 0) {
      alert('Please add at least one item to generate KOT.');
      return;
    }

    if (!selectedTable) {
      alert('Please select a table before generating KOT.');
      return;
    }

    // Optional: reset item quantities on backend, if needed
    for (const item of selectedItems) {
      await axios.put(`http://localhost:4000/api/items/${item._id}`, {
        quantity: 0,
      });
    }

    navigate('/kot-details', { state: { selectedItems, selectedTable } });
    fetchItemsFromBackend();
    clearCart(selectedTable); // Clear cart for selected table
  };

  const handleCloseInvoice = () => {
    setShowInvoice(false);
  };

  return (
    <>
      <Routes>
        <Route path="/" element={isLoggedIn ? <Navigate to="/home" /> : <Navigate to="/login" />} />
        <Route
          path="/login"
          element={
            isLoggedIn ? (
              <Navigate to="/home" />
            ) : (
              <LoginSignup mode="login" onLoginSuccess={handleLogin} />
            )
          }
        />
        <Route
          path="/signup"
          element={
            isLoggedIn ? (
              <Navigate to="/home" />
            ) : (
              <LoginSignup mode="signup" onLoginSuccess={handleSignup} />
            )
          }
        />
        <Route
          path="/home"
          element={
            isLoggedIn ? (
              <>
                <Header
                  onLogout={handleLogout}
                  onNavigate={handleNavigation}
                  onGenerateKOT={() =>
                    handleGenerateKOT(cart)
                  }
                />
                {activeComponent === 'home' && (
                  <Home
                    onNavigate={(target) => {
                      if (target === 'list') {
                        setActiveComponent('list');
                      } else if (target === 'tables') {
                        navigate('/tables');
                      }
                    }}
                  />
                )}
                {activeComponent === 'add' && <AdItem onAddItem={handleAddItem} />}
                {activeComponent === 'list' && (
                  <ItemList
                    items={items}
                    onIncreaseQuantity={(item) => handleIncreaseQuantity(item)}
                    onDecreaseQuantity={(item) => handleDecreaseQuantity(item)}
                    onGenerateInvoice={handleGenerateInvoice}
                    onDeleteItem={handleDeleteItem}
                  />
                )}
                {activeComponent === 'pos' && (
                  <POSComponent
                    allItems={items}
                    selectedItems={cart}
                    onAddToCart={(item) => handleIncreaseQuantity(item)}
                    onRemoveFromCart={(item) => handleDecreaseQuantity(item)}
                    onGenerateKOT={handleGenerateKOT}
                  />
                )}
              </>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/pos"
          element={
            isLoggedIn ? (
              <POSComponent
                allItems={items}
                selectedItems={cart}
                onAddToCart={(item) => handleIncreaseQuantity(item)}
                onRemoveFromCart={(item) => handleDecreaseQuantity(item)}
                onGenerateKOT={handleGenerateKOT}
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/pos/category/:categoryName"
          element={
            isLoggedIn ? (
              <POSCategoryPage
                items={items}
                onAddToCart={(item) => handleIncreaseQuantity(item)}
                onRemoveFromCart={(item) => handleDecreaseQuantity(item)}
                onGenerateKOT={handleGenerateKOT}
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route path="/kot-details" element={isLoggedIn ? <CustomerDetailsScreen /> : <Navigate to="/login" />} />
        <Route path="/kot-print" element={isLoggedIn ? <KotPrintPage /> : <Navigate to="/login" />} />
        <Route path="/tables" element={isLoggedIn ? <TableSelectionScreen /> : <Navigate to="/login" />} />
        <Route
          path="/category/:categoryName"
          element={
            isLoggedIn ? (
              <>
                <Header
                  onLogout={handleLogout}
                  onNavigate={handleNavigation}
                  onGenerateKOT={() =>
                    handleGenerateKOT(cart)
                  }
                />
                <CategoryItemsPage
                  items={items}
                  onDeleteItem={handleDeleteItem}
                  onIncreaseQuantity={(item) => handleIncreaseQuantity(item)}
                  onDecreaseQuantity={(item) => handleDecreaseQuantity(item)}
                  onGenerateInvoice={handleGenerateInvoice}
                />
              </>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route path="*" element={isLoggedIn ? <Navigate to="/home" /> : <Navigate to="/login" />} />
      </Routes>

      {showInvoice && <Invoice selectedItems={invoiceItems} onClose={handleCloseInvoice} />}
    </>
  );
};

const App = () => (
  <TableCartProvider>
    <AppContent />
  </TableCartProvider>
);

export default App;


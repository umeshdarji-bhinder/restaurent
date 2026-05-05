// src/components/POSPage.js
import React, { useState } from 'react';
import axios from 'axios';
import POSComponent from './POSComponent';
import { useNavigate } from 'react-router-dom';

const POSPage = ({ allItems }) => {
  const [selectedItems, setSelectedItems] = useState([]);
  const navigate = useNavigate();

  const onAddToCart = (itemId) => {
    const existing = selectedItems.find(item => item._id === itemId);
    if (existing) {
      setSelectedItems(selectedItems.map(item =>
        item._id === itemId ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      const itemToAdd = allItems.find(item => item._id === itemId);
      if (itemToAdd) {
        setSelectedItems([...selectedItems, { ...itemToAdd, quantity: 1 }]);
      }
    }
  };

  const onRemoveFromCart = (itemId) => {
    const existing = selectedItems.find(item => item._id === itemId);
    if (existing && existing.quantity > 1) {
      setSelectedItems(selectedItems.map(item =>
        item._id === itemId ? { ...item, quantity: item.quantity - 1 } : item
      ));
    } else {
      setSelectedItems(selectedItems.filter(item => item._id !== itemId));
    }
  };

  const onGenerateKOT = async (cartItems) => {
    try {
      const kotData = {
        tableNumber: 'T1', // Replace with actual table number if dynamic
        items: cartItems,
        customerName: 'Walk-in',
        phone: '',
        email: '',
        dob: ''
      };

      const res = await axios.post('/api/kot', kotData);
      console.log('KOT saved:', res.data);

      // Clear the cart
      setSelectedItems([]);

      // Navigate to print screen with billNumber
      navigate(`/kot-print/${res.data.billNumber}`);
    } catch (err) {
      console.error('Failed to generate KOT', err);
    }
  };

  return (
    <POSComponent
      allItems={allItems}
      selectedItems={selectedItems}
      onAddToCart={onAddToCart}
      onRemoveFromCart={onRemoveFromCart}
      onGenerateKOT={onGenerateKOT}
    />
  );
};

export default POSPage;


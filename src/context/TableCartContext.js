import React, { createContext, useContext, useState } from 'react';

const TableCartContext = createContext();

export const TableCartProvider = ({ children }) => {
  const [selectedTable, setSelectedTable] = useState(null);
  const [tableCarts, setTableCarts] = useState({});

  const addToCart = (item) => {
    if (!selectedTable) {
      console.warn('addToCart called but no table selected');
      return;
    }
    console.log(`Adding item "${item.name}" to table "${selectedTable}" cart`);

    setTableCarts((prev) => {
      const currentCart = prev[selectedTable] || [];
      const exists = currentCart.find(i => i._id === item._id);
      let updatedCart;

      if (exists) {
        updatedCart = currentCart.map(i =>
          i._id === item._id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        updatedCart = [...currentCart, { ...item, quantity: 1 }];
      }

      console.log('Updated cart:', updatedCart);

      return {
        ...prev,
        [selectedTable]: updatedCart
      };
    });
  };

  const removeFromCart = (item) => {
    if (!selectedTable) {
      console.warn('removeFromCart called but no table selected');
      return;
    }
    console.log(`Removing item "${item.name}" from table "${selectedTable}" cart`);

    setTableCarts((prev) => {
      const currentCart = prev[selectedTable] || [];
      const updatedCart = currentCart
        .map(i =>
          i._id === item._id ? { ...i, quantity: i.quantity - 1 } : i
        )
        .filter(i => i.quantity > 0);

      console.log('Updated cart after removal:', updatedCart);

      return {
        ...prev,
        [selectedTable]: updatedCart
      };
    });
  };

  return (
    <TableCartContext.Provider value={{
      selectedTable,
      setSelectedTable,
      tableCarts,
      addToCart,
      removeFromCart,
    }}>
      {children}
    </TableCartContext.Provider>
  );
};

export const useTableCart = () => useContext(TableCartContext);


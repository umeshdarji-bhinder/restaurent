import React, { useState } from 'react';
import './ItemSelector.css';

const ItemSelector = ({ products, onSelect }) => {
  const [selected, setSelected] = useState([]);

  const handleToggle = (item) => {
    const exists = selected.find(i => i.id === item.id);
    if (exists) {
      setSelected(selected.filter(i => i.id !== item.id));
    } else {
      setSelected([...selected, { ...item, quantity: 1 }]);
    }
  };

  const handleQuantityChange = (id, qty) => {
    setSelected(selected.map(item =>
      item.id === id ? { ...item, quantity: qty } : item
    ));
  };

  const handleConfirm = () => {
    onSelect(selected);
  };

  return (
    <div className="item-selector">
      <h2 className="selector-title">Select Products 🍕🍔🍟</h2>
      <div className="product-list">
        {products.map(product => (
          <div
            key={product.id}
            className={`product-card ${selected.find(i => i.id === product.id) ? 'selected' : ''}`}
            onClick={() => handleToggle(product)}
          >
            <p>{product.name}</p>
            {selected.find(i => i.id === product.id) && (
              <input
                type="number"
                min="1"
                value={selected.find(i => i.id === product.id).quantity}
                onChange={(e) => handleQuantityChange(product.id, parseInt(e.target.value))}
                className="qty-input"
              />
            )}
          </div>
        ))}
      </div>
      <button className="confirm-btn" onClick={handleConfirm}>✔ Confirm Selection</button>
    </div>
  );
};

export default ItemSelector;


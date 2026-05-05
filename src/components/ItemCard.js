import React from 'react';
import './ItemList.css';
import { useNavigate } from 'react-router-dom';

const categoryIcons = {
  'Starter Course': <span style={{ fontSize: '50px' }}>🍔</span>,
  'Main Course': <span style={{ fontSize: '50px' }}>🍜</span>,
  'Coldrinks': <span style={{ fontSize: '50px' }}>💧</span>,
  'Sweet Desserts': <span style={{ fontSize: '50px' }}>🍰</span>,
};

const categories = ['Starter Course', 'Main Course', 'Coldrinks', 'Sweet Desserts'];

const ItemList = ({ items, onGenerateInvoice, onDeleteItem }) => {
  const navigate = useNavigate();
  const famousItems = ['Perry Perry', 'PopCorn', 'Garline Bread'];
  const filteredItems = items.filter(item => famousItems.includes(item.name));

  return (
    <div className="itemlist-container">
      {/* Category Cards */}
      <div className="category-section">
        {categories.map((cat) => {
          const categoryItems = items.filter(item => item.category === cat);
          const isVeg = categoryItems.some(item => item.veg);
          const isNonVeg = categoryItems.some(item => item.nonVeg);

          return (
            <div
              key={cat}
              className="category-card"
              onClick={() => navigate(`/category/${cat}`)}
            >
              <div>{categoryIcons[cat]}</div>
              <h4>{cat}</h4>
              <div className="veg-nonveg">
                {isVeg && <span className="veg">● Veg</span>}
                {isNonVeg && <span className="nonveg">● Non Veg</span>}
              </div>
            </div>
          );
        })}
      </div>

      {/* Menu Banner */}
      <div className="menu-section">
        <h2 className="menu-title">Menu</h2>
        <p className="menu-subtitle">
          Unique wood fired pizzas or be tempted by our pasta, antipasto, focaccias, salads and Bruschetta dishes.
        </p>

        <div className="pizza-grid">
          {filteredItems.map((item) => {
            let description = item.description;
            if (item.name === 'Perry Perry') {
              description = "Tomato sauce, mozzarella & peri-peri spice";
            } else if (item.name === 'PopCorn') {
              description = "Corn kernels, butter & salt";
            } else if (item.name === 'Garline Bread') {
              description = "Toasted bread, garlic butter & herbs";
            }

            return (
              <div className="pizza-card" key={item._id}>
                <img
                  src={`http://localhost:4000${item.image}`}
                  alt={item.name}
                  className="pizza-img"
                />
                <h3 className="pizza-name">{item.name}</h3>
                <p className="pizza-description">{description}</p>
                <p className="pizza-price">₹{item.price}</p>
                <button className="add-cart-btn">ADD TO CART</button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Invoice Button */}
      <div className="invoice-button-container">
        <button
          onClick={() => {
            const selected = items.filter(i => i.quantity > 0);
            onGenerateInvoice?.(selected);
          }}
          className="invoice-button"
        >
          🧾 Generate Invoice
        </button>
      </div>
    </div>
  );
};

export default ItemList;


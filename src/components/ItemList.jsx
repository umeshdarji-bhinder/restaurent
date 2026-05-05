import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaEye, FaEdit, FaTrash } from 'react-icons/fa';

const categoryIcons = {
  'Starter Course': <span style={{ fontSize: '40px' }}>🥗</span>,
  'Main Course': <span style={{ fontSize: '40px' }}>🍛</span>,
  'Coldrinks': <span style={{ fontSize: '40px' }}>🥤</span>,
  'Sweet Desserts': <span style={{ fontSize: '40px' }}>🧁</span>,
};

const categories = ['Starter Course', 'Main Course', 'Coldrinks', 'Sweet Desserts'];

const ItemList = ({ items, onGenerateInvoice, onDeleteItem }) => {
  const navigate = useNavigate();
  const [startIndex, setStartIndex] = useState(0);
  const featuredItems = items.filter((item) => item.featured);
  const visibleItems = featuredItems.slice(startIndex, startIndex + 4);

  const nextSlide = () => {
    setStartIndex((prev) =>
      prev + 4 < featuredItems.length ? prev + 4 : 0
    );
  };

  const prevSlide = () => {
    setStartIndex((prev) =>
      prev - 4 >= 0 ? prev - 4 : Math.max(0, featuredItems.length - 4)
    );
  };

  return (
    <div
      style={{
        fontFamily: 'Segoe UI',
        color: '#fff',
        backgroundImage: 'url("http://localhost:4000/uploads/gg.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        paddingBottom: 100,
      }}
    >
      {/* CATEGORY OVERLAY */}
      <div
        style={{
          padding: '80px 20px 40px',
          textAlign: 'center',
          backgroundColor: 'rgba(0,0,0,0.4)',
        }}
      >
        <h2 style={{ fontSize: '32px', marginBottom: 10 }}>Catering</h2>
        <p style={{ fontSize: '14px', opacity: 0.8 }}>
          please call at least 24 hours in advance for catering orders
        </p>

        <div
          style={{
            marginTop: 40,
            display: 'flex',
            justifyContent: 'center',
            gap: 20,
            flexWrap: 'wrap',
          }}
        >
          {categories.map((cat) => (
            <div
              key={cat}
              onClick={() => navigate(`/category/${cat}`)}
              style={{
                width: 180,
                background: '#fff',
                color: '#333',
                padding: 20,
                borderRadius: 12,
                cursor: 'pointer',
                transition: '0.3s ease',
                boxShadow: '0 6px 12px rgba(0,0,0,0.2)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1.0)')}
            >
              <div style={{ marginBottom: 10 }}>{categoryIcons[cat]}</div>
              <h4 style={{ fontSize: '16px' }}>{cat}</h4>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURED ITEMS (WITH GLASS EFFECT) */}
      {featuredItems.length > 0 && (
        <div
          style={{
            marginTop: 60,
            padding: '40px 20px',
            background: 'rgba(255, 255, 255, 0.12)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            borderRadius: 20,
            textAlign: 'center',
            marginLeft: 20,
            marginRight: 20,
            boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
          }}
        >
          <h2 style={{ color: '#fff', fontSize: 28, fontWeight: 'bold' }}>STARTERS</h2>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: 30,
              flexWrap: 'wrap',
              marginTop: 30,
            }}
          >
            {visibleItems.map((item) => (
              <div
                key={item._id}
                style={{
                  width: 230,
                  background: '#fff',
                  color: '#333',
                  borderRadius: 12,
                  overflow: 'hidden',
                  boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
                  transition: '0.3s ease',
                  position: 'relative',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              >
                <img
                  src={`http://localhost:4000${item.image || '/uploads/gg.jpg'}`}
                  onError={(e) => {
                    e.target.src = 'http://localhost:4000/uploads/gg.jpg';
                  }}
                  alt={item.name}
                  style={{
                    width: '100%',
                    height: 150,
                    objectFit: 'cover',
                  }}
                />
                <div style={{ padding: 15 }}>
                  <h4 style={{ margin: '5px 0', fontWeight: 600 }}>{item.name}</h4>
                  <p style={{ fontSize: 14, color: '#888', marginBottom: 8 }}>
                    ₹{item.price?.toFixed(2) || '0.00'}
                  </p>
                  <p style={{ fontSize: 13, color: '#777' }}>
                    {item.description?.slice(0, 45) || 'Delicious food item'}
                  </p>
                  <div style={{ marginTop: 8 }}>
                    <FaEye style={{ margin: '0 6px', color: '#00bfff', cursor: 'pointer' }} />
                    <FaEdit style={{ margin: '0 6px', color: 'orange', cursor: 'pointer' }} />
                    <FaTrash
                      style={{ margin: '0 6px', color: 'red', cursor: 'pointer' }}
                      onClick={() => onDeleteItem(item._id)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 30 }}>
            <button
              onClick={prevSlide}
              style={{
                marginRight: 20,
                background: '#fff',
                color: '#ff4e00',
                border: 'none',
                padding: '10px 16px',
                borderRadius: '50%',
                fontSize: 20,
                cursor: 'pointer',
                boxShadow: '0 0 10px rgba(0,0,0,0.2)',
              }}
            >
              {'<'}
            </button>

            <button
              onClick={nextSlide}
              style={{
                background: '#fff',
                color: '#ff4e00',
                border: 'none',
                padding: '10px 16px',
                borderRadius: '50%',
                fontSize: 20,
                cursor: 'pointer',
                boxShadow: '0 0 10px rgba(0,0,0,0.2)',
              }}
            >
              {'>'}
            </button>
          </div>
        </div>
      )}

      {/* INVOICE BUTTON */}
      <div style={{ position: 'fixed', bottom: 20, right: 20 }}>
        <button
          onClick={() => {
            const selected = items.filter((i) => i.quantity > 0);
            onGenerateInvoice?.(selected);
          }}
          style={{
            background: '#00ffcc',
            border: 'none',
            padding: '12px 20px',
            fontSize: 16,
            borderRadius: 8,
            color: '#000',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(0, 255, 204, 0.3)',
          }}
        >
          🧾 Generate Invoice
        </button>
      </div>
    </div>
  );
};

export default ItemList;


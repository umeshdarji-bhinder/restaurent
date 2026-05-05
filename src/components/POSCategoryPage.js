import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

const POSCategoryPage = ({
  items = [],
  onIncreaseQuantity,
  onDecreaseQuantity,
  onGenerateInvoice,
  onDeleteItem,
}) => {
  const { categoryName } = useParams();

  // ✅ FIXED: Use posCategory instead of category
  const categoryItems = items?.filter((item) => item.posCategory === categoryName) || [];

  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 4;

  const startIndex = currentPage * itemsPerPage;
  const visibleItems = categoryItems.slice(startIndex, startIndex + itemsPerPage);

  const handleNext = () => {
    if ((currentPage + 1) * itemsPerPage < categoryItems.length) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentPage > 0) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  return (
    <div style={{ backgroundColor: '#fff', minHeight: '100vh' }}>
      {/* Hero Section */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '110px 5%',
          background: 'linear-gradient(to right, #fff 60%, #ffa500 40%)',
          borderBottomLeftRadius: '100px',
          borderBottomRightRadius: '100px',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ flex: '1 1 400px', maxWidth: '550px' }}>
          <h1 style={{ fontSize: '38px', color: '#2c3e50', marginBottom: '24px' }}>
            Your Favourite Food Delivered Hot & Fresh
          </h1>
          <p style={{ color: '#555', fontSize: '18px', marginBottom: '28px' }}>
            Healthy swifter chefs do all the prep work, like peeling, chopping & marinating, so you can cook a fresh food.
          </p>
          <button
            style={{
              backgroundColor: '#ffa500',
              color: '#fff',
              border: 'none',
              padding: '14px 30px',
              fontSize: '16px',
              borderRadius: '30px',
              cursor: 'pointer',
              fontWeight: 'bold',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            }}
          >
            Order Now →
          </button>
        </div>
        <div style={{ flex: '1 1 300px', textAlign: 'center' }}>
          <img
            src="http://localhost:4000/uploads/rr.jpg"
            alt="Healthy Food"
            style={{
              width: '100%',
              maxWidth: '440px',
              height: 'auto',
              borderRadius: '25px',
              objectFit: 'cover',
              boxShadow: '0 12px 30px rgba(0,0,0,0.15)',
            }}
          />
        </div>
      </div>

      {/* Items Section */}
      <div style={{ display: 'flex', position: 'relative' }}>
        <div
          style={{
            width: '40px',
            backgroundColor: '#ffa500',
            borderTopRightRadius: '40px',
            borderBottomRightRadius: '40px',
            height: '100%',
            position: 'absolute',
            top: 0,
            left: 0,
            filter: 'blur(1.5px)',
            opacity: 0.9,
            transition: 'transform 0.3s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scaleY(1.02)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scaleY(1.0)')}
        />

        <div
          style={{
            padding: '60px 5%',
            backgroundColor: '#f8f9fa',
            textAlign: 'center',
            width: '100%',
          }}
        >
          <h3 style={{ color: '#ffa500', fontWeight: '600', fontSize: '18px' }}>Our Menu</h3>
          <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#333', marginBottom: '8px' }}>
            Our Awesome Food
          </h2>
          <p style={{ fontSize: '15px', color: '#666', marginBottom: '40px' }}>
            Want a delicious meal, but no time? We’ll deliver it hot and yummy!
          </p>

          {categoryItems.length > 0 ? (
            <>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                  gap: '30px',
                  justifyItems: 'center',
                  transition: 'opacity 0.5s ease-in-out',
                  opacity: 1,
                }}
              >
                {visibleItems.map((item) => (
                  <div
                    key={item._id}
                    style={{
                      backgroundColor: '#fff',
                      borderRadius: '16px',
                      boxShadow: '0 6px 18px rgba(0, 0, 0, 0.06)',
                      overflow: 'hidden',
                      padding: '16px',
                      width: '100%',
                      maxWidth: '260px',
                      textAlign: 'left',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.03)';
                      e.currentTarget.style.boxShadow = '0 12px 24px rgba(0, 0, 0, 0.15)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                      e.currentTarget.style.boxShadow = '0 6px 18px rgba(0, 0, 0, 0.06)';
                    }}
                  >
                    <img
                      alt={item.name}
                      src={`http://localhost:4000${item.image}`}
                      style={{
                        width: '100%',
                        height: '160px',
                        objectFit: 'cover',
                        borderRadius: '12px',
                        marginBottom: '12px',
                      }}
                    />
                    <h4 style={{ fontSize: '17px', fontWeight: '600', color: '#333' }}>{item.name}</h4>
                    <p style={{ fontSize: '13px', color: '#777', margin: '6px 0 10px' }}>
                      {item.description?.slice(0, 45) || 'Tasty and healthy...'}
                    </p>
                    <div style={{ fontWeight: 'bold', fontSize: '16px', color: '#000', marginBottom: '10px' }}>
                      ₹{item.price}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <button
                        onClick={() => onIncreaseQuantity(item._id)}
                        style={{
                          backgroundColor: '#4f46e5',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '8px',
                          padding: '6px 12px',
                          cursor: 'pointer',
                          fontSize: '14px',
                        }}
                      >
                        🛒
                      </button>
                      <button
                        onClick={() => onDeleteItem(item._id)}
                        style={{
                          backgroundColor: '#fee2e2',
                          border: '1px solid #fecaca',
                          color: '#ef4444',
                          borderRadius: '8px',
                          padding: '6px 10px',
                          fontSize: '14px',
                          cursor: 'pointer',
                        }}
                      >
                        🗑
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '60px', display: 'flex', justifyContent: 'center', gap: '24px' }}>
                <button
                  onClick={handleBack}
                  disabled={currentPage === 0}
                  style={{
                    backgroundColor: '#ffa500',
                    color: '#fff',
                    border: 'none',
                    padding: '12px 30px',
                    borderRadius: '30px',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    cursor: currentPage === 0 ? 'not-allowed' : 'pointer',
                    opacity: currentPage === 0 ? 0.6 : 1,
                    boxShadow: '0 4px 14px rgba(255,165,0,0.4)',
                    transition: 'all 0.3s ease',
                  }}
                >
                  ← Back
                </button>
                <button
                  onClick={handleNext}
                  disabled={startIndex + itemsPerPage >= categoryItems.length}
                  style={{
                    backgroundColor: '#ffa500',
                    color: '#fff',
                    border: 'none',
                    padding: '12px 30px',
                    borderRadius: '30px',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    cursor:
                      startIndex + itemsPerPage >= categoryItems.length ? 'not-allowed' : 'pointer',
                    opacity:
                      startIndex + itemsPerPage >= categoryItems.length ? 0.6 : 1,
                    boxShadow: '0 4px 14px rgba(255,165,0,0.4)',
                    transition: 'all 0.3s ease',
                  }}
                >
                  Next →
                </button>
              </div>
            </>
          ) : (
            <p>No items found in this category.</p>
          )}
        </div>

        <div
          style={{
            width: '40px',
            backgroundColor: '#ffa500',
            borderTopLeftRadius: '40px',
            borderBottomLeftRadius: '40px',
            height: '100%',
            position: 'absolute',
            top: 0,
            right: 0,
            filter: 'blur(1.5px)',
            opacity: 0.9,
            transition: 'transform 0.3s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scaleY(1.02)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scaleY(1.0)')}
        />
      </div>

      {/* Floating Generate Invoice Button */}
      <div
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          zIndex: 1000,
        }}
      >
        <button
          onClick={() => {
            const selected = categoryItems.filter((i) => i.quantity > 0);
            onGenerateInvoice?.(selected);
          }}
          style={{
            padding: '12px 24px',
            backgroundColor: '#2ecc71',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            fontWeight: 'bold',
            fontSize: '16px',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          }}
        >
          🧾 Generate Invoice
        </button>
      </div>
    </div>
  );
};

export default POSCategoryPage;


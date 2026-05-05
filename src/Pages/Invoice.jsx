import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Invoice = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedItems = location.state?.items || [];

  if (!selectedItems.length) {
    return (
      <div style={{ padding: '40px' }}>
        <h2>⚠️ No items found</h2>
        <p>Please return to the item list and add items before generating an invoice.</p>
      </div>
    );
  }

  let subtotal = 0;
  let totalGST = 0;

  selectedItems.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    const gstAmount = item.gst ? (itemTotal * item.gst) / 100 : 0;
    subtotal += itemTotal;
    totalGST += gstAmount;
  });

  const grandTotal = subtotal + totalGST;

  const handleSaveAndPrint = async () => {
    try {
      // 1. Save invoice to backend
      await axios.post('/api/invoices', {
        items: selectedItems,
        subtotal,
        gst: totalGST,
        total: grandTotal,
        createdAt: new Date(),
      });

      // 2. Trigger print
      window.print();

      // 3. Navigate back to home (or item list)
      navigate('/', { replace: true });

      // 4. Optional: trigger a reload if needed
      window.location.reload();
    } catch (error) {
      console.error('Error saving invoice:', error);
      alert('Failed to save invoice. Please try again.');
    }
  };

  return (
    <div style={{ padding: '40px', backgroundColor: '#f4f6f8', minHeight: '100vh' }}>
      <h2 style={{ marginBottom: '30px' }}>🧾 Invoice</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white' }}>
        <thead>
          <tr style={{ backgroundColor: '#ecf0f1' }}>
            <th style={cell}>Item</th>
            <th style={cell}>Price</th>
            <th style={cell}>Quantity</th>
            <th style={cell}>GST%</th>
            <th style={cell}>Total</th>
          </tr>
        </thead>
        <tbody>
          {selectedItems.map((item, index) => {
            const itemTotal = item.price * item.quantity;
            const gstAmount = item.gst ? (itemTotal * item.gst) / 100 : 0;
            const totalWithGST = itemTotal + gstAmount;

            return (
              <tr key={index}>
                <td style={cell}>{item.name}</td>
                <td style={cell}>₹{item.price.toFixed(2)}</td>
                <td style={cell}>{item.quantity}</td>
                <td style={cell}>{item.gst || 0}%</td>
                <td style={cell}>₹{totalWithGST.toFixed(2)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div
        style={{
          marginTop: '30px',
          fontSize: '18px',
          padding: '20px',
          backgroundColor: 'white',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
          borderRadius: '8px',
        }}
      >
        <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
        <p>GST: ₹{totalGST.toFixed(2)}</p>
        <p>
          <strong>Grand Total: ₹{grandTotal.toFixed(2)}</strong>
        </p>

        <button
          onClick={handleSaveAndPrint}
          style={{
            marginTop: '20px',
            padding: '10px 20px',
            backgroundColor: '#2ecc71',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '16px',
          }}
        >
          ✅ Save & Print
        </button>
      </div>
    </div>
  );
};

const cell = {
  border: '1px solid #ccc',
  padding: '12px',
  textAlign: 'center',
};

export default Invoice;


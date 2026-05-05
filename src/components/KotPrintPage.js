import React, { useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import html2pdf from 'html2pdf.js';
import axios from 'axios';

const KotPrintPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { tableNumber, customerName, phone, items } = location.state || {};

  const printRef = useRef();

  const handleDownload = async () => {
    if (!printRef.current) return;

    const element = printRef.current;
    const opt = {
      margin: 0.5,
      filename: `KOT_${new Date().getTime()}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    // Download as PDF
    html2pdf().set(opt).from(element).save().then(async () => {
      // 1. Clear localStorage cart
      localStorage.removeItem('cartItems');

      // 2. Save to backend
      const kotData = {
        tableNumber,
        customerName,
        phone,
        items,
      };

      try {
        await axios.post('http://localhost:4000/api/kot', kotData);
        console.log('✅ KOT saved to backend');
      } catch (error) {
        console.error('❌ Error saving to backend:', error);
      }

      // 3. Navigate to home
      navigate('/home');
    });
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.printBox}>
        <div ref={printRef} style={styles.paper}>
          <div style={styles.centerTitle}>Welcome</div>

          <div style={styles.info}><strong>Bill No:</strong> INV001</div>
          <div style={styles.info}><strong>Date:</strong> {new Date().toLocaleString()}</div>

          <div style={styles.divider} />
          <div style={styles.info}><strong>Customer:</strong> {customerName}</div>
          <div style={styles.info}><strong>Table:</strong> #{tableNumber}</div>

          <div style={styles.divider} />

          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Item</th>
                <th style={{ ...styles.th, textAlign: 'right' }}>Qty</th>
              </tr>
            </thead>
            <tbody>
              {items?.map((item, i) => (
                <tr key={i}>
                  <td style={styles.td}>{i + 1}. {item.name}</td>
                  <td style={{ ...styles.td, textAlign: 'right' }}>{item.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={styles.divider} />
          <div style={styles.centerFooter}>*** Thank You ***</div>
        </div>

        <div style={styles.buttonGroup}>
          <button style={styles.button} onClick={handleDownload}>⬇️ Download</button>
          <button style={{ ...styles.button, backgroundColor: '#dc3545' }} onClick={() => navigate('/home')}>❌ Close</button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    height: '100vh',
    width: '100%',
    background: '#f0f0f0',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  printBox: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  paper: {
    background: '#fff',
    padding: '20px 25px',
    borderRadius: '12px',
    width: '320px',
    boxShadow: '0 0 15px rgba(0,0,0,0.1)',
    fontFamily: 'monospace',
    fontSize: '13px',
    color: '#222',
  },
  centerTitle: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: '18px',
    marginBottom: '10px',
  },
  centerFooter: {
    textAlign: 'center',
    marginTop: '10px',
    fontWeight: 'bold',
    fontSize: '14px',
  },
  info: {
    marginBottom: '4px',
  },
  divider: {
    height: '1px',
    backgroundColor: '#ccc',
    margin: '12px 0',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    borderBottom: '1px solid #ccc',
    padding: '6px 0',
    fontWeight: 'bold',
    fontSize: '13px',
  },
  td: {
    padding: '6px 0',
    borderBottom: '1px dashed #ccc',
  },
  buttonGroup: {
    marginTop: '20px',
    display: 'flex',
    gap: '15px',
  },
  button: {
    padding: '8px 18px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    fontSize: '14px',
    borderRadius: '6px',
    cursor: 'pointer',
  }
};

export default KotPrintPage;


import React, { useEffect } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import axios from 'axios';

const saveInvoiceToServer = async (invoiceData) => {
  try {
    const response = await axios.post('http://localhost:4000/api/invoice', invoiceData);
    console.log('Invoice saved:', response.data);
  } catch (err) {
    console.error('Error saving invoice:', err);
  }
};

const Invoice = ({ selectedItems, onClose }) => {
  const now = new Date();
  const dateString = now.toLocaleDateString();
  const timeString = now.toLocaleTimeString();

  const subtotal = selectedItems.reduce(
    (acc, item) => acc + Number(item.price || 0) * item.quantity,
    0
  );
  const totalGST = selectedItems.reduce(
    (acc, item) =>
      acc + (Number(item.price || 0) * item.quantity * (item.gst || 0)) / 100,
    0
  );
  const totalAmount = subtotal + totalGST;

  // 🔄 Send invoice to backend when this component loads
  useEffect(() => {
    const invoicePayload = {
      table: '12',
      date: new Date().toISOString(),
      items: selectedItems,
      total: totalAmount,
    };
    saveInvoiceToServer(invoicePayload);
  }, [selectedItems, totalAmount]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('Invoice', 14, 22);
    doc.setFontSize(11);
    doc.text(`Date: ${dateString}  Time: ${timeString}`, 14, 30);

    autoTable(doc, {
      startY: 40,
      head: [['Item', 'Qty', 'Price (₹)', 'GST (%)', 'Amount (₹)']],
      body: selectedItems.map(item => [
        item.name,
        item.quantity,
        Number(item.price).toFixed(2),
        item.gst || 0,
        (
          Number(item.price) *
          item.quantity *
          (1 + (item.gst || 0) / 100)
        ).toFixed(2),
      ]),
    });

    autoTable(doc, {
      startY: doc.lastAutoTable.finalY + 10,
      body: [
        ['Subtotal', `₹${subtotal.toFixed(2)}`],
        ['Total GST', `₹${totalGST.toFixed(2)}`],
        ['Total Amount', `₹${totalAmount.toFixed(2)}`],
      ],
      theme: 'plain',
      styles: { fontStyle: 'bold' },
      columnStyles: {
        0: { halign: 'right' },
        1: { halign: 'right' },
      },
    });

    doc.save('invoice.pdf');
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.container}>
        <h1 style={styles.title}>Restaurant Invoice</h1>
        <p style={styles.datetime}>
          Date: {dateString} | Time: {timeString}
        </p>

        <table style={styles.table}>
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>Price (₹)</th>
              <th>GST (%)</th>
              <th>Total (₹)</th>
            </tr>
          </thead>
          <tbody>
            {selectedItems.map((item, idx) => (
              <tr key={idx}>
                <td>{item.name}</td>
                <td>{item.quantity}</td>
                <td>{Number(item.price).toFixed(2)}</td>
                <td>{item.gst || 0}</td>
                <td>
                  {(
                    Number(item.price) *
                    item.quantity *
                    (1 + (item.gst || 0) / 100)
                  ).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="4" style={styles.totalLabel}>
                Subtotal
              </td>
              <td style={styles.totalValue}>₹{subtotal.toFixed(2)}</td>
            </tr>
            <tr>
              <td colSpan="4" style={styles.totalLabel}>
                Total GST
              </td>
              <td style={styles.totalValue}>₹{totalGST.toFixed(2)}</td>
            </tr>
            <tr>
              <td colSpan="4" style={{ ...styles.totalLabel, fontSize: '1.1rem' }}>
                Total Amount
              </td>
              <td style={{ ...styles.totalValue, fontSize: '1.1rem' }}>
                ₹{totalAmount.toFixed(2)}
              </td>
            </tr>
          </tfoot>
        </table>

        <div style={styles.buttons}>
          <button onClick={handlePrint} style={styles.button}>
            🖨️ Print
          </button>
          <button onClick={handleDownloadPDF} style={styles.button}>
            📄 Download PDF
          </button>
          <button onClick={onClose} style={styles.closeButton}>
            ✖ Close
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#f8f9fa',
    zIndex: 9999,
    padding: '40px',
    overflowY: 'auto',
  },
  container: {
    maxWidth: '900px',
    margin: '0 auto',
    background: 'white',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 0 20px rgba(0,0,0,0.15)',
  },
  title: {
    fontSize: '2rem',
    marginBottom: '10px',
    textAlign: 'center',
    borderBottom: '2px solid #ccc',
    paddingBottom: '10px',
  },
  datetime: {
    textAlign: 'right',
    marginBottom: '10px',
    color: '#555',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginBottom: '20px',
  },
  totalLabel: {
    textAlign: 'right',
    fontWeight: 'bold',
    paddingRight: '10px',
  },
  totalValue: {
    textAlign: 'right',
    fontWeight: 'bold',
  },
  buttons: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '10px',
  },
  button: {
    padding: '10px 16px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  closeButton: {
    padding: '10px 16px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
};

export default Invoice;


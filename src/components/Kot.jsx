import React, { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';

const Kot = ({ isOpen, onClose, tableNumber, customerName, items }) => {
  const printRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => printRef.current,
  });

  if (!isOpen) return null;

  return (
    <div className="kot-wrapper">
      <div className="kot-paper" ref={printRef}>
        <div className="center"><strong>Welcome</strong></div>

        <div className="info-line"><strong>Bill No:</strong> INV001</div>
        <div className="info-line"><strong>Date:</strong> {new Date().toLocaleString()}</div>

        <div className="section">
          <div className="info-line"><strong>Customer Name:</strong> {customerName}</div>
          <div className="info-line"><strong>Table No:</strong> #{tableNumber}</div>
        </div>

        <div className="section">
          <table className="item-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Qty</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={i}>
                  <td>{i + 1}. {item.name}</td>
                  <td>{item.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="center thankyou">*** Thank You ***</div>
        <div className="right small">Printed: {new Date().toLocaleString()}</div>
      </div>

      <div className="btn-wrap">
        <button onClick={handlePrint}>🖨️ Print</button>
        <button onClick={onClose}>Close</button>
      </div>

      <style>{`
        .kot-wrapper {
          font-family: monospace;
          background: #f9f9f9;
          padding: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .kot-paper {
          background: white;
          width: 300px;
          padding: 10px;
          color: #000;
          border: 1px solid #ccc;
          font-size: 12px;
        }

        .center {
          text-align: center;
        }

        .right {
          text-align: right;
        }

        .info-line {
          margin: 2px 0;
        }

        .section {
          border-top: 1px dashed #000;
          padding-top: 5px;
          margin-top: 5px;
        }

        .item-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 8px;
        }

        .item-table th, .item-table td {
          border: 1px solid #000;
          padding: 4px;
          text-align: left;
        }

        .item-table th {
          background-color: #eee;
        }

        .thankyou {
          margin-top: 10px;
        }

        .small {
          font-size: 10px;
          margin-top: 5px;
        }

        .btn-wrap {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-top: 15px;
        }

        .btn-wrap button {
          padding: 6px 14px;
          font-size: 12px;
          background: black;
          color: white;
          border: none;
          cursor: pointer;
        }

        @media print {
          body * {
            visibility: hidden;
          }

          .kot-paper, .kot-paper * {
            visibility: visible;
          }

          .kot-paper {
            margin: 0;
            width: 80mm;
            box-shadow: none;
            border: none;
          }

          .btn-wrap {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

export default Kot;


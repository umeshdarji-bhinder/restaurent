// TestPrint.js
import React, { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';

const TestPrint = () => {
  const printRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => {
      console.log("PrintRef", printRef.current);
      return printRef.current;
    },
    onBeforeGetContent: () => {
      console.log("Preparing content for print...");
    },
    onAfterPrint: () => {
      console.log("Printing done.");
    }
  });

  return (
    <div style={{ padding: 20 }}>
      <div ref={printRef} style={{ padding: 20, border: '1px solid black', background: 'white' }}>
        <h2>Test Receipt</h2>
        <p>Item: Pizza</p>
        <p>Qty: 2</p>
      </div>
      <button type="button" onClick={handlePrint} style={{ marginTop: 10 }}>
        🖨️ Test Print
      </button>
    </div>
  );
};

export default TestPrint;


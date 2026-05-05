import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const TableSelectionScreen = () => {
  const navigate = useNavigate();

  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [selectedTable, setSelectedTable] = useState('');
  const [activeTab, setActiveTab] = useState('available');

  const tableList = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'];
  const reservedTables = ['T3', 'T5', 'T11']; // Reserved sample data

  useEffect(() => {
    const savedTable = localStorage.getItem('selectedTable');
    if (savedTable) setSelectedTable(savedTable);
  }, []);

  const handleTableSelect = (table) => {
    if (reservedTables.includes(table)) return;
    setSelectedTable(table);
    localStorage.setItem('selectedTable', table);
  };

  const handleContinue = () => {
    if (!selectedTable || !selectedDate || !selectedTime || !guestCount) {
      alert('Please fill all fields to proceed.');
      return;
    }
    navigate('/pos', {
      state: {
        tableNumber: selectedTable,
        date: selectedDate,
        time: selectedTime,
        guests: guestCount,
      },
    });
  };

  const filteredTables = tableList.filter((table) =>
    activeTab === 'available' ? !reservedTables.includes(table) : reservedTables.includes(table)
  );

  return (
    <div style={styles.wrapper}>
      <h2 style={styles.heading}>Select Date and Time for Your Reservation</h2>

      {/* Booking Form */}
      <div style={styles.form}>
        <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} style={styles.input} />
        <input type="time" value={selectedTime} onChange={(e) => setSelectedTime(e.target.value)} style={styles.input} />
        <select value={guestCount} onChange={(e) => setGuestCount(e.target.value)} style={styles.input}>
          <option value="">Select Guests</option>
          <option value="1">1 Person</option>
          <option value="2">2 People</option>
          <option value="3">3 People</option>
          <option value="4">4 People</option>
        </select>
        <button onClick={handleContinue} style={styles.button}>Check Availability</button>
      </div>

      {/* Tabs */}
      <div style={styles.tabs}>
        <button
          onClick={() => setActiveTab('available')}
          style={{
            ...styles.tab,
            backgroundColor: activeTab === 'available' ? '#ccc' : '#eee',
          }}
        >
          Available Tables
        </button>
        <button
          onClick={() => setActiveTab('reserved')}
          style={{
            ...styles.tab,
            backgroundColor: activeTab === 'reserved' ? '#ccc' : '#eee',
          }}
        >
          Reserved Tables
        </button>
      </div>

      {/* Grid of Tables */}
      <div style={styles.grid}>
        {filteredTables.map((table) => {
          const isReserved = reservedTables.includes(table);
          const isSelected = selectedTable === table;

          return (
            <div
              key={table}
              onClick={() => handleTableSelect(table)}
              style={{
                ...styles.tableBlock,
                backgroundColor: isReserved ? '#f44336' : isSelected ? '#4db6ac' : '#fff',
                borderColor: isSelected ? '#00796b' : '#ccc',
                cursor: isReserved ? 'not-allowed' : 'pointer',
                opacity: isReserved ? 0.5 : 1,
              }}
              title={isReserved ? 'Reserved' : 'Available'}
            >
              <div style={styles.chairTop}></div>
              <div style={styles.chairLeft}></div>
              <div style={styles.tableLabel}>{table}</div>
              <div style={styles.chairRight}></div>
              <div style={styles.chairBottom}></div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    padding: '30px',
    backgroundColor: '#f5f5f5',
    fontFamily: 'Segoe UI, sans-serif',
    minHeight: '100vh',
    textAlign: 'center',
  },
  heading: {
    fontSize: '22px',
    fontWeight: 'bold',
    marginBottom: '20px',
  },
  form: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '12px',
    marginBottom: '25px',
  },
  input: {
    padding: '10px',
    fontSize: '14px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    minWidth: '140px',
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#d33',
    color: '#fff',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  tabs: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    marginBottom: '20px',
  },
  tab: {
    padding: '10px 20px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
    gap: '25px',
    maxWidth: '800px',
    margin: '0 auto',
  },
  tableBlock: {
    position: 'relative',
    width: '100px',
    height: '100px',
    backgroundColor: '#fff',
    border: '2px solid #ccc',
    borderRadius: '12px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tableLabel: {
    zIndex: 2,
    fontWeight: 'bold',
    color: '#333',
  },
  chairTop: {
    position: 'absolute',
    top: '-10px',
    left: 'calc(50% - 8px)',
    width: '16px',
    height: '16px',
    backgroundColor: '#999',
    borderRadius: '50%',
  },
  chairBottom: {
    position: 'absolute',
    bottom: '-10px',
    left: 'calc(50% - 8px)',
    width: '16px',
    height: '16px',
    backgroundColor: '#999',
    borderRadius: '50%',
  },
  chairLeft: {
    position: 'absolute',
    left: '-10px',
    top: 'calc(50% - 8px)',
    width: '16px',
    height: '16px',
    backgroundColor: '#999',
    borderRadius: '50%',
  },
  chairRight: {
    position: 'absolute',
    right: '-10px',
    top: 'calc(50% - 8px)',
    width: '16px',
    height: '16px',
    backgroundColor: '#999',
    borderRadius: '50%',
  },
};

export default TableSelectionScreen;


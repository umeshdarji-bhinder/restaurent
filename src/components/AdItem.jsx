import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdItem() {
  const [item, setItem] = useState({
    name: '',
    description: '',
    normalPrice: '',
    offerPrice: '',
    category: '',
    posCategory: '',
    showInItemList: false,
    image: null,
    imageURL: '',
    featured: false,
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, files, type, checked } = e.target;
    if (files) {
      const file = files[0];
      const imageURL = URL.createObjectURL(file);
      setItem((prev) => ({ ...prev, image: file, imageURL }));
    } else if (type === 'checkbox') {
      setItem((prev) => ({ ...prev, [name]: checked }));
    } else {
      setItem((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!item.name || !item.image) {
      alert('Please enter product name and select an image.');
      return;
    }

    // ✅ Don't require category if neither POS nor ItemList is selected
    if (!item.showInItemList && !item.posCategory && !item.category) {
      alert('Please select at least one category or destination.');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('name', item.name);
    formData.append('description', item.description);
    formData.append('price', item.offerPrice || item.normalPrice);
    formData.append('category', item.showInItemList ? item.category : ''); // only send if selected
    formData.append('posCategory', item.posCategory); // always optional
    formData.append('image', item.image);
    formData.append('featured', item.featured);
    formData.append('showInItemList', item.showInItemList); // for backend to detect list option

    try {
      const response = await fetch('http://localhost:4000/api/items', {
        method: 'POST',
        body: formData,
      });
      await response.json();
      setTimeout(() => {
        setLoading(false);
        navigate('/home');
      }, 1500);
    } catch (err) {
      console.error('Upload failed:', err);
      setLoading(false);
    }
  };

  return (
    <div style={{ ...styles.container, backgroundImage: `url("http://localhost:4000/uploads/kk.jpg")` }}>
      {loading && <div style={styles.loaderOverlay}><div style={styles.loader}></div></div>}
      <form style={styles.form} onSubmit={handleSubmit} className="fade-in">
        <div style={styles.left}>
          <h3 style={styles.heading}>Add Product Photo</h3>
          <label style={styles.uploadBox}>
            <input
              type="file"
              accept="image/*"
              onChange={handleChange}
              name="image"
              hidden
            />
            {item.imageURL ? (
              <img src={item.imageURL} alt="Preview" style={styles.previewImage} />
            ) : (
              <>
                <span style={styles.uploadIcon}>📤</span>
                <p>
                  Drop your images here, or{' '}
                  <span style={styles.browseText}>click to browse</span>
                </p>
                <small>1600 x 1200 (4:3) recommended. PNG, JPG and GIF files are allowed</small>
              </>
            )}
          </label>
        </div>

        <div style={styles.right}>
          <h3 style={styles.heading}>General Information</h3>
          <div style={styles.grid}>
            <div style={styles.formGroup}>
              <label>Product Name</label>
              <input name="name" value={item.name} onChange={handleChange} placeholder="Enter Name" required />
            </div>

            <div style={styles.formGroup}>
              <label>Description</label>
              <textarea name="description" value={item.description} onChange={handleChange} placeholder="Type description" />
            </div>

            <div style={styles.formGroup}>
              <label>Normal Price</label>
              <input name="normalPrice" value={item.normalPrice} onChange={handleChange} type="number" placeholder="₹100" />
            </div>

            <div style={styles.formGroup}>
              <label>Offer Price</label>
              <input name="offerPrice" value={item.offerPrice} onChange={handleChange} type="number" placeholder="₹90" />
            </div>

            <div style={styles.formGroup}>
              <label>Category (Item List)</label>
              <select name="category" value={item.category} onChange={handleChange} disabled={!item.showInItemList}>
                <option value="">Select Category</option>
                <option value="Starter Course">Starter Course</option>
                <option value="Main Course">Main Course</option>
                <option value="Coldrinks">Coldrinks</option>
                <option value="Sweet Desserts">Sweet Desserts</option>
              </select>
              <label>
                <input type="checkbox" name="showInItemList" checked={item.showInItemList} onChange={handleChange} />
                {' '}Show in Item List
              </label>
            </div>

            <div style={styles.formGroup}>
              <label>POS Category (Optional)</label>
              <select name="posCategory" value={item.posCategory} onChange={handleChange}>
                <option value="">No POS Category</option>
                <option value="Pizza">Pizza</option>
                <option value="Burger">Burger</option>
                <option value="Pasta">Pasta</option>
                <option value="Salad">Salad</option>
                <option value="Indian">Indian</option>
                <option value="Drinks">Drinks</option>
                <option value="Ice-cream">Ice-cream</option>
                <option value="Chicken">Chicken</option>
              </select>
            </div>

            <div style={styles.formGroup}>
              <label>
                <input type="checkbox" name="featured" checked={item.featured} onChange={handleChange} />
                {' '}Show in Menu (Popular Dish)
              </label>
            </div>
          </div>

          <div style={styles.buttons}>
            <button type="submit" style={styles.saveBtn} disabled={loading}>
              {loading ? 'Saving...' : 'Save Change'}
            </button>
            <button type="button" style={styles.cancelBtn} onClick={() => navigate('/home')}>
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

// ✅ All styles remain unchanged
const styles = {
  container: {
    padding: '20px',
    fontFamily: 'Segoe UI, sans-serif',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    color: '#fff',
    minHeight: '100vh',
    backdropFilter: 'blur(4px)',
  },
  loaderOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: 'rgba(0,0,0,0.8)',
    zIndex: 9999,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loader: {
    width: '60px',
    height: '60px',
    border: '6px solid #00ffcc',
    borderTop: '6px solid transparent',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  heading: {
    color: '#00ffcc',
    marginBottom: '10px',
    textShadow: '0 0 10px #00ffcc',
  },
  form: {
    display: 'flex',
    gap: '40px',
    flexWrap: 'wrap',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    borderRadius: '16px',
    padding: '40px',
    boxShadow: '0 0 20px #00ffcc80',
    animation: 'fadeSlideIn 0.8s ease-in-out',
  },
  left: {
    flex: 1,
    maxWidth: '350px',
  },
  uploadBox: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    border: '2px dashed #00ffcc',
    cursor: 'pointer',
    textAlign: 'center',
    minHeight: '240px',
    backgroundColor: '#1e1e1e',
    borderRadius: '10px',
    color: '#ccc',
    transition: 'all 0.3s ease',
  },
  uploadIcon: {
    fontSize: '32px',
    marginBottom: '8px',
    color: '#00ffcc',
  },
  browseText: {
    color: '#00ffcc',
    fontWeight: 'bold',
  },
  previewImage: {
    width: '100%',
    maxWidth: '250px',
    maxHeight: '200px',
    objectFit: 'cover',
    borderRadius: '10px',
    border: '2px solid #00ffcc',
    marginTop: '10px',
  },
  right: {
    flex: 2,
    maxWidth: '600px',
  },
  grid: {
    display: 'grid',
    gap: '20px',
    gridTemplateColumns: '1fr 1fr',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    color: '#ccc',
  },
  buttons: {
    marginTop: '20px',
    display: 'flex',
    gap: '10px',
  },
  saveBtn: {
    backgroundColor: '#00ffcc',
    color: '#000',
    padding: '10px 16px',
    border: 'none',
    borderRadius: '6px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.3s ease-in-out',
    boxShadow: '0 0 8px #00ffcc',
  },
  cancelBtn: {
    backgroundColor: '#ff4e00',
    color: 'white',
    padding: '10px 16px',
    border: 'none',
    borderRadius: '6px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 0 10px #ff4e00a0',
  },
};


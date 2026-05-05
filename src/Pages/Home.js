import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const sliderImages = [
  '/logo.jpg',
  '/logo2.jpg',
  '/logo3.jpg',
  '/logo5.jpg',
];

const floatingImages = [
  'http://localhost:4000/uploads/Oi.jpg',
  'http://localhost:4000/uploads/op.jpg',
  'http://localhost:4000/uploads/po.jpg',
  'http://localhost:4000/uploads/1751303635995.jpg',
];

const Home = ({ onNavigate }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();
  const footerRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === sliderImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in-scroll');
        }
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => {
      if (footerRef.current) {
        observer.unobserve(footerRef.current);
      }
    };
  }, []);

  return (
    <div>
      <div style={styles.container}>
        {sliderImages.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Slide ${index}`}
            style={{
              ...styles.image,
              opacity: index === currentIndex ? 1 : 0,
            }}
          />
        ))}

        <div style={styles.overlayText}>
          <h1 style={styles.title}>Welcome to MyRestaurant</h1>
          <p style={styles.description}>
            We are open 7 days a week! Visit us and experience the best food in town.
          </p>
          <button
            style={styles.bookButton}
            onClick={() => navigate('/tables')}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            ✨ Book Our Hotel Today
          </button>
        </div>

        <style>
          {`
            @keyframes fadeIn {
              from { opacity: 0; transform: translate(-50%, -45%); }
              to { opacity: 1; transform: translate(-50%, -50%); }
            }
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
            @keyframes fadeInScroll {
              0% { opacity: 0; transform: translateY(20px); }
              100% { opacity: 1; transform: translateY(0); }
            }
            .fade-in-scroll {
              animation: fadeInScroll 1.5s ease-out forwards;
            }
          `}
        </style>
      </div>

      <div style={styles.menuSection}>
        <div style={styles.menuTextContainer}>
          <h2 style={styles.menuHeading}>MENU</h2>
          <p style={styles.menuParagraph}>
            A progression of rare and beautiful ingredients where texture, flavour and harmony is paramount.
            Delve into the Quay dining experience with Peter Gilmore’s <a href="#" style={styles.menuLink}>Menu</a> and a thoughtfully curated <a href="#" style={styles.menuLink}>Wine List</a>.
          </p>
          <button style={styles.readMoreButton}>READ MORE</button>
        </div>
        <div style={styles.menuImageContainer}>
          <img
            src="http://localhost:4000/uploads/we.jpg"
            alt="Menu Dish"
            style={styles.menuImage}
          />
        </div>
      </div>

      <div style={styles.bottomSection}>
        <div style={styles.dishTextBox}>
          <h2 style={styles.dishTitle}>Our Stylish & Flavorful Dishes</h2>
          <p style={styles.dishSubtitle}>Explore hand-crafted delights made with love & passion.</p>
        </div>

        <div style={styles.cardContainer}>
          {floatingImages.map((src, index) => (
            <div key={index} style={styles.dishCard}>
              <img src={src} alt={`Dish ${index}`} style={styles.dishImage} />
            </div>
          ))}
        </div>
      </div>

      {/* MODERN GLASSMORPHIC FOOTER */}
      <footer
        style={{
          backgroundImage: 'url("http://localhost:4000/uploads/qq.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          padding: '60px 20px',
          position: 'relative',
          color: '#fff',
        }}
      >
        <div
          ref={footerRef}
          style={{
            background: 'rgba(255, 255, 255, 0.07)',
            backdropFilter: 'blur(15px)',
            WebkitBackdropFilter: 'blur(15px)',
            borderRadius: '20px',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            maxWidth: '900px',
            margin: '0 auto',
            padding: '40px',
            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
            opacity: 0,
            transition: 'opacity 0.5s ease-in-out',
          }}
        >
          <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '10px' }}>
            Contact Us
          </h2>
          <p style={{ textAlign: 'center', marginBottom: '30px', fontSize: '1rem', color: '#eee' }}>
            Don’t hesitate to contact us
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '20px' }}>
            <div style={{ flex: '1 1 40%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span>📧</span>
                <span>mail@domain.com</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span>📞</span>
                <span>+1 800 559 6540</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span>📍</span>
                <span>8901 Marmora Road, Glasgow, D04 89GR</span>
              </div>
            </div>

            <form style={{ flex: '1 1 55%', display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <input
                type="text"
                placeholder="Name"
                style={{
                  padding: '12px',
                  borderRadius: '8px',
                  border: 'none',
                  outline: 'none',
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  color: '#fff',
                }}
              />
              <input
                type="email"
                placeholder="Email Address"
                style={{
                  padding: '12px',
                  borderRadius: '8px',
                  border: 'none',
                  outline: 'none',
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  color: '#fff',
                }}
              />
              <textarea
                rows="4"
                placeholder="Message"
                style={{
                  padding: '12px',
                  borderRadius: '8px',
                  border: 'none',
                  outline: 'none',
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  color: '#fff',
                  resize: 'none',
                }}
              ></textarea>
              <button
                type="submit"
                style={{
                  padding: '12px',
                  borderRadius: '8px',
                  backgroundColor: '#e74c3c',
                  color: '#fff',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontSize: '16px',
                }}
              >
                SUBMIT
              </button>
            </form>
          </div>
        </div>
      </footer>
    </div>
  );
};

const styles = {
  container: {
    position: 'relative',
    width: '100vw',
    height: '100vh',
    overflow: 'hidden',
  },
  image: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'opacity 1s ease-in-out',
    filter: 'brightness(0.7)',
    zIndex: -1,
  },
  overlayText: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    textAlign: 'center',
    color: '#fff',
    background: 'rgba(0,0,0,0.4)',
    borderRadius: '12px',
    padding: '20px',
    animation: 'fadeIn 1.5s ease-in-out',
    backdropFilter: 'blur(4px)',
    zIndex: 10,
  },
  title: {
    fontSize: 'clamp(2rem, 5vw, 3rem)',
    fontWeight: 'bold',
    marginBottom: '10px',
  },
  description: {
    fontSize: 'clamp(1rem, 2vw, 1.2rem)',
  },
  bookButton: {
    marginTop: '25px',
    padding: '12px 24px',
    fontSize: '1.1rem',
    background: 'linear-gradient(135deg, #ff7e5f, #feb47b)',
    color: '#fff',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
    transition: 'transform 0.3s ease',
  },
  menuSection: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '80px 40px',
    backgroundColor: '#f4f4f4',
    flexWrap: 'wrap',
    gap: '40px',
  },
  menuTextContainer: {
    flex: 1,
    minWidth: '300px',
    paddingRight: '40px',
  },
  menuHeading: {
    fontSize: '2.8rem',
    fontWeight: 'bold',
    marginBottom: '20px',
    color: '#111',
  },
  menuParagraph: {
    fontSize: '1rem',
    color: '#333',
    lineHeight: '1.6',
    marginBottom: '20px',
  },
  menuLink: {
    textDecoration: 'underline',
    color: '#111',
    fontWeight: '500',
  },
  readMoreButton: {
    padding: '10px 20px',
    fontSize: '1rem',
    backgroundColor: '#fff',
    border: '1px solid #000',
    cursor: 'pointer',
    transition: 'all 0.3s',
  },
  menuImageContainer: {
    flex: 1,
    minWidth: '280px',
  },
  menuImage: {
    width: '100%',
    borderRadius: '12px',
    objectFit: 'cover',
    boxShadow: '0px 4px 30px rgba(0, 0, 0, 0.2)',
  },
  bottomSection: {
    backgroundImage: 'url("http://localhost:4000/uploads/qq.jpg")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    padding: '60px 20px',
    textAlign: 'center',
  },
  dishTextBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    display: 'inline-block',
    padding: '20px 40px',
    borderRadius: '16px',
    marginBottom: '30px',
    boxShadow: '0px 4px 20px rgba(0,0,0,0.15)',
  },
  dishTitle: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#222',
    marginBottom: '10px',
  },
  dishSubtitle: {
    fontSize: '1rem',
    color: '#444',
  },
  cardContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '60px',
    flexWrap: 'wrap',
    marginTop: '20px',
  },
  dishCard: {
    width: '220px',
    height: '220px',
    borderRadius: '50%',
    overflow: 'hidden',
    backgroundColor: '#fff',
    boxShadow: '0 8px 16px rgba(0, 0, 0, 0.2)',
  },
  dishImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '50%',
    animation: 'spin 10s linear infinite',
  },
};

export default Home;


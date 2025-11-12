import React from 'react';
import logo from './assets/eshapic.jpg';

function Medi() {
  const containerStyle = {
    fontFamily: "'Segoe UI', sans-serif",
    margin: 0,
    padding: 0,
    color: '#333',
    background: '#f0f4f8',
  };

  const headerStyle = {
    backgroundColor: '#002f6c',
    color: '#fff',
    padding: '30px 20px',
    textAlign: 'center',
  };

  const navStyle = {
    marginTop: '15px',
  };

  const linkStyle = {
    margin: '0 15px',
    color: 'white',
    textDecoration: 'none',
    fontWeight: 'bold',
  };

  const sectionStyle = {
    padding: '60px 20px',
    maxWidth: '1100px',
    margin: 'auto',
  };

  const sectionTitle = {
    fontSize: '32px',
    marginBottom: '20px',
    color: '#002f6c',
    textAlign: 'center',
  };

  const cardGrid = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
    justifyContent: 'center',
  };

  const cardStyle = {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '25px 20px',
    width: '280px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    textAlign: 'left',
    border: '1px solid #e0e6f0',
  };

  const iconStyle = {
    fontSize: '36px',
    marginBottom: '10px',
    display: 'block',
  };

  const footerStyle = {
    backgroundColor: '#002f6c',
    color: 'white',
    padding: '30px 20px',
    marginTop: '60px',
    textAlign: 'center',
  };

  const serviceCards = [
    {
      title: 'Blood Test',
      icon: '🩸',
      desc: 'Complete blood profile & disease markers.',
      img: 'https://images.unsplash.com/photo-1581093588401-7c6e23ca3456?auto=format&fit=crop&w=400&q=80',
    },
    {
      title: 'COVID-19 Test',
      icon: '🦠',
      desc: 'RT-PCR & Rapid Antigen tests available.',
      img: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=400&q=80',
    },
    {
      title: 'Urine Analysis',
      icon: '🧪',
      desc: 'Detailed urine analysis & reporting.',
      img: 'https://images.unsplash.com/photo-1584270354949-fdb0b9b1f05b?auto=format&fit=crop&w=400&q=80',
    },
    {
      title: 'Thyroid Panel',
      icon: '🧬',
      desc: 'TSH, T3, T4 tests at best prices.',
      img: 'https://images.unsplash.com/photo-1579154204601-0c0b0638b09f?auto=format&fit=crop&w=400&q=80',
    },
    {
      title: 'Diabetes Test',
      icon: '🩺',
      desc: 'HbA1c, Glucose Fasting/Post Meal.',
      img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80',
    },
    {
      title: 'Health Packages',
      icon: '📦',
      desc: 'Custom packages for all age groups.',
      img: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=400&q=80',
    },
  ];

  const reviews = [
    {
      name: 'Irsa Asif',
      text: 'Quick service and very friendly staff. Got my reports same day!',
      image: 'https://randomuser.me/api/portraits/women/65.jpg',
    },
    {
      name: 'Mariyam Iftikhar',
      text: 'Clean lab, accurate results. Highly recommend for blood tests.',
      image: 'https://randomuser.me/api/portraits/men/75.jpg',
    },
    {
      name: 'Laiba Noor',
      text: 'Professional technicians and affordable packages. Will visit again.',
      image: 'https://randomuser.me/api/portraits/women/45.jpg',
    },
  ];

  return (
    <div style={containerStyle}>
      {/* Header */}
      <header style={headerStyle}>
        <h1>Esha MedixLab Diagnostics</h1>
        <p>Precision. Trust. Care.</p>
        <nav style={navStyle}>
          <a href="#home" style={linkStyle}>Home</a>
          <a href="#about" style={linkStyle}>About</a>
          <a href="#services" style={linkStyle}>Services</a>
          <a href="#reviews" style={linkStyle}>Reviews</a>
          <a href="#contact" style={linkStyle}>Contact</a>
        </nav>
      </header>

      {/* Home Section */}
      <section id="home" style={{ ...sectionStyle, textAlign: 'center' }}>
        <h2 style={{ ...sectionTitle, marginBottom: '10px' }}>Welcome to EshaMedixLab</h2>
        <p style={{ fontSize: '18px', maxWidth: '800px', margin: 'auto' }}>
          Your trusted partner in diagnostics — fast, reliable, and affordable testing services.
        </p>
        <img
          src={logo}
          alt="Lab"
          style={{ objectFit: 'cover', borderRadius: '10px', height: '400px', marginTop: '20px' }}
        />
      </section>

      {/* About Section */}
      <section id="about" style={sectionStyle}>
        <h2 style={sectionTitle}>About Me</h2>
        <p style={{ fontSize: '20px', lineHeight: '1.7' }}>
          At Esha MedixLab, we are committed to providing accurate and timely medical test results.
          With a team of certified lab technicians and pathologists, we ensure top-quality diagnostics.
          Our lab is equipped with cutting-edge technology for precision testing and patient care.
        </p>
      </section>

      {/* Services Section */}
      <section id="services" style={sectionStyle}>
        <h2 style={sectionTitle}>Our Services</h2>
        <div style={cardGrid}>
          {serviceCards.map((service, index) => (
            <div key={index} style={cardStyle}>
              <img
                src={service.img}
                alt={service.title}
                style={{
                  width: '100%',
                  height: '140px',
                  objectFit: 'cover',
                  borderRadius: '10px',
                  marginBottom: '15px',
                }}
              />
              <span style={iconStyle}>{service.icon}</span>
              <h3 style={{ fontSize: '20px', marginBottom: '10px', color: '#002f6c' }}>
                {service.title}
              </h3>
              <p style={{ fontSize: '15px', color: '#555' }}>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" style={sectionStyle}>
        <h2 style={sectionTitle}>Patient Reviews</h2>
        <div style={cardGrid}>
          {reviews.map((review, index) => (
            <div key={index} style={cardStyle}>
              <img
                src={review.image}
                alt={review.name}
                style={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  marginBottom: '15px',
                }}
              />
              <h3 style={{ fontSize: '18px', color: '#002f6c' }}>{review.name}</h3>
              <p style={{ fontSize: '15px', color: '#555', marginTop: '10px' }}>{review.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={footerStyle} id="contact">
        <p>© 2025 Esha MedixLab. All rights reserved.</p>
        <p>Email: contact@eshamedixlab.com | Phone: +91-1234567890</p>
      </footer>
    </div>
  );
}

export default Medi;

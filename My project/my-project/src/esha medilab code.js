 import React, { useEffect } from 'react';
import logo from './assets/eshapic.jpg';

function Medi() {
  useEffect(() => {
    const keyframes = `
      @keyframes backgroundPulse {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }

      @keyframes fadeInUp {
        0% {
          opacity: 0;
          transform: translateY(20px);
        }
        100% {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `;

    const style = document.createElement('style');
    style.innerHTML = keyframes;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const containerStyle = {
    fontFamily: "'Segoe UI', sans-serif",
    margin: 0,
    padding: 0,
    color: '#333',
    background: 'linear-gradient(-45deg, #e0f7fa, #ffffff, #e3f2fd, #f0f4f8)',
    backgroundSize: '400% 400%',
    animation: 'backgroundPulse 15s ease infinite',
  };

  const fadeInStyle = (delay = 0) => ({
    animation: `fadeInUp 1s ease-out both`,
    animationDelay: `${delay}s`,
  });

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
    transition: 'all 0.3s ease-in-out',
    border: '1px solid #e0e6f0',
    cursor: 'pointer',
  };

  const cardHoverStyle = {
    transform: 'translateY(-6px)',
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)',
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
      detailsUrl: 'https://example.com/blood-test',
    },
    {
      title: 'COVID-19 Test',
      icon: '🦠',
      desc: 'RT-PCR & Rapid Antigen tests available.',
      img: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=400&q=80',
      detailsUrl: 'https://example.com/covid19-test',
    },
    {
      title: 'Urine Analysis',
      icon: '🧪',
      desc: 'Detailed urine analysis & reporting.',
      img: 'https://images.unsplash.com/photo-1584270354949-fdb0b9b1f05b?auto=format&fit=crop&w=400&q=80',
      detailsUrl: 'https://example.com/urine-analysis',
    },
    {
      title: 'Thyroid Panel',
      icon: '🧬',
      desc: 'TSH, T3, T4 tests at best prices.',
      img: 'https://images.unsplash.com/photo-1579154204601-0c0b0638b09f?auto=format&fit=crop&w=400&q=80',
      detailsUrl: 'https://example.com/thyroid-panel',
    },
    {
      title: 'Diabetes Test',
      icon: '🩺',
      desc: 'HbA1c, Glucose Fasting/Post Meal.',
      img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80',
      detailsUrl: 'https://example.com/diabetes-test',
    },
    {
      title: 'Health Packages',
      icon: '📦',
      desc: 'Custom packages for all age groups.',
      img: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=400&q=80',
      detailsUrl: 'https://example.com/health-packages',
    },
  ];

  return (
    <div style={containerStyle}>
      {/* Header */}
      <header style={headerStyle}>
        <h1 style={fadeInStyle(0)}>Esha MedixLab Diagnostics</h1>
        <p style={fadeInStyle(0.2)}>Precision. Trust. Care.</p>
        <nav style={navStyle}>
          <a href="#about" style={linkStyle}>About</a>
          <a href="#services" style={linkStyle}>Services</a>
          <a href="#contact" style={linkStyle}>Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section style={{ ...sectionStyle, textAlign: 'center' }}>
        <h2 style={{ ...sectionTitle, ...fadeInStyle(0.3) }}>Welcome to EshaMedixLab</h2>
        <p style={{ fontSize: '18px', maxWidth: '800px', margin: 'auto', ...fadeInStyle(0.5) }}>
          Trusted medical diagnostics partner offering accurate results with advanced technology.
          Book your tests online and get results fast!
        </p>
        <img
          src={logo}
          alt="Lab"
          style={{
            objectFit: 'cover',
            borderRadius: '10px',
            height: '400px',
            marginTop: '20px',
            ...fadeInStyle(0.7),
          }}
        />
      </section>

      {/* About Section */}
      <section id="about" style={sectionStyle}>
        <h2 style={{ ...sectionTitle, ...fadeInStyle(0.3) }}>About Me</h2>
        <p style={{ fontSize: '20px', lineHeight: '1.7', ...fadeInStyle(0.5) }}>
          At Esha MedixLab, we are committed to providing accurate and timely medical test results.
          With a team of certified lab technicians and pathologists, we ensure top-quality diagnostics.
          Our lab is equipped with cutting-edge technology for precision testing and patient care.
        </p>
      </section>

      {/* Services Section */}
      <section id="services" style={sectionStyle}>
        <h2 style={{ ...sectionTitle, ...fadeInStyle(0.3) }}>Our Services</h2>
        <div style={cardGrid}>
          {serviceCards.map((service, index) => (
            <a
              key={index}
              href={service.detailsUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div
                style={{
                  ...cardStyle,
                  ...fadeInStyle(0.4 + index * 0.2),
                }}
                onMouseEnter={(e) => {
                  Object.assign(e.currentTarget.style, cardHoverStyle);
                }}
                onMouseLeave={(e) => {
                  Object.assign(e.currentTarget.style, cardStyle);
                }}
              >
                <img
                  src={service.img}
                  alt={service.title}        ic mainerror resolve kr doh />
                <h3 style={{ marginTop: '15px' }}>{service.icon} {service.title}</h3>
                <p style={{ fontSize: '16px', marginTop: '10px' }}>{service.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Contact Section (Optional placeholder) */}
      <section id="contact" style={sectionStyle}>
        <h2 style={{ ...sectionTitle, ...fadeInStyle(0.3) }}>Contact Us</h2>
        <p style={{ fontSize: '18px', textAlign: 'center', ...fadeInStyle(0.5) }}>
          📞 Call us at: <strong>+91-9876543210</strong><br />
          📧 Email: <strong>contact@eshamedixlab.com</strong>
        </p>
      </section>

      {/* Footer */}
      <footer style={footerStyle}>
        <p>© {new Date().getFullYear()} Esha MedixLab Diagnostics. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Medi;

                 

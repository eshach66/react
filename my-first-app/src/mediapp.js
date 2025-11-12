import React from 'react';

function Medi() {
  const containerStyle = {
    fontFamily: "'Segoe UI', sans-serif",
    backgroundColor: '#f4f7fa',
    margin: 0,
    padding: 0,
    color: '#333',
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
    backgroundColor: '#fff',
    borderRadius: '10px',
    padding: '20px',
    width: '280px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    textAlign: 'left',
  };

  const footerStyle = {
    backgroundColor: '#002f6c',
    color: 'white',
    padding: '30px 20px',
    marginTop: '60px',
    textAlign: 'center',
  };

  return (
    <div style={containerStyle}>
      {/* Header */}
      <header style={headerStyle}>
        <h1>MedixLab Diagnostics</h1>
        <p>Precision. Trust. Care.</p>
        <nav style={navStyle}>
          <a href="#about" style={linkStyle}>About</a>
          <a href="#services" style={linkStyle}>Services</a>
          <a href="#contact" style={linkStyle}>Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section style={{ ...sectionStyle, textAlign: 'center' }}>
        <h2 style={{ ...sectionTitle, marginBottom: '10px' }}>Welcome to MedixLab</h2>
        <p style={{ fontSize: '18px', maxWidth: '800px', margin: 'auto' }}>
          Trusted medical diagnostics partner offering accurate results with advanced technology. Book your tests online and get results fast!
        </p>
        <img
          src="https://images.unsplash.com/photo-1588776814546-ec7e135f0ef8"
          alt="Lab"
          style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '10px', marginTop: '30px' }}
        />
      </section>

      {/* About Section */}
      <section id="about" style={sectionStyle}>
        <h2 style={sectionTitle}>About Us</h2>
        <p style={{ fontSize: '17px', lineHeight: '1.7' }}>
          At MedixLab, we are committed to providing accurate and timely medical test results. With a team of certified lab technicians and pathologists, we ensure top-quality diagnostics. Our lab is equipped with cutting-edge technology for precision testing and patient care.
        </p>
      </section>

      {/* Services Section */}
      <section id="services" style={sectionStyle}>
        <h2 style={sectionTitle}>Our Services</h2>
        <div style={cardGrid}>
          {[
            { title: 'Blood Test', icon: '🩸', desc: 'Complete blood profile & disease markers.' },
            { title: 'COVID-19 Test', icon: '🦠', desc: 'RT-PCR & Rapid Antigen tests available.' },
            { title: 'Urine Analysis', icon: '🧪', desc: 'Detailed urine analysis & reporting.' },
            { title: 'Thyroid Panel', icon: '🧬', desc: 'TSH, T3, T4 tests at best prices.' },
            { title: 'Diabetes Test', icon: '🩺', desc: 'HbA1c, Glucose Fasting/Post Meal.' },
            { title: 'Health Packages', icon: '📦', desc: 'Custom packages for all age groups.' },
          ].map((service, index) => (
            <div key={index} style={cardStyle}>
              <h3 style={{ fontSize: '22px', marginBottom: '10px' }}>
                {service.icon} {service.title}
              </h3>
              <p style={{ fontSize: '15px' }}>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section style={sectionStyle}>
        <h2 style={sectionTitle}>What Our Patients Say</h2>
        <div style={cardGrid}>
          <div style={{ ...cardStyle, backgroundColor: '#f0f6ff' }}>
            <p>"Best lab experience I've ever had. Fast reports and friendly staff."</p>
            <p style={{ fontWeight: 'bold', marginTop: '10px' }}>— Ramesh P.</p>
          </div>
          <div style={{ ...cardStyle, backgroundColor: '#f0f6ff' }}>
            <p>"Got my COVID-19 test done quickly. Very professional!"</p>
            <p style={{ fontWeight: 'bold', marginTop: '10px' }}>— Anita D.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={sectionStyle}>
        <h2 style={sectionTitle}>Contact Us</h2>
        <p style={{ fontSize: '16px', textAlign: 'center' }}>
          📍 123 Health Street, Lab City<br />
          📞 +91 98765 43210<br />
          📧 support@medixlab.com
        </p>
      </section>

      {/* Footer */}
      <footer style={footerStyle}>
        <p>© 2025 MedixLab Diagnostics. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Medi;

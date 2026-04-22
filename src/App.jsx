import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink } from 'react-router-dom';
import './App.css';

// --- NAVBAR ---
const Navbar = () => (
  <nav className="navbar">
    <Link to="/" className="nav-logo">Garvirt.uz</Link>
    <ul className="nav-links">
      <li><NavLink to="/" style={({ isActive }) => isActive ? { background: '#2ecc71', color: '#111' } : {}}>Asosiy</NavLink></li>
      <li><NavLink to="/kurslar" style={({ isActive }) => isActive ? { background: '#2ecc71', color: '#111' } : {}}>Kurslar</NavLink></li>
      <li><NavLink to="/aloqa" style={({ isActive }) => isActive ? { background: '#2ecc71', color: '#111' } : {}}>Aloqa</NavLink></li>
    </ul>
  </nav>
);

// --- HOME SAHIFASI ---
const Home = () => (
  <div className="portfolio-container">
    <div className="portfolio-wrapper">
      <div className="sidebar">
        <div className="profile-img">
          <img src="https://via.placeholder.com/150" alt="Profile" style={{width: '100%'}} />
        </div>
        <h2>Muhammadiyor X.</h2>
        <div style={{display: 'flex', gap: '5px', justifyContent: 'center', margin: '15px 0'}}>
            <span style={{fontSize: '10px', background: '#2a2a2a', padding: '4px 8px', borderRadius: '5px'}}>Dasturchi</span>
            <span style={{fontSize: '10px', background: '#2a2a2a', padding: '4px 8px', borderRadius: '5px'}}>Dizayner</span>
        </div>
        <hr style={{borderColor: '#2a2a2a', margin: '20px 0'}} />
        <div style={{textAlign: 'left', fontSize: '13px'}}>
          <p style={{color: '#555', marginBottom: '5px'}}>EMAIL</p>
          <p style={{marginBottom: '15px', wordBreak: 'break-all'}}>muhammaddiyorxudoyberdiyev7@gmail.com</p>
        </div>
      </div>

      <div className="main-content">
        <section>
          <h1 className="section-title">Men haqimda</h1>
          <div className="green-line"></div>
          <p style={{color: '#aaa', lineHeight: '1.8', fontSize: '17px'}}>
            Men Muhammadiyor Xudoyberdiyev veb dasturchiman. Zamonaviy texnologiyalar yordamida sifatli va tezkor veb-saytlar yaratish bilan shug'ullanaman. 
            Hozirda ReactJS ekotizimida murakkab loyihalarni amalga oshirish va grafik dizayn yo'nalishida o'z mahoratimni oshirib kelmoqdaman.
          </p>
          <div style={{marginTop: '30px', display: 'flex', gap: '15px'}}>
            <Link to="/aloqa" className="btn-contact">Bog'lanish</Link>
            <Link to="/kurslar" className="btn-contact" style={{background: '#333', color: '#fff'}}>Kurslarni ko'rish</Link>
          </div>
        </section>
      </div>
    </div>
  </div>
);

// --- KURSLAR SAHIFASI ---
const Kurslar = () => (
  <div className="portfolio-container">
    <h1 className="section-title">O'quv Kurslari</h1>
    <div className="green-line"></div>
    <div className="skills-grid">
      <div className="skill-card">
        <div style={{fontSize: '30px'}}>🤖</div>
        <div>
          <h4 style={{margin: 0, color: '#2ecc71'}}>Sun'iy Intellekt</h4>
          <p style={{fontSize: '13px', color: '#888', marginTop: '5px'}}>Python va AI asoslari.</p>
          <p style={{fontSize: '18px', fontWeight: 'bold', marginTop: '10px'}}>200,000 so'm</p>
        </div>
      </div>
      <div className="skill-card">
        <div style={{fontSize: '30px'}}>🤖</div>
        <div>
          <h4 style={{margin: 0, color: '#0088cc'}}>Telegram Bot</h4>
          <p style={{fontSize: '13px', color: '#888', marginTop: '5px'}}>Professional botlar yaratish.</p>
          <p style={{fontSize: '18px', fontWeight: 'bold', marginTop: '10px'}}>100,000 so'm</p>
        </div>
      </div>
      <div className="skill-card">
        <div style={{fontSize: '30px'}}>💻</div>
        <div>
          <h4 style={{margin: 0, color: '#f1c40f'}}>Kompyuter Savodxonligi</h4>
          <p style={{fontSize: '13px', color: '#888', marginTop: '5px'}}>Office va Windows asoslari.</p>
          <p style={{fontSize: '18px', fontWeight: 'bold', marginTop: '10px'}}>300,000 so'm</p>
        </div>
      </div>
      <div className="skill-card">
        <div style={{fontSize: '30px'}}>💻</div>
        <div>
          <h4 style={{margin: 0, color: '#3498db'}}>Dasturlash</h4>
          <p style={{fontSize: '13px', color: '#888', marginTop: '5px'}}>HTML, CSS, JS va React.</p>
          <p style={{fontSize: '18px', fontWeight: 'bold', marginTop: '10px'}}>300,000 so'm</p>
        </div>
      </div>
    </div>
  </div>
);

// --- ALOQA SAHIFASI ---
const Aloqa = () => (
  <div className="portfolio-container" style={{textAlign: 'center'}}>
    <h1 className="section-title">Bog'lanish</h1>
    <div className="green-line" style={{margin: '0 auto 30px'}}></div>
    <div className="skills-grid" style={{maxWidth: '500px', margin: '0 auto'}}>
      <div className="skill-card" style={{flexDirection: 'column', padding: '30px', alignItems: 'center'}}>
        <h4 style={{color: '#2ecc71', marginBottom: '10px'}}>Telefon Raqam</h4>
        <p style={{fontSize: '24px', fontWeight: 'bold'}}>+998 (90) 123-45-67</p>
        <p style={{fontSize: '13px', color: '#555', marginTop: '10px'}}>Darslar bo'yicha qo'ng'iroq qiling</p>
      </div>
    </div>
  </div>
);

// --- FOOTER ---
const Footer = () => (
  <footer className="footer">
    <p>&copy; 2026 Muhammadiyor X. Barcha huquqlar himoyalangan.</p>
  </footer>
);

// --- ASOSIY APP ---
function App() {
  return (
    <Router>
      <div className="layout">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/kurslar" element={<Kurslar />} />
          <Route path="/aloqa" element={<Aloqa />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
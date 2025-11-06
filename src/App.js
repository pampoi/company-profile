import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DarkModeProvider } from './contexts/DarkModeContext';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Services from './components/Services/Services';
import Team from './components/Team/Team';
import Testimonials from './components/Testimonials/Testimonials';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import ScrollToTop from './components/ScrollToTop';
import './App.css';

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Team />
      <Testimonials />
      <Contact />
    </>
  );
}

function AboutPage() {
  return (
    <div style={{ paddingTop: '120px', minHeight: '100vh' }}>
      <div className="container">
        <h1>About Us</h1>
        <p>Detailed about page content coming soon...</p>
      </div>
    </div>
  );
}

function ServicesPage() {
  return (
    <div style={{ paddingTop: '120px', minHeight: '100vh' }}>
      <div className="container">
        <h1>Our Services</h1>
        <p>Detailed services page content coming soon...</p>
      </div>
    </div>
  );
}

function ContactPage() {
  return (
    <div style={{ paddingTop: '120px', minHeight: '100vh' }}>
      <div className="container">
        <h1>Contact Us</h1>
        <p>Detailed contact page content coming soon...</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <DarkModeProvider>
      <Router>
        <ScrollToTop />
        <div className="App">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </DarkModeProvider>
  );
}

export default App;
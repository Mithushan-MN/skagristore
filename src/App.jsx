import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import Hero from './Hero';
import Products from './Products';
import Features from './Features'; // <--- Import here
import ProductDetail from './ProductDetail';
import About from './About';
import Contact from './Contact';
import Footer from './Footer';

const Home = () => (
  <>
    <Hero />
    <Products />
    <About />
    <Features /> 
    <Contact />
  </>
);

function App() {
  return (
    <Router>
      <div className="font-sans text-gray-900 antialiased selection:bg-green-200">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetail />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
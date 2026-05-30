/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Admin from './pages/Admin';
import Login from './pages/Login';
import Navbar from './components/Navbar';
import CircuitBackground from './components/CircuitBackground';
import ScrollToTop from './components/ScrollToTop';
import { motion, AnimatePresence } from 'motion/react';
import { ThemeProvider } from './lib/ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="relative min-h-screen mesh-gradient">
          <CircuitBackground />
          <div className="relative z-10 flex flex-col min-h-screen">
            <Navbar />
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/login" element={<Login />} />
              </Routes>
            </AnimatePresence>
            
            <ScrollToTop />
            
            <footer className="footer-style">
              <p className="text-sm font-mono tracking-wider uppercase">
                Fuad Hasan © {new Date().getFullYear()} — Future Tech Specialist
              </p>
            </footer>
          </div>
        </div>
      </Router>
    </ThemeProvider>
  );
}


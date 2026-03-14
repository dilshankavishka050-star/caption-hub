import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TopNavBar from './components/TopNavBar';
import Footer from './components/Footer';
import Home from './pages/Home';
import InstagramTool from './pages/InstagramTool';
import LoveCaptions from './pages/LoveCaptions';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <TopNavBar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/instagram" element={<InstagramTool />} />
            <Route path="/love-captions" element={<LoveCaptions />} />
            {/* Fallbacks */}
            <Route path="*" element={<Home />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

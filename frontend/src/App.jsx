import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? 'dark-mode-app' : 'light-mode-app'}>
      <Router>
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <div className="main-container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<div className="about"><h2>Biz haqimizda</h2><p>Bu do'kon eng sifatli mahsulotlarni sotadi.</p></div>} />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;
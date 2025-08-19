import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import BolusCalculatorPage from './pages/BolusCalculatorPage';
import WarsawCalculatorPage from './pages/WarsawCalculatorPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/bolus" element={<BolusCalculatorPage />} />
            <Route path="/warsaw" element={<WarsawCalculatorPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

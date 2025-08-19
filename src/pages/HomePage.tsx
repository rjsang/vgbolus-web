import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage: React.FC = () => {
  return (
    <div className="home-page">
      <div className="hero-section">
        <h1>VgBolus Calculator</h1>
        <p className="hero-subtitle">
          Educational insulin bolus calculation tool for carbohydrate, protein, and fat content
        </p>
      </div>

      <div className="methods-grid">
        <div className="method-card">
          <h2>Method A (Dual Bolus)</h2>
          <div className="method-details">
            <p><strong>Best for:</strong> High fat (&gt;40g) and high protein (&gt;25g) meals</p>
            <p><strong>Approach:</strong> Increases carb equivalent by 32.5%</p>
            <p><strong>Delivery:</strong> 50/50 split over 2.5 hours</p>
          </div>
          <Link to="/bolus" className="method-button">
            Use Method A
          </Link>
        </div>

        <div className="method-card">
          <h2>Warsaw Method</h2>
          <div className="method-details">
            <p><strong>Best for:</strong> General protein and fat calculations</p>
            <p><strong>Approach:</strong> (Protein + Fat calories) ÷ 10 formula</p>
            <p><strong>Delivery:</strong> Extended over 3-8 hours</p>
          </div>
          <Link to="/warsaw" className="method-button">
            Use Warsaw Method
          </Link>
        </div>
      </div>

      <div className="info-section">
        <div className="warning-card">
          <h3>⚠️ Important Medical Disclaimer</h3>
          <p>
            This application is designed for educational purposes only. The calculations 
            provided should never be used for actual medical decisions. Always consult 
            with your healthcare provider, certified diabetes educator, or endocrinologist 
            before making any changes to your insulin regimen.
          </p>
        </div>

        <div className="about-section">
          <h3>About These Methods</h3>
          <p>
            Both calculation methods are based on published medical research for handling 
            the delayed glucose response from protein and fat in meals. These methods help 
            account for the extended impact that protein and fat can have on blood glucose 
            levels beyond the immediate carbohydrate response.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
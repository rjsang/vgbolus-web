import React from 'react';
import { BolusResponse } from '../types/api';
import './BolusResults.css';

interface BolusResultsProps {
  result: BolusResponse;
  methodName: string;
}

const BolusResults: React.FC<BolusResultsProps> = ({ result, methodName }) => {
  const formatDuration = (minutes: number): string => {
    if (minutes === 0) return 'No extended bolus';
    
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    
    if (hours === 0) {
      return `${remainingMinutes} minutes`;
    } else if (remainingMinutes === 0) {
      return `${hours} hour${hours > 1 ? 's' : ''}`;
    } else {
      return `${hours} hour${hours > 1 ? 's' : ''} ${remainingMinutes} minutes`;
    }
  };

  const hasExtended = result.extendedCarbs > 0;

  return (
    <div className="bolus-results">
      <h3>Calculation Results ({methodName})</h3>
      
      <div className="results-grid">
        <div className="result-card primary">
          <div className="result-label">Upfront Bolus</div>
          <div className="result-value">{result.upfrontCarbs.toFixed(1)}g</div>
          <div className="result-description">
            Carbohydrate equivalent for immediate bolus
          </div>
        </div>

        {hasExtended && (
          <>
            <div className="result-card secondary">
              <div className="result-label">Extended Bolus</div>
              <div className="result-value">{result.extendedCarbs.toFixed(1)}g</div>
              <div className="result-description">
                Carbohydrate equivalent for extended delivery
              </div>
            </div>

            <div className="result-card duration">
              <div className="result-label">Extension Duration</div>
              <div className="result-value">{formatDuration(result.extendDurationMinutes)}</div>
              <div className="result-description">
                Recommended extended bolus duration
              </div>
            </div>
          </>
        )}

        {!hasExtended && (
          <div className="result-card info">
            <div className="result-label">Bolus Type</div>
            <div className="result-value">Standard</div>
            <div className="result-description">
              No extended bolus recommended for this meal
            </div>
          </div>
        )}
      </div>

      <div className="warning-box">
        <strong>⚠️ Educational Use Only</strong>
        <p>
          These calculations are for educational purposes only. Always consult with your 
          healthcare provider before making any insulin dosing decisions.
        </p>
      </div>
    </div>
  );
};

export default BolusResults;
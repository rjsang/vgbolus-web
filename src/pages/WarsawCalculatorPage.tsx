import React, { useState } from 'react';
import NutritionForm from '../components/NutritionForm';
import BolusResults from '../components/BolusResults';
import { bolusApi } from '../services/api';
import { WarsawRequest, BolusResponse } from '../types/api';

const WarsawCalculatorPage: React.FC = () => {
  const [result, setResult] = useState<BolusResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = async (formData: WarsawRequest) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const calculationResult = await bolusApi.calculateWarsaw(formData);
      setResult(calculationResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while calculating');
      setResult(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewCalculation = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="calculator-page">
      <div className="page-header">
        <h1>Warsaw Method Calculator</h1>
        <p className="method-description">
          General protein and fat calculation using the Warsaw formula: 
          (protein + fat calories) ÷ 10, with extended delivery over 3-8 hours 
          based on meal composition.
        </p>
      </div>

      {error && (
        <div className="error-banner">
          <strong>Error:</strong> {error}
        </div>
      )}

      {!result && (
        <NutritionForm 
          onSubmit={handleCalculate}
          isLoading={isLoading}
          methodName="Warsaw Method"
        />
      )}

      {result && (
        <div>
          <BolusResults result={result} methodName="Warsaw Method" />
          <div className="new-calculation">
            <button onClick={handleNewCalculation} className="secondary-button">
              New Calculation
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default WarsawCalculatorPage;
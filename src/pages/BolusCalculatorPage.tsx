import React, { useState } from 'react';
import NutritionForm from '../components/NutritionForm';
import BolusResults from '../components/BolusResults';
import { bolusApi } from '../services/api';
import { BolusRequest, BolusResponse } from '../types/api';

const BolusCalculatorPage: React.FC = () => {
  const [result, setResult] = useState<BolusResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = async (formData: BolusRequest) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const calculationResult = await bolusApi.calculateBolus(formData);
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
        <h1>Method A (Dual Bolus) Calculator</h1>
        <p className="method-description">
          For meals with high fat (&gt;40g) and high protein (&gt;25g) content. 
          This method increases carbohydrate equivalents by 32.5% and splits delivery 
          50/50 over 2.5 hours.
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
          methodName="Method A"
        />
      )}

      {result && (
        <div>
          <BolusResults result={result} methodName="Method A" />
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

export default BolusCalculatorPage;
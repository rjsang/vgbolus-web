import React, { useState } from 'react';
import './NutritionForm.css';

interface NutritionFormProps {
  onSubmit: (data: { carbohydrateGrams: number; fatGrams: number; proteinGrams: number }) => void;
  isLoading?: boolean;
  methodName: string;
}

const NutritionForm: React.FC<NutritionFormProps> = ({ onSubmit, isLoading = false, methodName }) => {
  const [carbohydrateGrams, setCarbohydrateGrams] = useState<string>('');
  const [fatGrams, setFatGrams] = useState<string>('');
  const [proteinGrams, setProteinGrams] = useState<string>('');
  const [errors, setErrors] = useState<string[]>([]);

  const validateForm = (): boolean => {
    const newErrors: string[] = [];

    const carbs = parseFloat(carbohydrateGrams);
    const fat = parseFloat(fatGrams);
    const protein = parseFloat(proteinGrams);

    if (isNaN(carbs) || carbs < 0) {
      newErrors.push('Carbohydrates must be a non-negative number');
    }
    if (isNaN(fat) || fat < 0) {
      newErrors.push('Fat must be a non-negative number');
    }
    if (isNaN(protein) || protein < 0) {
      newErrors.push('Protein must be a non-negative number');
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit({
        carbohydrateGrams: parseFloat(carbohydrateGrams),
        fatGrams: parseFloat(fatGrams),
        proteinGrams: parseFloat(proteinGrams),
      });
    }
  };

  return (
    <div className="nutrition-form">
      <h2>{methodName} Calculation</h2>
      
      {errors.length > 0 && (
        <div className="error-list">
          {errors.map((error, index) => (
            <div key={index} className="error-message">{error}</div>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="carbohydrates">
            Carbohydrates (grams) <span className="required">*</span>
          </label>
          <input
            type="number"
            id="carbohydrates"
            value={carbohydrateGrams}
            onChange={(e) => setCarbohydrateGrams(e.target.value)}
            placeholder="Enter carbohydrate grams"
            min="0"
            step="0.1"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="fat">
            Fat (grams) <span className="required">*</span>
          </label>
          <input
            type="number"
            id="fat"
            value={fatGrams}
            onChange={(e) => setFatGrams(e.target.value)}
            placeholder="Enter fat grams"
            min="0"
            step="0.1"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="protein">
            Protein (grams) <span className="required">*</span>
          </label>
          <input
            type="number"
            id="protein"
            value={proteinGrams}
            onChange={(e) => setProteinGrams(e.target.value)}
            placeholder="Enter protein grams"
            min="0"
            step="0.1"
            required
          />
        </div>

        <button 
          type="submit" 
          className="calculate-button"
          disabled={isLoading}
        >
          {isLoading ? 'Calculating...' : 'Calculate Bolus'}
        </button>
      </form>
    </div>
  );
};

export default NutritionForm;
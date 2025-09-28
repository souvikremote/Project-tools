import React, { useState } from 'react';
import CalculatorForm from './components/CalculatorForm';
import ResultsDisplay from './components/ResultsDisplay';

function App() {
  const [calculationResult, setCalculationResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleCalculate = async (formData) => {
    setIsLoading(true);
    setError(null);
    setCalculationResult(null);

    try {
      // The vite.config.js proxy will forward this request to the backend.
      const response = await fetch('/api/calculate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch calculation results.');
      }

      const data = await response.json();
      setCalculationResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Cost of Living Calculator (COLC)</h1>
          <p className="text-gray-600 mt-1">Compare real cost of living across India — using free & open data.</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <CalculatorForm onCalculate={handleCalculate} isLoading={isLoading} />
          </div>
          <div className="md:col-span-2">
            {isLoading && <p>Calculating...</p>}
            {error && <p className="text-red-500">{error}</p>}
            {calculationResult && <ResultsDisplay result={calculationResult} />}
          </div>
        </div>
      </main>

      <footer className="bg-white mt-12 py-6 border-t">
        <div className="container mx-auto px-4 text-center text-gray-500">
          <p>Data sources: MoSPI • data.gov.in • Kaggle (for rent bootstrapping)</p>
          <p className="text-sm mt-2">This is a scaffolded project. All data is currently from placeholders.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
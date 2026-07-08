import { useState } from 'react';
import Header from '@/components/Header';
import CalculatorPanel from '@/components/CalculatorPanel';
import ResultsPanel from '@/components/ResultsPanel';
import Footer from '@/components/Footer';
import { CalculationResult } from '@/lib/physics';

/**
 * Home Page - Physics Calculator
 * Design Philosophy: Minimalist Laboratory
 * Layout: Asymmetric two-column (input left, results right)
 * Mobile: Stacked with tabs for input/results
 */

export default function Home() {
  const [selectedCalculator, setSelectedCalculator] = useState<string>('velocity');
  const [inputs, setInputs] = useState<Record<string, number>>({});
  const [result, setResult] = useState<CalculationResult | null>(null);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="container mx-auto py-8 flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Calculator Input */}
          <div className="lg:col-span-1">
            <CalculatorPanel
              selectedCalculator={selectedCalculator}
              onSelectCalculator={setSelectedCalculator}
              inputs={inputs}
              onInputChange={setInputs}
              onCalculate={setResult}
            />
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-2">
            <ResultsPanel result={result} selectedCalculator={selectedCalculator} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

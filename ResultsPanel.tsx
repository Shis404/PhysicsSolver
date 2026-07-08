import { CalculationResult } from '@/lib/physics';

/**
 * ResultsPanel Component
 * Design Philosophy: Minimalist Laboratory
 * Features: Display calculation results with formula and description
 */

interface ResultsPanelProps {
  result: CalculationResult | null;
  selectedCalculator: string;
}

export default function ResultsPanel({
  result,
  selectedCalculator,
}: ResultsPanelProps) {
  if (!result) {
    return (
      <div className="calc-card p-8 flex items-center justify-center min-h-96 bg-gradient-to-br from-muted/30 to-muted/10">
        <div className="text-center">
          <div className="text-6xl mb-4 opacity-20">∑</div>
          <p className="text-muted-foreground text-lg">
            Enter values to see calculation results
          </p>
          <p className="text-muted-foreground text-sm mt-2">
            Results will appear here with formulas and detailed explanations
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Main Result */}
      <div className="calc-card p-6 bg-gradient-to-br from-accent/5 to-accent/10">
        <p className="text-sm text-muted-foreground mb-2">Result</p>
        <div className="calc-result">
          {result.value.toFixed(6).replace(/\.?0+$/, '')}
          <span className="text-lg ml-2 text-accent">{result.unit}</span>
        </div>
        <p className="text-sm text-foreground mt-4 font-medium">
          {result.description}
        </p>
      </div>

      {/* Formula */}
      <div className="calc-card p-6">
        <p className="text-sm text-muted-foreground mb-3">Formula</p>
        <div className="calc-formula">
          {result.formula}
        </div>
      </div>

      {/* Details */}
      <div className="calc-card p-6">
        <p className="text-sm text-muted-foreground mb-3">Details</p>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-muted-foreground">Calculation ID</span>
            <span className="font-mono text-foreground">{selectedCalculator}</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-muted-foreground">Unit</span>
            <span className="font-mono text-foreground">{result.unit}</span>
          </div>
        </div>
      </div>

      {/* Scientific Notation */}
      <div className="calc-card p-6 bg-muted/30">
        <p className="text-sm text-muted-foreground mb-2">Scientific Notation</p>
        <p className="font-mono text-foreground">
          {result.value.toExponential(6)}
        </p>
      </div>

      {/* Copy Result */}
      <button
        onClick={() => {
          const text = `${result.value.toFixed(6)} ${result.unit}`;
          navigator.clipboard.writeText(text);
        }}
        className="w-full calc-card p-4 text-center font-medium text-accent hover:bg-accent/5 transition-colors"
      >
        Copy Result
      </button>
    </div>
  );
}

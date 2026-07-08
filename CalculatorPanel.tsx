import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  mechanics,
  thermodynamics,
  optics,
  electricity,
  modernPhysics,
  waves,
  gravitation,
  CalculationResult,
} from '@/lib/physics';

/**
 * CalculatorPanel Component
 * Design Philosophy: Minimalist Laboratory
 * Features: Category selection, calculator selection, input fields
 */

interface CalculatorPanelProps {
  selectedCalculator: string;
  onSelectCalculator: (id: string) => void;
  inputs: Record<string, number>;
  onInputChange: (inputs: Record<string, number>) => void;
  onCalculate: (result: CalculationResult | null) => void;
}

const calculatorCategories = [
  {
    name: 'Mechanics',
    id: 'mechanics',
    calculators: [
      { id: 'velocity', label: 'Velocity', inputs: ['distance', 'time'] },
      { id: 'acceleration', label: 'Acceleration', inputs: ['initialVelocity', 'finalVelocity', 'time'] },
      { id: 'force', label: 'Force', inputs: ['mass', 'acceleration'] },
      { id: 'kineticEnergy', label: 'Kinetic Energy', inputs: ['mass', 'velocity'] },
      { id: 'potentialEnergy', label: 'Potential Energy', inputs: ['mass', 'height'] },
      { id: 'work', label: 'Work', inputs: ['force', 'distance'] },
      { id: 'power', label: 'Power', inputs: ['work', 'time'] },
      { id: 'momentum', label: 'Momentum', inputs: ['mass', 'velocity'] },
      { id: 'projectileRange', label: 'Projectile Range', inputs: ['initialVelocity', 'angle'] },
      { id: 'circularVelocity', label: 'Circular Velocity', inputs: ['radius', 'period'] },
    ],
  },
  {
    name: 'Thermodynamics',
    id: 'thermodynamics',
    calculators: [
      { id: 'celsiusToFahrenheit', label: 'Celsius to Fahrenheit', inputs: ['celsius'] },
      { id: 'celsiusToKelvin', label: 'Celsius to Kelvin', inputs: ['celsius'] },
      { id: 'heatEnergy', label: 'Heat Energy', inputs: ['mass', 'specificHeat', 'tempChange'] },
      { id: 'pressure', label: 'Pressure', inputs: ['force', 'area'] },
      { id: 'entropy', label: 'Entropy', inputs: ['heatTransfer', 'temperature'] },
    ],
  },
  {
    name: 'Optics',
    id: 'optics',
    calculators: [
      { id: 'snellsLaw', label: "Snell's Law", inputs: ['n1', 'angle1', 'n2'] },
      { id: 'lensFormula', label: 'Lens Formula', inputs: ['focalLength', 'objectDistance'] },
      { id: 'magnification', label: 'Magnification', inputs: ['objectHeight', 'imageHeight'] },
      { id: 'wavelength', label: 'Wavelength', inputs: ['frequency'] },
      { id: 'frequency', label: 'Frequency', inputs: ['wavelength'] },
      { id: 'dopplerEffect', label: 'Doppler Effect', inputs: ['sourceFrequency', 'observerVelocity', 'sourceVelocity'] },
    ],
  },
  {
    name: 'Electricity',
    id: 'electricity',
    calculators: [
      { id: 'ohmsLaw', label: "Ohm's Law", inputs: ['voltage', 'resistance'] },
      { id: 'power', label: 'Power', inputs: ['voltage', 'current'] },
      { id: 'energy', label: 'Energy', inputs: ['power', 'time'] },
      { id: 'resistance', label: 'Resistance', inputs: ['resistivity', 'length', 'area'] },
      { id: 'capacitance', label: 'Capacitance', inputs: ['charge', 'voltage'] },
      { id: 'coulombsLaw', label: "Coulomb's Law", inputs: ['charge1', 'charge2', 'distance'] },
      { id: 'magneticForce', label: 'Magnetic Force', inputs: ['charge', 'velocity', 'magneticField'] },
    ],
  },
  {
    name: 'Modern Physics',
    id: 'modernPhysics',
    calculators: [
      { id: 'einsteinMassEnergy', label: 'E=mc²', inputs: ['mass'] },
      { id: 'photonEnergy', label: 'Photon Energy', inputs: ['frequency'] },
      { id: 'deBroglieWavelength', label: 'de Broglie Wavelength', inputs: ['mass', 'velocity'] },
    ],
  },
  {
    name: 'Waves',
    id: 'waves',
    calculators: [
      { id: 'periodFromFrequency', label: 'Period', inputs: ['frequency'] },
      { id: 'frequencyFromPeriod', label: 'Frequency', inputs: ['period'] },
      { id: 'waveSpeed', label: 'Wave Speed', inputs: ['frequency', 'wavelength'] },
      { id: 'simplePendulumPeriod', label: 'Pendulum Period', inputs: ['length'] },
      { id: 'springOscillationPeriod', label: 'Spring Period', inputs: ['mass', 'springConstant'] },
    ],
  },
  {
    name: 'Gravitation',
    id: 'gravitation',
    calculators: [
      { id: 'gravitationalForce', label: 'Gravitational Force', inputs: ['mass1', 'mass2', 'distance'] },
      { id: 'orbitalVelocity', label: 'Orbital Velocity', inputs: ['mass', 'radius'] },
      { id: 'escapeVelocity', label: 'Escape Velocity', inputs: ['mass', 'radius'] },
    ],
  },
];

const inputLabels: Record<string, string> = {
  distance: 'Distance (m)',
  time: 'Time (s)',
  initialVelocity: 'Initial Velocity (m/s)',
  finalVelocity: 'Final Velocity (m/s)',
  mass: 'Mass (kg)',
  acceleration: 'Acceleration (m/s²)',
  velocity: 'Velocity (m/s)',
  height: 'Height (m)',
  force: 'Force (N)',
  work: 'Work (J)',
  power: 'Power (W)',
  radius: 'Radius (m)',
  period: 'Period (s)',
  angle: 'Angle (°)',
  celsius: 'Celsius (°C)',
  specificHeat: 'Specific Heat (J/kg⋅K)',
  tempChange: 'Temperature Change (K)',
  area: 'Area (m²)',
  heatTransfer: 'Heat Transfer (J)',
  temperature: 'Temperature (K)',
  n1: 'Refractive Index 1',
  angle1: 'Angle 1 (°)',
  n2: 'Refractive Index 2',
  focalLength: 'Focal Length (cm)',
  objectDistance: 'Object Distance (cm)',
  objectHeight: 'Object Height (cm)',
  imageHeight: 'Image Height (cm)',
  frequency: 'Frequency (Hz)',
  wavelength: 'Wavelength (m)',
  sourceFrequency: 'Source Frequency (Hz)',
  observerVelocity: 'Observer Velocity (m/s)',
  sourceVelocity: 'Source Velocity (m/s)',
  voltage: 'Voltage (V)',
  resistance: 'Resistance (Ω)',
  current: 'Current (A)',
  resistivity: 'Resistivity (Ω⋅m)',
  length: 'Length (m)',
  charge: 'Charge (C)',
  charge1: 'Charge 1 (C)',
  charge2: 'Charge 2 (C)',
  magneticField: 'Magnetic Field (T)',
  mass1: 'Mass 1 (kg)',
  mass2: 'Mass 2 (kg)',
  springConstant: 'Spring Constant (N/m)'
};

export default function CalculatorPanel({
  selectedCalculator,
  onSelectCalculator,
  inputs,
  onInputChange,
  onCalculate,
}: CalculatorPanelProps) {
  const [expandedCategory, setExpandedCategory] = useState<string>('mechanics');

  const selectedCalcData = calculatorCategories
    .flatMap((cat) => cat.calculators)
    .find((calc) => calc.id === selectedCalculator);

  const handleInputChange = (key: string, value: string) => {
    const numValue = parseFloat(value) || 0;
    const newInputs = { ...inputs, [key]: numValue };
    onInputChange(newInputs);

    // Auto-calculate
    if (selectedCalcData && selectedCalcData.inputs.every((inp) => newInputs[inp] !== undefined && newInputs[inp] !== 0)) {
      performCalculation(newInputs);
    }
  };

  const performCalculation = (inputValues: Record<string, number>) => {
    try {
      let result: CalculationResult | null = null;

      // Find and execute the calculator function
      for (const category of calculatorCategories) {
        const categoryKey = category.id as keyof typeof calculatorModules;
        const module = calculatorModules[categoryKey];
        if (module && module[selectedCalculator as keyof typeof module]) {
          const fn = module[selectedCalculator as keyof typeof module] as Function;
          const args = selectedCalcData?.inputs.map((inp) => inputValues[inp]) || [];
          result = fn(...args);
          break;
        }
      }

      onCalculate(result);
    } catch (error) {
      console.error('Calculation error:', error);
      onCalculate(null);
    }
  };

  const calculatorModules = {
    mechanics,
    thermodynamics,
    optics,
    electricity,
    modernPhysics,
    waves,
    gravitation,
  };

  return (
    <div className="space-y-4">
      {/* Categories */}
      {calculatorCategories.map((category) => (
        <div key={category.id} className="calc-card p-4">
          <button
            onClick={() =>
              setExpandedCategory(
                expandedCategory === category.id ? '' : category.id
              )
            }
            className="w-full flex items-center justify-between hover:bg-muted/50 p-2 rounded transition-colors"
          >
            <h3 className="font-semibold text-primary" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {category.name}
            </h3>
            <ChevronDown
              className={`w-5 h-5 transition-transform ${
                expandedCategory === category.id ? 'rotate-180' : ''
              }`}
            />
          </button>

          {expandedCategory === category.id && (
            <div className="mt-3 space-y-2 border-t border-border pt-3">
              {category.calculators.map((calc) => (
                <button
                  key={calc.id}
                  onClick={() => {
                    onSelectCalculator(calc.id);
                    onInputChange({});
                    onCalculate(null);
                  }}
                  className={`w-full text-left px-3 py-2 rounded text-sm transition-all ${
                    selectedCalculator === calc.id
                      ? 'bg-accent text-accent-foreground font-medium'
                      : 'hover:bg-muted text-foreground'
                  }`}
                >
                  {calc.label}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}

      {/* Input Fields */}
      {selectedCalcData && (
        <div className="calc-card p-4">
          <h4 className="font-semibold text-primary mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            {selectedCalcData.label}
          </h4>
          <div className="space-y-3">
            {selectedCalcData.inputs.map((inputKey) => (
              <div key={inputKey}>
                <label className="calc-label">
                  {inputLabels[inputKey] || inputKey}
                </label>
                <input
                  type="number"
                  value={inputs[inputKey] || ''}
                  onChange={(e) => handleInputChange(inputKey, e.target.value)}
                  placeholder="Enter value"
                  className="calc-input"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

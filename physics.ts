/**
 * Physics Calculator Utilities
 * Comprehensive collection of physics formulas and calculations
 * Design Philosophy: Minimalist Laboratory - precise, functional, scientific
 */

export interface CalculationResult {
  value: number;
  unit: string;
  formula: string;
  description: string;
}

export interface CalculatorInput {
  [key: string]: number;
}

// ============================================================================
// MECHANICS
// ============================================================================

export const mechanics = {
  velocity: (distance: number, time: number): CalculationResult => ({
    value: distance / time,
    unit: 'm/s',
    formula: 'v = d / t',
    description: 'Average velocity',
  }),

  acceleration: (
    initialVelocity: number,
    finalVelocity: number,
    time: number
  ): CalculationResult => ({
    value: (finalVelocity - initialVelocity) / time,
    unit: 'm/s²',
    formula: 'a = (v_f - v_i) / t',
    description: 'Acceleration',
  }),

  force: (mass: number, acceleration: number): CalculationResult => ({
    value: mass * acceleration,
    unit: 'N',
    formula: 'F = m × a',
    description: "Newton's Second Law",
  }),

  kineticEnergy: (mass: number, velocity: number): CalculationResult => ({
    value: 0.5 * mass * velocity * velocity,
    unit: 'J',
    formula: 'KE = ½ m × v²',
    description: 'Kinetic Energy',
  }),

  potentialEnergy: (
    mass: number,
    height: number,
    gravity: number = 9.81
  ): CalculationResult => ({
    value: mass * gravity * height,
    unit: 'J',
    formula: 'PE = m × g × h',
    description: 'Gravitational Potential Energy',
  }),

  work: (force: number, distance: number): CalculationResult => ({
    value: force * distance,
    unit: 'J',
    formula: 'W = F × d',
    description: 'Work Done',
  }),

  power: (work: number, time: number): CalculationResult => ({
    value: work / time,
    unit: 'W',
    formula: 'P = W / t',
    description: 'Power',
  }),

  momentum: (mass: number, velocity: number): CalculationResult => ({
    value: mass * velocity,
    unit: 'kg⋅m/s',
    formula: 'p = m × v',
    description: 'Linear Momentum',
  }),

  projectileRange: (
    initialVelocity: number,
    angle: number,
    gravity: number = 9.81
  ): CalculationResult => {
    const angleRad = (angle * Math.PI) / 180;
    return {
      value:
        (initialVelocity * initialVelocity * Math.sin(2 * angleRad)) / gravity,
      unit: 'm',
      formula: 'R = (v₀² × sin(2θ)) / g',
      description: 'Projectile Range',
    };
  },

  circularVelocity: (radius: number, period: number): CalculationResult => ({
    value: (2 * Math.PI * radius) / period,
    unit: 'm/s',
    formula: 'v = 2πr / T',
    description: 'Circular Motion Velocity',
  }),
};

// ============================================================================
// THERMODYNAMICS
// ============================================================================

export const thermodynamics = {
  celsiusToFahrenheit: (celsius: number): CalculationResult => ({
    value: (celsius * 9) / 5 + 32,
    unit: '°F',
    formula: 'F = (C × 9/5) + 32',
    description: 'Celsius to Fahrenheit',
  }),

  celsiusToKelvin: (celsius: number): CalculationResult => ({
    value: celsius + 273.15,
    unit: 'K',
    formula: 'K = C + 273.15',
    description: 'Celsius to Kelvin',
  }),

  heatEnergy: (mass: number, specificHeat: number, tempChange: number): CalculationResult => ({
    value: mass * specificHeat * tempChange,
    unit: 'J',
    formula: 'Q = m × c × ΔT',
    description: 'Heat Energy',
  }),

  pressure: (force: number, area: number): CalculationResult => ({
    value: force / area,
    unit: 'Pa',
    formula: 'P = F / A',
    description: 'Pressure',
  }),

  idealGasLaw: (pressure: number, volume: number, temperature: number): CalculationResult => ({
    value: (pressure * volume) / temperature,
    unit: 'mol',
    formula: 'n = (P × V) / (R × T)',
    description: 'Ideal Gas Law (moles)',
  }),

  entropy: (heatTransfer: number, temperature: number): CalculationResult => ({
    value: heatTransfer / temperature,
    unit: 'J/K',
    formula: 'ΔS = Q / T',
    description: 'Change in Entropy',
  }),
};

// ============================================================================
// OPTICS
// ============================================================================

export const optics = {
  snellsLaw: (n1: number, angle1: number, n2: number): CalculationResult => {
    const angle1Rad = (angle1 * Math.PI) / 180;
    const sinAngle2 = (n1 * Math.sin(angle1Rad)) / n2;
    const angle2Rad = Math.asin(Math.min(sinAngle2, 1));
    const angle2 = (angle2Rad * 180) / Math.PI;
    return {
      value: angle2,
      unit: '°',
      formula: 'n₁ sin(θ₁) = n₂ sin(θ₂)',
      description: "Snell's Law - Refraction Angle",
    };
  },

  lensFormula: (focalLength: number, objectDistance: number): CalculationResult => {
    const imageDistance = (focalLength * objectDistance) / (objectDistance - focalLength);
    return {
      value: imageDistance,
      unit: 'cm',
      formula: '1/f = 1/u + 1/v',
      description: 'Lens Formula - Image Distance',
    };
  },

  magnification: (objectHeight: number, imageHeight: number): CalculationResult => ({
    value: imageHeight / objectHeight,
    unit: '',
    formula: 'm = h_i / h_o',
    description: 'Magnification',
  }),

  wavelength: (frequency: number, speed: number = 3e8): CalculationResult => ({
    value: speed / frequency,
    unit: 'm',
    formula: 'λ = c / f',
    description: 'Wavelength',
  }),

  frequency: (wavelength: number, speed: number = 3e8): CalculationResult => ({
    value: speed / wavelength,
    unit: 'Hz',
    formula: 'f = c / λ',
    description: 'Frequency',
  }),

  dopplerEffect: (
    sourceFrequency: number,
    observerVelocity: number,
    sourceVelocity: number,
    soundSpeed: number = 343
  ): CalculationResult => ({
    value:
      sourceFrequency *
      ((soundSpeed + observerVelocity) / (soundSpeed - sourceVelocity)),
    unit: 'Hz',
    formula: "f' = f × (v_observer + v_sound) / (v_sound - v_source)",
    description: 'Doppler Effect - Observed Frequency',
  }),
};

// ============================================================================
// ELECTRICITY & MAGNETISM
// ============================================================================

export const electricity = {
  ohmsLaw: (voltage: number, resistance: number): CalculationResult => ({
    value: voltage / resistance,
    unit: 'A',
    formula: 'I = V / R',
    description: "Ohm's Law - Current",
  }),

  power: (voltage: number, current: number): CalculationResult => ({
    value: voltage * current,
    unit: 'W',
    formula: 'P = V × I',
    description: 'Electrical Power',
  }),

  energy: (power: number, time: number): CalculationResult => ({
    value: power * time,
    unit: 'J',
    formula: 'E = P × t',
    description: 'Electrical Energy',
  }),

  resistance: (resistivity: number, length: number, area: number): CalculationResult => ({
    value: (resistivity * length) / area,
    unit: 'Ω',
    formula: 'R = ρ × L / A',
    description: 'Resistance',
  }),

  capacitance: (charge: number, voltage: number): CalculationResult => ({
    value: charge / voltage,
    unit: 'F',
    formula: 'C = Q / V',
    description: 'Capacitance',
  }),

  coulombsLaw: (charge1: number, charge2: number, distance: number): CalculationResult => ({
    value:
      (8.99e9 * Math.abs(charge1 * charge2)) / (distance * distance),
    unit: 'N',
    formula: 'F = k × (q₁ × q₂) / r²',
    description: "Coulomb's Law - Electrostatic Force",
  }),

  magneticForce: (charge: number, velocity: number, magneticField: number): CalculationResult => ({
    value: charge * velocity * magneticField,
    unit: 'N',
    formula: 'F = q × v × B',
    description: 'Magnetic Force on Charged Particle',
  }),
};

// ============================================================================
// MODERN PHYSICS
// ============================================================================

export const modernPhysics = {
  einsteinMassEnergy: (mass: number): CalculationResult => ({
    value: mass * 9e16,
    unit: 'J',
    formula: 'E = m × c²',
    description: 'Mass-Energy Equivalence',
  }),

  photonEnergy: (frequency: number): CalculationResult => ({
    value: 6.626e-34 * frequency,
    unit: 'J',
    formula: 'E = h × f',
    description: 'Photon Energy',
  }),

  deBroglieWavelength: (mass: number, velocity: number): CalculationResult => ({
    value: 6.626e-34 / (mass * velocity),
    unit: 'm',
    formula: 'λ = h / (m × v)',
    description: 'de Broglie Wavelength',
  }),

  halfLife: (initialAmount: number, decayConstant: number, time: number): CalculationResult => ({
    value: initialAmount * Math.exp(-decayConstant * time),
    unit: 'units',
    formula: 'N = N₀ × e^(-λt)',
    description: 'Radioactive Decay',
  }),
};

// ============================================================================
// WAVES & OSCILLATIONS
// ============================================================================

export const waves = {
  periodFromFrequency: (frequency: number): CalculationResult => ({
    value: 1 / frequency,
    unit: 's',
    formula: 'T = 1 / f',
    description: 'Period from Frequency',
  }),

  frequencyFromPeriod: (period: number): CalculationResult => ({
    value: 1 / period,
    unit: 'Hz',
    formula: 'f = 1 / T',
    description: 'Frequency from Period',
  }),

  waveSpeed: (frequency: number, wavelength: number): CalculationResult => ({
    value: frequency * wavelength,
    unit: 'm/s',
    formula: 'v = f × λ',
    description: 'Wave Speed',
  }),

  simplePendulumPeriod: (length: number, gravity: number = 9.81): CalculationResult => ({
    value: 2 * Math.PI * Math.sqrt(length / gravity),
    unit: 's',
    formula: 'T = 2π√(L/g)',
    description: 'Simple Pendulum Period',
  }),

  springOscillationPeriod: (mass: number, springConstant: number): CalculationResult => ({
    value: 2 * Math.PI * Math.sqrt(mass / springConstant),
    unit: 's',
    formula: 'T = 2π√(m/k)',
    description: 'Spring Oscillation Period',
  }),
};

// ============================================================================
// GRAVITATION
// ============================================================================

export const gravitation = {
  gravitationalForce: (mass1: number, mass2: number, distance: number): CalculationResult => ({
    value: (6.674e-11 * mass1 * mass2) / (distance * distance),
    unit: 'N',
    formula: 'F = G × (m₁ × m₂) / r²',
    description: 'Gravitational Force',
  }),

  orbitalVelocity: (mass: number, radius: number): CalculationResult => ({
    value: Math.sqrt((6.674e-11 * mass) / radius),
    unit: 'm/s',
    formula: 'v = √(G × M / r)',
    description: 'Orbital Velocity',
  }),

  escapeVelocity: (mass: number, radius: number): CalculationResult => ({
    value: Math.sqrt((2 * 6.674e-11 * mass) / radius),
    unit: 'm/s',
    formula: 'v_e = √(2 × G × M / r)',
    description: 'Escape Velocity',
  }),
};

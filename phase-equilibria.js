/* SPDX-License-Identifier: AGPL-3.0-or-later
 * Copyright (C) 2026 Pedro Sordo Martínez */

/**
 * Didactic phase-equilibrium helpers.
 * Iron transition temperatures are canonical near-ambient-pressure values.
 * Gibbs curves are deliberately schematic and have arbitrary relative units.
 */
export const IRON_TRANSITIONS = Object.freeze({
  curieK: 1043,
  alphaGammaK: 1185,
  gammaDeltaK: 1667,
  meltingK: 1811
});

function finiteNumber(value, name) {
  if (!Number.isFinite(value)) throw new TypeError(`${name} must be a finite number.`);
  return value;
}

export function celsiusFromKelvin(temperatureK) {
  finiteNumber(temperatureK, 'Temperature');
  return temperatureK - 273.15;
}

export function ironPhaseAtTemperature(temperatureK) {
  finiteNumber(temperatureK, 'Temperature');
  if (temperatureK < 0 || temperatureK > 5000) {
    throw new RangeError('Temperature must be between 0 K and 5000 K.');
  }
  const magnetic = temperatureK < IRON_TRANSITIONS.curieK
    ? 'ferromagnetic'
    : 'paramagnetic';
  if (temperatureK < IRON_TRANSITIONS.alphaGammaK) {
    return { id: 'alpha', structure: 'bcc', magnetic, nextBoundaryK: IRON_TRANSITIONS.alphaGammaK };
  }
  if (temperatureK < IRON_TRANSITIONS.gammaDeltaK) {
    return { id: 'gamma', structure: 'fcc', magnetic: 'paramagnetic', nextBoundaryK: IRON_TRANSITIONS.gammaDeltaK };
  }
  if (temperatureK < IRON_TRANSITIONS.meltingK) {
    return { id: 'delta', structure: 'bcc', magnetic: 'paramagnetic', nextBoundaryK: IRON_TRANSITIONS.meltingK };
  }
  return { id: 'liquid', structure: 'liquid', magnetic: 'not-applicable', nextBoundaryK: null };
}

/** Return a teaching-only relative-Gibbs sketch, not CALPHAD data. */
export function schematicIronGibbs(temperatureK) {
  finiteNumber(temperatureK, 'Temperature');
  if (temperatureK < 0 || temperatureK > 5000) {
    throw new RangeError('Temperature must be between 0 K and 5000 K.');
  }
  const { alphaGammaK: t1, gammaDeltaK: t2, meltingK: tm } = IRON_TRANSITIONS;
  const deltaAtMelt = (t1 - t2) + 1.2 * (t2 - tm);
  const values = [
    { id: 'alpha', value: 0 },
    { id: 'gamma', value: t1 - temperatureK },
    { id: 'delta', value: (t1 - t2) + 1.2 * (t2 - temperatureK) },
    { id: 'liquid', value: deltaAtMelt + 1.5 * (tm - temperatureK) }
  ];
  return values.map(item => ({ ...item, stable: item.value === Math.min(...values.map(v => v.value)) }));
}

/**
 * Clapeyron slope in GPa/K when ΔH is kJ/mol and ΔV is cm³/mol.
 * This is a generic two-phase calculator, not a fitted iron phase boundary.
 */
export function clapeyronSlopeGPaPerK({ deltaHkJPerMol, temperatureK, deltaVcm3PerMol }) {
  finiteNumber(deltaHkJPerMol, 'Transition enthalpy');
  finiteNumber(temperatureK, 'Temperature');
  finiteNumber(deltaVcm3PerMol, 'Molar volume change');
  if (temperatureK <= 0) throw new RangeError('Temperature must be greater than 0 K.');
  if (deltaVcm3PerMol === 0) throw new RangeError('Molar volume change cannot be zero.');
  return finiteNumber(deltaHkJPerMol / (temperatureK * deltaVcm3PerMol), 'Clapeyron slope');
}

/** Local linear estimate along a generic coexistence boundary. */
export function clapeyronTemperatureShiftK({ deltaP_GPa, deltaHkJPerMol, temperatureK, deltaVcm3PerMol }) {
  finiteNumber(deltaP_GPa, 'Pressure change');
  const slope = clapeyronSlopeGPaPerK({ deltaHkJPerMol, temperatureK, deltaVcm3PerMol });
  if (slope === 0) throw new RangeError('Clapeyron slope is zero; temperature shift is undefined.');
  return finiteNumber(deltaP_GPa / slope, 'Temperature shift');
}

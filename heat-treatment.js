/* SPDX-License-Identifier: AGPL-3.0-or-later
 * Copyright (C) 2026 Pedro Sordo Martínez */
/**
 * Schematic steel transformation teaching model.
 * TTT/CCT envelopes are deliberately illustrative, not tied to a steel grade.
 * Martensite uses the Koistinen–Marburger relation for austenite remaining at Ms.
 */
export const KM_ALPHA_DEFAULT = 0.011;
export const DEFAULT_MS_C = 220;

const curve = pairs => Object.freeze(pairs.map(([temperature, seconds]) => Object.freeze({temperature, seconds})));

export const TTT_CURVES = Object.freeze({
  pearlite: Object.freeze({
    start: curve([[520,14],[540,4],[560,1.4],[580,0.55],[600,0.38],[620,0.5],[640,0.9],[660,1.7],[680,3.8],[700,9],[720,25]]),
    finish: curve([[520,700],[540,180],[560,60],[580,24],[600,18],[620,26],[640,50],[660,95],[680,190],[700,430],[720,900]])
  }),
  bainite: Object.freeze({
    start: curve([[270,1800],[300,650],[330,180],[360,55],[390,25],[420,18],[450,28],[480,65],[500,180]]),
    finish: curve([[270,9500],[300,5200],[330,1500],[360,520],[390,260],[420,220],[450,330],[480,900],[500,2400]])
  })
});

// A separate continuous-cooling envelope: it is not obtained by shifting TTT curves
// with a universal factor. Both envelopes are schematic classroom references only.
export const CCT_CURVES = Object.freeze({
  pearlite: Object.freeze({
    start: curve([[520,70],[540,20],[560,6],[580,3],[600,3.5],[620,6],[640,12],[660,30],[680,80],[700,220],[720,500]]),
    finish: curve([[520,2500],[540,850],[560,300],[580,120],[600,100],[620,150],[640,280],[660,600],[680,1500],[700,4200],[720,9000]])
  }),
  bainite: Object.freeze({
    start: curve([[270,5000],[300,1800],[330,650],[360,260],[390,150],[420,130],[450,220],[480,550],[500,1500]]),
    finish: curve([[270,12000],[300,9000],[330,3400],[360,1400],[390,850],[420,800],[450,1300],[480,3400],[500,8500]])
  })
});

function finite(value, label) {
  if (!Number.isFinite(value)) throw new RangeError(`${label} must be finite`);
}
function bounded(value, min, max, label) {
  finite(value, label);
  if (value < min || value > max) throw new RangeError(`${label} must be between ${min} and ${max}`);
}

/** Interpolate log10(time) linearly against temperature; return null outside a curve. */
export function timeAtTemperature(points, temperature) {
  finite(temperature, 'temperature');
  if (!Array.isArray(points) || points.length < 2) throw new TypeError('A transformation curve needs at least two points');
  if (temperature < points[0].temperature || temperature > points.at(-1).temperature) return null;
  for (let i = 1; i < points.length; i += 1) {
    const upper = points[i];
    const lower = points[i - 1];
    if (temperature <= upper.temperature) {
      const ratio = (temperature - lower.temperature) / (upper.temperature - lower.temperature);
      const logTime = Math.log10(lower.seconds) + ratio * (Math.log10(upper.seconds) - Math.log10(lower.seconds));
      return 10 ** logTime;
    }
  }
  return points.at(-1).seconds;
}

function transformationStatus(startSeconds, finishSeconds, elapsedSeconds) {
  if (elapsedSeconds < startSeconds) return 'before';
  if (elapsedSeconds < finishSeconds) return 'ongoing';
  return 'complete';
}

/** Evaluate a rapid quench to an isothermal hold in the schematic TTT envelope. */
export function evaluateIsothermalHold(temperatureC, holdSeconds) {
  bounded(temperatureC, 200, 800, 'temperatureC');
  bounded(holdSeconds, 0.001, 1e6, 'holdSeconds');
  const transformations = [];
  for (const product of ['pearlite', 'bainite']) {
    const window = TTT_CURVES[product];
    const startSeconds = timeAtTemperature(window.start, temperatureC);
    const finishSeconds = timeAtTemperature(window.finish, temperatureC);
    if (startSeconds !== null && finishSeconds !== null) {
      transformations.push({product, startSeconds, finishSeconds, status: transformationStatus(startSeconds, finishSeconds, holdSeconds)});
    }
  }
  return {
    mode: 'TTT', temperatureC, holdSeconds, transformations,
    status: transformations.length ? 'within-model-window' : 'outside-model-window',
    note: transformations.length ? 'The start/finish envelopes indicate timing, not a measured transformed fraction.' : 'No diffusional start/finish envelope is defined at this temperature in this schematic diagram.'
  };
}

/** Koistinen–Marburger fraction of the austenite present when cooling crosses Ms. */
export function martensiteFractionOfRemainingAustenite(temperatureC, msC = DEFAULT_MS_C, alpha = KM_ALPHA_DEFAULT) {
  bounded(temperatureC, -273.15, 1000, 'temperatureC');
  bounded(msC, -100, 800, 'msC');
  bounded(alpha, 0.0001, 0.1, 'alpha');
  const undercooling = Math.max(0, msC - temperatureC);
  const retained = Math.exp(-alpha * undercooling);
  return {martensite: 1 - retained, retainedAustenite: retained, undercooling};
}

function coolingRegionStatus(curves, austenitizingTempC, coolingRateCPerSec) {
  const minTemp = curves.start[0].temperature;
  const maxTemp = curves.start.at(-1).temperature;
  let entered = false;
  let completed = false;
  const samples = 240;
  for (let i = 0; i <= samples; i += 1) {
    const temperature = minTemp + (maxTemp - minTemp) * i / samples;
    const startSeconds = timeAtTemperature(curves.start, temperature);
    const finishSeconds = timeAtTemperature(curves.finish, temperature);
    const elapsedSeconds = Math.max(0, (austenitizingTempC - temperature) / coolingRateCPerSec);
    if (elapsedSeconds >= startSeconds) entered = true;
    if (elapsedSeconds >= finishSeconds) completed = true;
  }
  return completed ? 'complete' : entered ? 'ongoing' : 'bypassed';
}

/** Compare a constant-average-rate cooling path with a schematic CCT envelope. */
export function evaluateContinuousCooling({coolingRateCPerSec, austenitizingTempC = 850, finalTempC = 25, msC = DEFAULT_MS_C, alpha = KM_ALPHA_DEFAULT}) {
  bounded(coolingRateCPerSec, 0.05, 300, 'coolingRateCPerSec');
  bounded(austenitizingTempC, 600, 1100, 'austenitizingTempC');
  bounded(finalTempC, -50, 500, 'finalTempC');
  bounded(msC, -100, 800, 'msC');
  bounded(alpha, 0.0001, 0.1, 'alpha');
  if (finalTempC >= austenitizingTempC) throw new RangeError('Final temperature must be below the austenitizing temperature');
  const transformations = ['pearlite', 'bainite'].map(product => ({
    product,
    status: coolingRegionStatus(CCT_CURVES[product], austenitizingTempC, coolingRateCPerSec)
  }));
  const martensite = martensiteFractionOfRemainingAustenite(finalTempC, msC, alpha);
  return {
    mode: 'CCT', coolingRateCPerSec, austenitizingTempC, finalTempC,
    transformations, martensite,
    note: 'Transformation envelopes classify qualitative intersections only. Martensite fraction applies to austenite remaining at Ms, not to the whole specimen.'
  };
}

/** Qualitative tempering guidance; deliberately does not predict hardness or strength. */
export function temperingInterpretation(temperatureC, timeHours) {
  bounded(temperatureC, 80, 700, 'temperingTemperatureC');
  bounded(timeHours, 0.05, 100, 'temperingTimeHours');
  let stage;
  let description;
  if (temperatureC < 200) {
    stage = 'low';
    description = 'Low-temperature tempering: carbon redistribution, early precipitation and stress relief may occur; the response depends strongly on steel chemistry.';
  } else if (temperatureC < 350) {
    stage = 'transition-carbides';
    description = 'Transition-carbide precipitation and changes in retained austenite may become relevant; reactions overlap and depend on composition.';
  } else if (temperatureC < 500) {
    stage = 'carbide-evolution';
    description = 'Carbide evolution, carbon depletion of martensite and recovery become increasingly important; no universal property value follows from temperature alone.';
  } else {
    stage = 'high';
    description = 'Higher-temperature tempering generally promotes recovery and carbide coarsening; strength/hardness often decrease while toughness may improve, but alloy-specific exceptions exist.';
  }
  return {temperatureC, timeHours, stage, description, caveat: 'This is a qualitative teaching guide, not a Hollomon–Jaffe prediction, hardness model or heat-treatment recipe.'};
}

export function martensiteTemperatureForFraction(msC, fraction, alpha = KM_ALPHA_DEFAULT) {
  bounded(msC, -100, 800, 'msC');
  bounded(fraction, 0.000001, 0.999999, 'fraction');
  bounded(alpha, 0.0001, 0.1, 'alpha');
  return msC + Math.log(1 - fraction) / alpha;
}

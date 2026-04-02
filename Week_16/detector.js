// detector.js - Detects anomalies based on BPM threshold

const { THRESHOLD } = require('./config');

/**
 * Checks whether the given BPM value exceeds the anomaly threshold.
 * @param {number} bpm - The current heart rate reading
 * @returns {boolean} True if anomaly detected, false otherwise
 */
function isAnomaly(bpm) {
  return bpm > THRESHOLD;
}

module.exports = { isAnomaly };

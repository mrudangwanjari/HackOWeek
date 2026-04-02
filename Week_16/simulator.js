// simulator.js - Simulates a wearable device generating heart rate data

const { BPM_MIN, BPM_MAX } = require('./config');

/**
 * Generates a random BPM value between BPM_MIN and BPM_MAX.
 * @returns {number} A random BPM reading
 */
function generateBPM() {
  return Math.floor(Math.random() * (BPM_MAX - BPM_MIN + 1)) + BPM_MIN;
}

module.exports = { generateBPM };

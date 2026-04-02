// config.js - Central configuration for the heart rate alert system

module.exports = {
  BPM_MIN: 60,           // Minimum simulated BPM
  BPM_MAX: 140,          // Maximum simulated BPM
  THRESHOLD: 100,        // BPM above this value is considered an anomaly
  INTERVAL_MS: 2000,     // How often to generate a new reading (milliseconds)
};

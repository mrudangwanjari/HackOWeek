// index.js - Main runner for the Real-Time Heart Rate Alert System

const { generateBPM } = require('./simulator');
const { isAnomaly } = require('./detector');
const { triggerAlert } = require('./alert');
const { INTERVAL_MS } = require('./config');

console.log('Heart Rate Monitor Started...');
console.log(`Anomaly threshold: 100 BPM | Interval: ${INTERVAL_MS / 1000}s`);
console.log('---');

// Run the monitor continuously at the configured interval
setInterval(() => {
  const bpm = generateBPM();
  const timestamp = new Date().toLocaleTimeString();

  if (isAnomaly(bpm)) {
    // Anomaly detected — trigger encrypted alert
    triggerAlert(bpm, timestamp);
  } else {
    // Normal reading — just log it
    console.log(`[${timestamp}] Current BPM: ${bpm}`);
  }
}, INTERVAL_MS);

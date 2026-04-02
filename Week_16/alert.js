// alert.js - Handles alert output when an anomaly is detected

const { encrypt } = require('./encryptor');

/**
 * Triggers an alert for a high heart rate reading.
 * Logs the alert message and its encrypted form to the console.
 * @param {number} bpm - The anomalous BPM value
 * @param {string} timestamp - The time the reading was taken
 */
function triggerAlert(bpm, timestamp) {
  const message = `HIGH HEART RATE DETECTED | BPM: ${bpm} | Time: ${timestamp}`;
  const encrypted = encrypt(message);

  console.log(`[${timestamp}] ⚠️  High Heart Rate Detected`);
  console.log(`[${timestamp}] ALERT! BPM: ${bpm}`);
  console.log(`[${timestamp}] Encrypted Message: ${encrypted}`);
  console.log('---');
}

module.exports = { triggerAlert };

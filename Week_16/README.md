# Week 16 - Real-Time Heart Rate Alert System

## Project Purpose

This project simulates a wearable device that monitors heart rate in real-time. It detects anomalies (high BPM readings) and sends encrypted alerts to the console. Built using only built-in Node.js modules.

## How It Works

1. Every 2 seconds, `simulator.js` generates a random BPM between 60 and 140.
2. `detector.js` checks if the BPM exceeds the threshold (default: 100).
3. If normal → logs `Current BPM: <value>`.
4. If anomaly → `alert.js` logs a warning and an AES-256 encrypted message via `encryptor.js`.
5. All settings (threshold, interval, BPM range) are managed in `config.js`.

## Project Structure

```
week-16-heart-rate-alert/
├── index.js       → Main runner (entry point)
├── simulator.js   → Generates random BPM data
├── detector.js    → Checks BPM against threshold
├── encryptor.js   → Encrypts/decrypts alert messages
├── alert.js       → Handles alert output
├── config.js      → Central configuration
└── README.md
```

## How to Run

No installation needed — uses only built-in Node.js modules.

```bash
cd week-16-heart-rate-alert
node index.js
```

## Example Output

```
Heart Rate Monitor Started...
Anomaly threshold: 100 BPM | Interval: 2s
---
[10:01:02 AM] Current BPM: 85
[10:01:04 AM] Current BPM: 73
[10:01:06 AM] ⚠️  High Heart Rate Detected
[10:01:06 AM] ALERT! BPM: 120
[10:01:06 AM] Encrypted Message: 3f9a1c...
---
[10:01:08 AM] Current BPM: 91
```

## Configuration

Edit `config.js` to adjust behavior:

| Key          | Default | Description                        |
|--------------|---------|------------------------------------|
| BPM_MIN      | 60      | Minimum simulated BPM              |
| BPM_MAX      | 140     | Maximum simulated BPM              |
| THRESHOLD    | 100     | BPM above this triggers an alert   |
| INTERVAL_MS  | 2000    | Reading interval in milliseconds   |

## Stop the Monitor

Press `Ctrl + C` in the terminal.

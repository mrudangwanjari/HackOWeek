// encryptor.js - Encrypts and decrypts alert messages using AES-256-CBC

const crypto = require('crypto');

const ALGORITHM = 'aes-256-cbc';
// 32-byte key and 16-byte IV (hardcoded for demo purposes)
const SECRET_KEY = crypto.scryptSync('heart-rate-secret', 'salt', 32);
const IV = Buffer.alloc(16, 0); // Initialization vector (all zeros for simplicity)

/**
 * Encrypts a plain text message.
 * @param {string} message - The alert message to encrypt
 * @returns {string} The encrypted message as a hex string
 */
function encrypt(message) {
  const cipher = crypto.createCipheriv(ALGORITHM, SECRET_KEY, IV);
  let encrypted = cipher.update(message, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return encrypted;
}

/**
 * Decrypts an encrypted hex string back to plain text.
 * @param {string} encryptedMessage - The hex-encoded encrypted message
 * @returns {string} The original plain text message
 */
function decrypt(encryptedMessage) {
  const decipher = crypto.createDecipheriv(ALGORITHM, SECRET_KEY, IV);
  let decrypted = decipher.update(encryptedMessage, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
}

module.exports = { encrypt, decrypt };

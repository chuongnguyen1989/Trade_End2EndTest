declare const require: (moduleName: string) => any;
declare const __dirname: string;

const fs = require('fs');
const path = require('path');

const DATA_DIR = path.resolve(__dirname, '../.test-data');
const DATA_FILE = path.join(DATA_DIR, 'createdAccount.json');

export interface CreatedAccountData {
  email: string;
  createdAt: string;
}

export function saveCreatedEmail(email: string): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const payload: CreatedAccountData = {
    email,
    createdAt: new Date().toISOString(),
  };
  fs.writeFileSync(DATA_FILE, JSON.stringify(payload, null, 2), 'utf-8');
}

export function getCreatedEmail(): string {
  if (!fs.existsSync(DATA_FILE)) {
    throw new Error(
      `Stored email file not found at ${DATA_FILE}. Run createAccount.spec.ts first.`
    );
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  const data = JSON.parse(raw) as CreatedAccountData;
  if (!data.email) {
    throw new Error(`No email found in ${DATA_FILE}.`);
  }
  return data.email;
}

// --- New additions for Waitlist email storage ---

const WAITLIST_DATA_FILE = path.join(DATA_DIR, 'waitlistAccount.json');

export function saveWaitlistEmail(email: string): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const payload: CreatedAccountData = {
    email,
    createdAt: new Date().toISOString(),
  };
  fs.writeFileSync(WAITLIST_DATA_FILE, JSON.stringify(payload, null, 2), 'utf-8');
}

export function getWaitlistEmail(): string {
  if (!fs.existsSync(WAITLIST_DATA_FILE)) {
    throw new Error(
      `Stored waitlist email file not found at ${WAITLIST_DATA_FILE}. Run welcomepageCreateAccount.spec.ts first.`
    );
  }
  const raw = fs.readFileSync(WAITLIST_DATA_FILE, 'utf-8');
  const data = JSON.parse(raw) as CreatedAccountData;
  if (!data.email) {
    throw new Error(`No email found in ${WAITLIST_DATA_FILE}.`);
  }
  return data.email;
}
// Environment for the M5 suite. Credentials live only in .env (git-ignored) and are never printed.
import { existsSync } from 'node:fs';
import { join } from 'node:path';

if (existsSync('.env')) process.loadEnvFile('.env');

export const BASE_URL = (process.env.ORANGEHRM_BASE_URL || 'https://opensource-demo.orangehrmlive.com').replace(/\/+$/, '');
export const APP = `${BASE_URL}/web/index.php`;
export const API = `${APP}/api/v2`;
export const ADMIN_STATE = 'm5-automation/automation/.auth/storageState.admin.json';

export function adminCredentials(): { user: string; pass: string } {
  const user = process.env.ORANGEHRM_USERNAME, pass = process.env.ORANGEHRM_PASSWORD;
  if (!user || !pass) throw new Error('ORANGEHRM_USERNAME and ORANGEHRM_PASSWORD must be set in .env');
  return { user, pass };
}

// One id per `playwright test` invocation, set in playwright.config.ts and inherited by the workers.
export const runId = (): string => {
  const id = process.env.M5_RUN_ID;
  if (!id) throw new Error('M5_RUN_ID is not set (playwright.config.ts sets it)');
  return id;
};
export const stateDir = (): string => join('test-results', runId(), 'state');

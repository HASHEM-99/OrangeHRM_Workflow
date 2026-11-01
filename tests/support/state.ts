// Run-scoped state shared between spec files (one worker, files in order): the QA_AI_ run prefix,
// the records this run created (tracked by id for cleanup) and request bodies captured from the UI.
// Nothing secret is written here: user bodies (which hold a password) are kept in memory only.
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { stateDir } from './env';

export type Tracked = { kind: string; path: string; id: number; name: string; createdBy: string };

const file = (name: string) => { mkdirSync(stateDir(), { recursive: true }); return join(stateDir(), name); };
const readJson = <T>(name: string, fallback: T): T => (existsSync(file(name)) ? JSON.parse(readFileSync(file(name), 'utf8')) : fallback);
const writeJson = (name: string, value: unknown) => writeFileSync(file(name), JSON.stringify(value, null, 1) + '\n');

// QA_AI_<MMDD><letter>, chosen by data.setup.ts
export function setRunPrefix(prefix: string) { writeJson('run.json', { prefix, chosenAt: new Date().toISOString() }); }
export function runPrefix(): string {
  const r = readJson<{ prefix?: string }>('run.json', {});
  if (!r.prefix) throw new Error('No run prefix: the data-setup project did not complete');
  return r.prefix;
}

export function track(rec: Tracked) { const all = tracked(); all.push(rec); writeJson('created-records.json', all); }
export function untrack(path: string, id: number) { writeJson('created-records.json', tracked().filter((r) => !(r.path === path && r.id === id))); }
export const tracked = (): Tracked[] => readJson<Tracked[]>('created-records.json', []);

export function saveBody(key: string, body: unknown) { writeJson(`body-${key}.json`, body); }
export const loadBody = <T>(key: string): T | null => readJson<T | null>(`body-${key}.json`, null);

export function saveSweep(name: string, hits: string[]) { writeJson(`sweep-${name}.json`, { at: new Date().toISOString(), hits }); }

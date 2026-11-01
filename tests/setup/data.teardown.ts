// After the data cases (also when they fail): delete what this run created and still exists, by id,
// behind the employee ownership gate, then run the read-only sweep and report it.
import { test as teardown, expect } from '@playwright/test';
import { ApiClient } from '../support/api';
import { runPrefix, saveSweep, tracked } from '../support/state';
import { cleanupTracked, sweep } from '../support/sweep';

teardown('cleanup by id and final sweep', async ({ page }) => {
  const api = new ApiClient(page.request);
  let prefix: string | null = null;
  try { prefix = runPrefix(); } catch { /* data setup did not run: nothing was created */ }
  const log = await cleanupTracked(api, prefix);
  teardown.info().annotations.push({ type: 'cleanup', description: log.length ? log.join('; ') : 'nothing left to clean up' });
  const hits = await sweep(api);
  saveSweep('after', hits);
  teardown.info().annotations.push({ type: 'sweep-after', description: hits.length ? hits.join('; ') : 'clean' });
  expect(tracked(), 'records this run created that are still present').toEqual([]);
  expect(hits, 'QA_AI_ records left after the run').toEqual([]);
});

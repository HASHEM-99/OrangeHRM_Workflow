// Before any data case: read-only QA_AI_ sweep (must be clean) and choice of this run's prefix
// QA_AI_<MMDD><letter> (plan v0.3 §5). Creates nothing.
import { test as setup, expect } from '@playwright/test';
import { ApiClient } from '../support/api';
import { saveSweep, setRunPrefix } from '../support/state';
import { sweep } from '../support/sweep';

setup('pre-run sweep and run prefix', async ({ page }) => {
  const api = new ApiClient(page.request);
  const hits = await sweep(api);
  saveSweep('before', hits);
  setup.info().annotations.push({ type: 'sweep-before', description: hits.length ? hits.join('; ') : 'no QA_AI_ records' });
  expect(hits, 'QA_AI_ records already exist before the run: stop and ask the reviewer').toEqual([]);

  const d = new Date();
  const mmdd = `${String(d.getUTCMonth() + 1).padStart(2, '0')}${String(d.getUTCDate()).padStart(2, '0')}`;
  for (const letter of 'abcdefghijklmnopqrstuvwxyz') {
    const prefix = `QA_AI_${mmdd}${letter}`;
    // the username check also covers soft-deleted users from earlier runs, which the lists do not show
    const v = await api.get(`/admin/validation/user-name?userName=${encodeURIComponent(`${prefix}_ess`)}`);
    if (v.status === 200 && v.json?.data?.valid === true) {
      setRunPrefix(prefix);
      setup.info().annotations.push({ type: 'run-prefix', description: prefix });
      return;
    }
  }
  throw new Error(`no free run prefix for ${mmdd}`);
});

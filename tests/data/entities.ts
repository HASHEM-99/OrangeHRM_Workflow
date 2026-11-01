// Admin reference-data screens used by the data cases (paths and headings from M2 exploration / M4).
import type { Page } from '@playwright/test';
import { choose, textarea } from '../support/oxd';

export type Entity = {
  key: string; listPath: string; listHeading: string; addPath: string; addHeading: string;
  editPath: (id: number) => string; field: string; apiPath: string; nameKey: 'name' | 'title';
  /** Extra required or planned input on the Add form (data plan §3.1). */
  extra?: (page: Page) => Promise<void>;
};

export const ENTITIES = {
  jobTitle: { key: 'jobTitle', listPath: '/admin/viewJobTitleList', listHeading: 'Job Titles', addPath: '/admin/saveJobTitle', addHeading: 'Add Job Title', editPath: (id: number) => `/admin/saveJobTitle/${id}`, field: 'Job Title', apiPath: '/admin/job-titles', nameKey: 'title', extra: async (p: Page) => { await textarea(p, 'Job Description').fill('QA_AI test record'); } },
  empStatus: { key: 'empStatus', listPath: '/admin/employmentStatus', listHeading: 'Employment Status', addPath: '/admin/saveEmploymentStatus', addHeading: 'Add Employment Status', editPath: (id: number) => `/admin/saveEmploymentStatus/${id}`, field: 'Name', apiPath: '/admin/employment-statuses', nameKey: 'name' },
  jobCat: { key: 'jobCat', listPath: '/admin/jobCategory', listHeading: 'Job Categories', addPath: '/admin/saveJobCategory', addHeading: 'Add Job Category', editPath: (id: number) => `/admin/saveJobCategory/${id}`, field: 'Name', apiPath: '/admin/job-categories', nameKey: 'name' },
  location: { key: 'location', listPath: '/admin/viewLocations', listHeading: 'Locations', addPath: '/admin/saveLocation', addHeading: 'Add Location', editPath: (id: number) => `/admin/saveLocation/${id}`, field: 'Name', apiPath: '/admin/locations', nameKey: 'name', extra: async (p: Page) => { await choose(p, 'Country', 'Canada'); } },
} satisfies Record<string, Entity>;

/**
 * R-20's Employee Id (D-065, EXP-034): "QA" + the run's start second since 2026-01-01T00:00Z in base 36, padded to
 * 5 characters, e.g. run 20261101T131208Z → "QAFNZC8". 7 characters (the form allows 10, verified in EXP-034).
 * Unique per run, unlike the run prefix, which is reused once a run's records are cleaned up. Valid until 2027-11.
 */
export function employeeIdFor(runId: string): string {
  const m = runId.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/);
  if (!m) throw new Error(`unexpected run id format: ${runId}`);
  const [y, mo, d, h, mi, s] = m.slice(1).map(Number);
  const seconds = (Date.UTC(y, mo - 1, d, h, mi, s) - Date.UTC(2026, 0, 1)) / 1000;
  const code = seconds.toString(36).toUpperCase();
  if (seconds < 0 || code.length > 5) throw new Error(`run id ${runId} is outside the Employee Id range (2026-01-01 to 2027-11)`);
  return `QA${code.padStart(5, '0')}`;
}

/** Record names (data plan §3.1, R-01, R-01b, R-03, R-04, R-06, R-07, R-20–R-22). */
export const names = (prefix: string) => ({
  jobTitle: `${prefix}_JobTitle`, jobTitle143: `${prefix}_JobTitle143`, empStatus: `${prefix}_EmpStatus`, jobCat: `${prefix}_JobCat`,
  location: `${prefix}_Location`, unit: `${prefix}_Unit`, employeeLast: 'Employee', ess: `${prefix}_ess`, ess2: `${prefix}_ess2`,
});

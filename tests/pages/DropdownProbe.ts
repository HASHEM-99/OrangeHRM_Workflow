// Reads dropdown options on screens of other modules and of existing employees. Read-only by design:
// this class has no save action, and forms opened here are only ever left by navigation (D-019, plan §4).
import { test, expect, type Locator, type Page } from '@playwright/test';
import { APP } from '../support/env';
import { formReady, readOptions } from '../support/oxd';

export type Place = { where: string; path: string; heading: string; label: string; opener?: (page: Page) => Locator };

/** "Add" button in the section header of an employee screen (e.g. Skills, Assigned Memberships). */
const addIn = (section: string) => (page: Page) =>
  page.locator('.orangehrm-action-header').filter({ has: page.getByRole('heading', { name: section, exact: true }) }).getByRole('button', { name: 'Add' });

export class DropdownProbe {
  constructor(readonly page: Page) {}

  async options(p: Place): Promise<string[]> {
    await this.page.goto(APP + p.path);
    // Most page titles are a heading role, but some (e.g. "Add Key Performance Indicator") render as a
    // <p> (EXP-014); text match works for both without weakening the check.
    await expect(this.page.getByText(p.heading, { exact: true }).first()).toBeVisible();
    await formReady(this.page);
    if (p.opener) { await p.opener(this.page).click(); await formReady(this.page); }
    return readOptions(this.page, p.label);
  }

  /**
   * Propagation check at one lifecycle stage: each place must offer every `present` name and none of
   * the `absent` names. Soft assertions so every place is checked; any miss still fails the test.
   */
  async checkOffered(stage: string, list: Place[], present: string[], absent: string[]) {
    for (const p of list) {
      await test.step(`${stage}: ${p.where} ${p.label}`, async () => {
        const o = await this.options(p);
        for (const x of present) expect.soft(o, `${stage}: ${p.where} offers "${x}"`).toContain(x);
        for (const x of absent) expect.soft(o, `${stage}: ${p.where} no longer offers "${x}"`).not.toContain(x);
      });
    }
  }
}

/** The screens where each Admin list is offered (TC-ADM-140/141/142; the same places M4 used). */
export const places = (empNumber: number) => {
  const job = { path: `/pim/viewJobDetails/empNumber/${empNumber}`, heading: 'Job Details' };
  return {
    jobTitle: [
      { where: 'PIM Employee List filter', path: '/pim/viewEmployeeList', heading: 'Employee Information', label: 'Job Title' },
      { where: `Job tab (employee ${empNumber})`, ...job, label: 'Job Title' },
      { where: 'Recruitment Add Vacancy', path: '/recruitment/addJobVacancy', heading: 'Add Vacancy', label: 'Job Title' },
      { where: 'Performance Add KPI', path: '/performance/saveKpi', heading: 'Add Key Performance Indicator', label: 'Job Title' },
      { where: 'Directory filter', path: '/directory/viewDirectory', heading: 'Directory', label: 'Job Title' },
    ],
    empStatus: [
      { where: 'PIM Employee List filter', path: '/pim/viewEmployeeList', heading: 'Employee Information', label: 'Employment Status' },
      { where: 'Job tab', ...job, label: 'Employment Status' },
    ],
    jobCat: [{ where: 'Job tab', ...job, label: 'Job Category' }],
    location: [
      { where: 'Job tab', ...job, label: 'Location' },
      { where: 'Directory filter', path: '/directory/viewDirectory', heading: 'Directory', label: 'Location' },
    ],
    subunitWithRoot: [{ where: 'PIM Employee List filter', path: '/pim/viewEmployeeList', heading: 'Employee Information', label: 'Sub Unit' }],
    subunitNoRoot: [
      { where: 'Job tab', ...job, label: 'Sub Unit' },
      { where: 'Leave List filter', path: '/leave/viewLeaveList', heading: 'Leave List', label: 'Sub Unit' },
    ],
    payGrade: [{ where: 'Salary > Add', path: `/pim/viewSalaryList/empNumber/${empNumber}`, heading: 'Assigned Salary Components', label: 'Pay Grade', opener: addIn('Assigned Salary Components') }],
    skill: [{ where: 'Qualifications > Skills > Add', path: `/pim/viewQualifications/empNumber/${empNumber}`, heading: 'Skills', label: 'Skill', opener: addIn('Skills') }],
    membership: [{ where: 'Memberships > Add', path: `/pim/viewMemberships/empNumber/${empNumber}`, heading: 'Assigned Memberships', label: 'Membership', opener: addIn('Assigned Memberships') }],
    nationality: [{ where: 'Personal Details', path: `/pim/viewPersonalDetails/empNumber/${empNumber}`, heading: 'Personal Details', label: 'Nationality' }],
  } satisfies Record<string, Place[]>;
};

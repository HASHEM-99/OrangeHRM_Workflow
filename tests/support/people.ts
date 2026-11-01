import { expect } from '@playwright/test';
import type { ApiClient } from './api';
import { adminCredentials } from './env';

/** An existing current employee whose forms are only read: not the logged-in Admin's own, not a QA_AI_ record. */
export async function otherEmployee(api: ApiClient): Promise<number> {
  const me = (await api.list(`/admin/users?limit=50&username=${encodeURIComponent(adminCredentials().user)}`))[0];
  const emp = (await api.list('/pim/employees?limit=50&includeEmployees=onlyCurrent'))
    .find((e: any) => e.empNumber !== me?.employee?.empNumber && !/QA_AI_/.test(e.firstName));
  expect(emp, 'an existing employee whose forms are read').toBeTruthy();
  return emp.empNumber;
}

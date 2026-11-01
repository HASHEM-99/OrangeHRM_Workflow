// Generates m2-deep-exploration/plans/m2-04-api-gets.json: authenticated, READ-ONLY API
// probes against Admin endpoints. Each probe is a same-origin fetch() with
// method GET from the logged-in page, so it reuses the browser's session cookie.
// The cookie is never read or saved. Only the status and the response body are
// recorded. No POST, PUT or DELETE is ever sent.
//
//   node m2-deep-exploration/plans/gen-m2-04-api-gets.mjs

import { writeFileSync } from 'node:fs';

const probes = [
  // [name, path, why]
  ['users-default', 'admin/users', 'default paging and shape'],
  ['users-limit2', 'admin/users?limit=2&offset=0', 'paging: limit'],
  ['users-limit2-offset2', 'admin/users?limit=2&offset=2', 'paging: offset'],
  ['users-sort-desc', 'admin/users?limit=5&sortField=u.userName&sortOrder=DESC', 'sorting'],
  ['users-filter-username', 'admin/users?username=Admin', 'filter: exact username'],
  ['users-filter-role-admin', 'admin/users?userRoleId=1', 'filter: role id 1'],
  ['users-filter-role-ess', 'admin/users?userRoleId=2', 'filter: role id 2'],
  ['users-filter-status-false', 'admin/users?status=false', 'filter: disabled users'],
  ['users-unknown-param', 'admin/users?foo=bar', 'F1: unexpected parameter'],
  ['users-bad-sortfield', 'admin/users?sortField=password', 'invalid sortField'],
  ['users-bad-sortorder', 'admin/users?sortOrder=UP', 'invalid sortOrder'],
  ['users-negative-limit', 'admin/users?limit=-1', 'invalid limit'],
  ['users-one-missing', 'admin/users/999999', 'GET one: unknown id'],
  ['users-one-nonnumeric', 'admin/users/abc', 'GET one: non-numeric id'],
  ['username-check-existing', 'admin/validation/user-name?userName=Admin', 'uniqueness: existing'],
  ['username-check-new', 'admin/validation/user-name?userName=qa_ai_m2_probe_1029', 'uniqueness: new'],
  ['username-check-case', 'admin/validation/user-name?userName=admin', 'uniqueness: case sensitivity'],
  ['job-titles-default', 'admin/job-titles', 'default list'],
  ['job-titles-sort-desc', 'admin/job-titles?limit=3&sortField=jt.jobTitleName&sortOrder=DESC', 'sorting'],
  ['job-titles-one-missing', 'admin/job-titles/999999', 'unknown id'],
  ['job-categories-badsort', 'admin/job-categories?sortField=x.name', 'only jc.name allowed'],
  ['employment-statuses', 'admin/employment-statuses', 'list'],
  ['pay-grades', 'admin/pay-grades', 'list with currencies'],
  ['work-shifts', 'admin/work-shifts', 'list with times'],
  ['work-shift-employees', 'admin/work-shifts/employees?limit=5', 'employee picker'],
  ['locations', 'admin/locations', 'list incl. noOfEmployees'],
  ['subunits', 'admin/subunits', 'company structure'],
  ['subunits-one-root', 'admin/subunits/1', 'root unit'],
  ['organization', 'admin/organization', 'general info'],
  ['skills', 'admin/skills?limit=3', 'list'],
  ['educations', 'admin/educations', 'list'],
  ['licenses', 'admin/licenses', 'list'],
  ['languages', 'admin/languages', 'list'],
  ['memberships', 'admin/memberships', 'list'],
  ['nationalities', 'admin/nationalities?limit=3', 'list'],
  ['nationalities-total', 'admin/nationalities?limit=1', 'meta.total'],
  ['email-configuration', 'admin/email-configuration', 'SMTP settings (password must not be returned)'],
  ['email-subscriptions', 'admin/email-subscriptions', 'notification types'],
  ['localization', 'admin/localization', 'current language + date format'],
  ['i18n-languages-active', 'admin/i18n/languages?activeOnly=true', 'language packs'],
  ['modules', 'admin/modules', 'module toggles'],
  ['theme', 'admin/theme', 'corporate branding'],
  ['oauth-clients', 'admin/oauth-clients', 'OAuth clients'],
  ['openid-providers', 'auth/openid-providers', 'social auth providers'],
  ['ldap-config', 'admin/ldap-config', 'LDAP settings'],
  ['unique-jobtitle', 'core/validation/unique?entityName=JobTitle&attributeName=jobTitleName&value=Account%20Assistant', 'generic uniqueness'],
  ['core-about', 'core/about', 'about dialog data'],
  ['data-groups', 'core/data-groups', 'permissions of the current user'],
];

const plan = [{ macro: 'login' }];
for (const [name, path] of probes) {
  plan.push({
    tool: 'browser_evaluate',
    name: `api-${name}`,
    args: {
      function: `async () => { const r = await fetch('/web/index.php/api/v2/${path}', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/${path}', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }`,
    },
  });
}
writeFileSync('m2-deep-exploration/plans/m2-04-api-gets.json', JSON.stringify(plan, null, 1));
writeFileSync('m2-deep-exploration/plans/m2-04-api-gets-index.json', JSON.stringify(probes.map(([n, p, w]) => ({ name: n, path: p, why: w })), null, 1));
console.log(`${probes.length} GET probes`);

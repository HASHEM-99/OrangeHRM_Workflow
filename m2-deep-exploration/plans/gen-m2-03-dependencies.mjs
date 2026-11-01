// Generates m2-deep-exploration/plans/m2-03-admin-dependencies.json: a READ-ONLY pass over
// the pages in OTHER modules that are candidate consumers of Admin data (D-019:
// visited only to evidence a dependency). For each page it records the Admin
// endpoints called (with response bodies) and opens the dropdowns that should
// list Admin-maintained values, so their options can be compared with the Admin
// lists. It never clicks Save, Submit, Delete or Confirm.
//
//   node m2-deep-exploration/plans/gen-m2-03-dependencies.mjs

import { writeFileSync } from 'node:fs';

const EMP = 7; // the logged-in Admin's own employee record (seen in M1). Opened, never edited.
const sel = (label) => `.oxd-input-group:has(label:text-is("${label}")) .oxd-select-text`;
const plan = [{ macro: 'login' }, { tool: 'browser_resize', args: { width: 1920, height: 1080 }, name: 'resize' }];

function page(name, url, waitText, extra = []) {
  plan.push({ macro: 'visit', url: `/web/index.php${url}`, waitText, settle: 3, name, bodies: true, networkFilter: '/api/v2/admin/|/api/v2/pim/employees\\?|/api/v2/dashboard/' });
  for (const step of extra) plan.push(step);
}
function openSelect(name, label) {
  return [
    { tool: 'browser_click', args: { element: `${label} dropdown`, target: sel(label) }, name: `${name}-open` },
    { tool: 'browser_snapshot', args: { target: '.oxd-select-dropdown' }, name: `${name}-options` },
    { tool: 'browser_press_key', args: { key: 'Escape' }, name: `${name}-close` },
  ];
}
function clickAdd(name, sectionHeading) {
  // Opens an inline add form inside the named section. Nothing is saved.
  return [{ tool: 'browser_click', args: { element: `${sectionHeading} Add`, target: `.orangehrm-action-header:has(h6:text-is("${sectionHeading}")) button` }, name: `${name}-add-open` },
    { tool: 'browser_wait_for', args: { time: 2 }, name: `${name}-add-settle` }];
}

// PIM employee list filters → employment statuses, job titles, subunits
page('pim-list', '/pim/viewEmployeeList', 'Employee Information', [
  ...openSelect('pim-list-empstatus', 'Employment Status'),
  ...openSelect('pim-list-jobtitle', 'Job Title'),
  ...openSelect('pim-list-subunit', 'Sub Unit'),
]);
// PIM Job tab → job title, employment status, job category, subunit, location
page('pim-job', `/pim/viewJobDetails/empNumber/${EMP}`, 'Job Details', [
  ...openSelect('pim-job-jobtitle', 'Job Title'),
  ...openSelect('pim-job-empstatus', 'Employment Status'),
  ...openSelect('pim-job-jobcategory', 'Job Category'),
  ...openSelect('pim-job-subunit', 'Sub Unit'),
  ...openSelect('pim-job-location', 'Location'),
]);
// PIM Personal details → nationality
page('pim-personal', `/pim/viewPersonalDetails/empNumber/${EMP}`, 'Personal Details', [
  ...openSelect('pim-personal-nationality', 'Nationality'),
]);
// PIM Salary → pay grade (inline add form)
page('pim-salary', `/pim/viewSalaryList/empNumber/${EMP}`, 'Assigned Salary Components', [
  ...clickAdd('pim-salary', 'Assigned Salary Components'),
  ...openSelect('pim-salary-paygrade', 'Pay Grade'),
  { tool: 'browser_network_requests', args: { filter: '/api/v2/admin/' }, name: 'pim-salary-add-network' },
]);
// PIM Qualifications → skills, education, licenses, languages
page('pim-qualifications', `/pim/viewQualifications/empNumber/${EMP}`, 'Qualifications', [
  ...clickAdd('pim-qual-skill', 'Skills'),
  ...openSelect('pim-qual-skill', 'Skill'),
  { tool: 'browser_network_requests', args: { filter: '/api/v2/admin/' }, name: 'pim-qualifications-add-network' },
]);
// PIM Memberships → memberships
page('pim-memberships', `/pim/viewMemberships/empNumber/${EMP}`, 'Assigned Memberships', [
  ...clickAdd('pim-memb', 'Assigned Memberships'),
  ...openSelect('pim-memb-membership', 'Membership'),
  { tool: 'browser_network_requests', args: { filter: '/api/v2/admin/' }, name: 'pim-memberships-add-network' },
]);
// PIM Add Employee with login → Admin user-name uniqueness
page('pim-add-employee', '/pim/addEmployee', 'Add Employee', [
  { tool: 'browser_click', args: { element: 'Create Login Details toggle', target: '.oxd-switch-input' }, name: 'pim-add-login-toggle' },
  { tool: 'browser_type', args: { element: 'Username', target: '.oxd-input-group:has(label:text-is("Username")) input', text: 'Admin' }, name: 'pim-add-username-type' },
  { tool: 'browser_press_key', args: { key: 'Tab' }, name: 'pim-add-username-tab' },
  { tool: 'browser_wait_for', args: { time: 4 }, name: 'pim-add-username-settle' },
  { tool: 'browser_snapshot', args: { target: 'form' }, name: 'pim-add-username-form' },
  { tool: 'browser_network_requests', args: { filter: '/api/v2/admin/' }, name: 'pim-add-username-network' },
]);
// Directory → job title, location filters
page('directory', '/directory/viewDirectory', 'Directory', [
  ...openSelect('directory-jobtitle', 'Job Title'),
  ...openSelect('directory-location', 'Location'),
]);
// Recruitment add vacancy → job title
page('recruitment-add-vacancy', '/recruitment/addJobVacancy', 'Add Vacancy', [
  ...openSelect('recruitment-vacancy-jobtitle', 'Job Title'),
]);
// Performance add KPI → job title
page('performance-add-kpi', '/performance/saveKpi', 'Add Key Performance Indicator', [
  ...openSelect('performance-kpi-jobtitle', 'Job Title'),
]);
// Leave list → sub unit filter
page('leave-list', '/leave/viewLeaveList', 'Leave List', [
  ...openSelect('leave-list-subunit', 'Sub Unit'),
]);
// Dashboard → subunit / location widgets
page('dashboard', '/dashboard/index', 'Time at Work');
// Admin user list role filter (Admin-internal, for role values)
page('admin-users-roles', '/admin/viewSystemUsers', 'System Users', [
  ...openSelect('admin-users-role', 'User Role'),
  ...openSelect('admin-users-status', 'Status'),
]);
// Admin Add User → role options (assignable roles)
page('admin-adduser-roles', '/admin/saveSystemUser', 'Add User', [
  ...openSelect('admin-adduser-role', 'User Role'),
]);
// Logout, then the login page: corporate branding assets are requested without a session
plan.push({ tool: 'browser_navigate', args: { url: 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/logout' }, name: 'logout' });
plan.push({ tool: 'browser_wait_for', args: { text: 'Login', time: 30 }, name: 'logout-wait' });
plan.push({ tool: 'browser_network_requests', args: { static: true, filter: 'theme|branding|image' }, name: 'login-branding-requests' });

writeFileSync('m2-deep-exploration/plans/m2-03-admin-dependencies.json', JSON.stringify(plan, null, 1));
console.log(`${plan.length} steps`);

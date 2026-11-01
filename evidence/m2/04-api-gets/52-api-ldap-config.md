# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/ldap-config', { method: 'GET', headers: { Accept: 'application/json' } }); const t = await r.text(); return JSON.stringify({ request: 'GET /api/v2/admin/ldap-config', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + '...[truncated]' : t }); }"}

### Result
"{\"request\":\"GET /api/v2/admin/ldap-config\",\"status\":200,\"body\":\"{\\\"data\\\":{\\\"enable\\\":false,\\\"hostname\\\":\\\"localhost\\\",\\\"port\\\":389,\\\"encryption\\\":\\\"none\\\",\\\"ldapImplementation\\\":\\\"OpenLDAP\\\",\\\"bindAnonymously\\\":false,\\\"bindUserDN\\\":null,\\\"hasBindUserPassword\\\":false,\\\"userLookupSettings\\\":[],\\\"dataMapping\\\":{\\\"firstName\\\":\\\"givenName\\\",\\\"middleName\\\":null,\\\"lastName\\\":\\\"sn\\\",\\\"workEmail\\\":null,\\\"employeeId\\\":null,\\\"userStatus\\\":null},\\\"mergeLDAPUsersWithExistingSystemUsers\\\":false,\\\"syncInterval\\\":1},\\\"meta\\\":[],\\\"rels\\\":[]}\"}"
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/ldap-config\', { method: \'GET\', headers: { Accept: \'application/json\' } }); const t = await r.text(); return JSON.stringify({ request: \'GET /api/v2/admin/ldap-config\', status: r.status, body: t.length > 6000 ? t.slice(0, 6000) + \'...[truncated]\' : t }); }');
```

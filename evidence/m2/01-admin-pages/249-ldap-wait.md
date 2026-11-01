# browser_wait_for

args: {"text":"LDAP","time":30}

### Result
Waited for LDAP
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 30 * 1000));
await page.getByText("LDAP").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/ldapConfiguration
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-29T12-53-11-014Z.yml)
### Events
- New console entries: evidence\playwright-mcp\console-2026-10-29T12-52-40-457Z.log#L1

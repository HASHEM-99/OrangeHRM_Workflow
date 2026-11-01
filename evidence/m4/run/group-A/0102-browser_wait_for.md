# browser_wait_for

args: {"text":"LDAP Configuration","time":30}

### Result
Waited for LDAP Configuration
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 30 * 1000));
await page.getByText("LDAP Configuration").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/ldapConfiguration
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-29T22-33-30-968Z.yml)
### Events
- New console entries: evidence\playwright-mcp\console-2026-10-29T22-33-00-419Z.log#L1

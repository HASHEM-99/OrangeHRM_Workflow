# browser_wait_for

args: {"text":"Assigned Memberships","time":30}

### Result
Waited for Assigned Memberships
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 30 * 1000));
await page.getByText("Assigned Memberships").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewMemberships/empNumber/7
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-29T12-49-45-564Z.yml)

# browser_wait_for

args: {"text":"Assigned Memberships","time":5}

### Result
Waited for Assigned Memberships
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 5 * 1000));
await page.getByText("Assigned Memberships").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewMemberships/empNumber/136
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-30T13-22-54-263Z.yml)

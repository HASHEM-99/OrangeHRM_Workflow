# browser_wait_for

args: {"text":"Add Membership","time":30}

### Result
Waited for Add Membership
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 30 * 1000));
await page.getByText("Add Membership").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveMemberships
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-29T22-52-07-131Z.yml)

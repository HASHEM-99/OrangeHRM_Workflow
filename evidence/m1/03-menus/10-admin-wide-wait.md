# browser_wait_for

args: {"text":"User Management","time":30}

### Result
Waited for User Management
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 30 * 1000));
await page.getByText("User Management").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-24T16-12-28-211Z.yml)
### Events
- New console entries: evidence\playwright-mcp\console-2026-10-24T16-11-57-415Z.log#L1-L6

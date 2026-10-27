# browser_wait_for

args: {"text":"Leave List","time":30}

### Result
Waited for Leave List
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 30 * 1000));
await page.getByText("Leave List").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewLeaveList
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-24T16-05-01-938Z.yml)

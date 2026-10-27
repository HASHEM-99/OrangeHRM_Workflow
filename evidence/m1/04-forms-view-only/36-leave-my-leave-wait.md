# browser_wait_for

args: {"text":"My Leave List","time":30}

### Result
Waited for My Leave List
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 30 * 1000));
await page.getByText("My Leave List").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewMyLeaveList
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-24T16-22-35-188Z.yml)

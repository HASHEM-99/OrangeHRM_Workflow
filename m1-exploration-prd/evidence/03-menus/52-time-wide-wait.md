# browser_wait_for

args: {"text":"Timesheets","time":30}

### Result
Waited for Timesheets
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 30 * 1000));
await page.getByText("Timesheets").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/time/viewEmployeeTimesheet
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-24T16-14-14-017Z.yml)

# browser_wait_for

args: {"text":"Assigned Supervisors","time":5}

### Result
Waited for Assigned Supervisors
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 5 * 1000));
await page.getByText("Assigned Supervisors").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewReportToDetails/empNumber/358
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-30T13-38-03-038Z.yml)

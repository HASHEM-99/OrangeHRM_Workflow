# browser_click

args: {"element":"Timesheets menu","target":"nav[aria-label=\"Topbar Menu\"] >> text=\"Timesheets\""}

### Ran Playwright code
```js
await page.locator('nav[aria-label="Topbar Menu"]').locator('text="Timesheets"').click();
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/time/viewEmployeeTimesheet
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-24T16-14-16-668Z.yml)

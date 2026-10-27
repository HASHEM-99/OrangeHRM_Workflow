# browser_click

args: {"element":"Reports menu","target":"nav[aria-label=\"Topbar Menu\"] >> text=\"Reports\""}

### Ran Playwright code
```js
await page.locator('nav[aria-label="Topbar Menu"]').locator('text="Reports"').click();
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewDefinedPredefinedReports
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-24T16-13-08-311Z.yml)

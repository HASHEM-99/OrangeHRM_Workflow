# browser_click

args: {"element":"Manage Reviews menu","target":"nav[aria-label=\"Topbar Menu\"] >> text=\"Manage Reviews\""}

### Ran Playwright code
```js
await page.locator('nav[aria-label="Topbar Menu"]').locator('text="Manage Reviews"').click();
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/performance/searchEvaluatePerformanceReview
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-24T16-14-52-476Z.yml)

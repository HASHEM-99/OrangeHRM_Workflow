# browser_click

args: {"element":"Configure menu","target":"nav[aria-label=\"Topbar Menu\"] >> text=\"Configure\""}

### Ran Playwright code
```js
await page.locator('nav[aria-label="Topbar Menu"]').locator('text="Configure"').click();
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/performance/searchEvaluatePerformanceReview
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-24T16-14-51-882Z.yml)

# browser_click

args: {"element":"Configuration menu","target":"nav[aria-label=\"Topbar Menu\"] >> text=\"Configuration\""}

### Ran Playwright code
```js
await page.locator('nav[aria-label="Topbar Menu"]').locator('text="Configuration"').click();
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/claim/viewAssignClaim
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-24T16-15-25-964Z.yml)

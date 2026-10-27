# browser_click

args: {"element":"Entitlements menu","target":"nav[aria-label=\"Topbar Menu\"] >> text=\"Entitlements\""}

### Ran Playwright code
```js
await page.locator('nav[aria-label="Topbar Menu"]').locator('text="Entitlements"').click();
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewLeaveList
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-24T16-13-41-727Z.yml)

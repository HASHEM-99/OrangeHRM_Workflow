# browser_click

args: {"element":"User Management menu","target":"nav[aria-label=\"Topbar Menu\"] >> text=\"User Management\""}

### Ran Playwright code
```js
await page.locator('nav[aria-label="Topbar Menu"]').locator('text="User Management"').click();
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-24T16-12-30-906Z.yml)

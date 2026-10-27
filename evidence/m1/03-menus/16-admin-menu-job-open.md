# browser_click

args: {"element":"Job menu","target":"nav[aria-label=\"Topbar Menu\"] >> text=\"Job\""}

### Ran Playwright code
```js
await page.locator('nav[aria-label="Topbar Menu"]').locator('text="Job"').click();
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-24T16-12-31-512Z.yml)

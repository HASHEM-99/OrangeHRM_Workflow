# browser_click

args: {"element":"Qualifications menu","target":"nav[aria-label=\"Topbar Menu\"] >> text=\"Qualifications\""}

### Ran Playwright code
```js
await page.locator('nav[aria-label="Topbar Menu"]').locator('text="Qualifications"').click();
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-24T16-12-32-741Z.yml)

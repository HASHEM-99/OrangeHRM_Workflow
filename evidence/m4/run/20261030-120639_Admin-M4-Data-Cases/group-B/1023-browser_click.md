# browser_click

args: {"element":"form:has(label:text-matches(\"^Name\\*?$\")) button[type=\"submit\"] >> nth=0","target":"form:has(label:text-matches(\"^Name\\*?$\")) button[type=\"submit\"] >> nth=0"}

### Ran Playwright code
```js
await page.locator('form:has(label:text-matches("^Name\\*?$")) button[type="submit"]').first().click();
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/payGrade/6
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-30T12-43-23-837Z.yml)

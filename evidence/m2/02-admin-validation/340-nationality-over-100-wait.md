# browser_wait_for

args: {"text":"Add Nationality","time":30}

### Result
Waited for Add Nationality
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 30 * 1000));
await page.getByText("Add Nationality").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveNationality
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-29T13-24-29-055Z.yml)

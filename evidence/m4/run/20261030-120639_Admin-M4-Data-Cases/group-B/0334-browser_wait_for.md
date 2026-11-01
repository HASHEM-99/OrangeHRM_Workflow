# browser_wait_for

args: {"text":"Edit Work Shift","time":5}

### Result
Waited for Edit Work Shift
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 5 * 1000));
await page.getByText("Edit Work Shift").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveWorkShifts/3
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-30T12-18-01-648Z.yml)

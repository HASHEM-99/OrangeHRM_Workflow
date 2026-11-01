# browser_wait_for

args: {"text":"Pay Grades","time":5}

### Result
Waited for Pay Grades
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 5 * 1000));
await page.getByText("Pay Grades").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewPayGrades
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-30T13-31-54-450Z.yml)

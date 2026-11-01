# browser_wait_for

args: {"text":"Assigned Salary Components","time":5}

### Result
Waited for Assigned Salary Components
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 5 * 1000));
await page.getByText("Assigned Salary Components").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewSalaryList/empNumber/136
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-30T13-28-46-648Z.yml)

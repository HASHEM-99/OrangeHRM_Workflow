# browser_wait_for

args: {"text":"Assigned Salary Components","time":30}

### Result
Waited for Assigned Salary Components
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 30 * 1000));
await page.getByText("Assigned Salary Components").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewSalaryList/empNumber/116
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-29T12-59-03-664Z.yml)

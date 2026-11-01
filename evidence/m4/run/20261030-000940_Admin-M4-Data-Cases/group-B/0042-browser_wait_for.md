# browser_wait_for

args: {"text":"Add Vacancy","time":5}

### Result
Waited for Add Vacancy
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 5 * 1000));
await page.getByText("Add Vacancy").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/addJobVacancy
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-30T00-11-13-435Z.yml)

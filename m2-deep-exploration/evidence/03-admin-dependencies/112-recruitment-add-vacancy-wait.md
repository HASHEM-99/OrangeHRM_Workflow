# browser_wait_for

args: {"text":"Add Vacancy","time":30}

### Result
Waited for Add Vacancy
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 30 * 1000));
await page.getByText("Add Vacancy").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/addJobVacancy
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-29T12-51-42-955Z.yml)

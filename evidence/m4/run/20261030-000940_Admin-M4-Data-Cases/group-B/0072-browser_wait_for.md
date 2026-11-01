# browser_wait_for

args: {"text":"Job Titles","time":5}

### Result
Waited for Job Titles
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 5 * 1000));
await page.getByText("Job Titles").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewJobTitleList
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-30T00-12-08-143Z.yml)

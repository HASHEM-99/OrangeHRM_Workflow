# browser_wait_for

args: {"text":"Yes, Delete","time":5}

### Result
Waited for Yes, Delete
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 5 * 1000));
await page.getByText("Yes, Delete").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/employmentStatus
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-30T13-04-33-202Z.yml)

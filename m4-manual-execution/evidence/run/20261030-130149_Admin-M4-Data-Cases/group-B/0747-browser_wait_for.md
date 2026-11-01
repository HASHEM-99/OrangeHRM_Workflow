# browser_wait_for

args: {"text":"Edit Pay Grade","time":5}

### Result
Waited for Edit Pay Grade
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 5 * 1000));
await page.getByText("Edit Pay Grade").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/payGrade/11
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-30T13-29-11-796Z.yml)

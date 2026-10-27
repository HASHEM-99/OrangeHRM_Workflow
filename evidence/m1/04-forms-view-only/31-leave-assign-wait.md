# browser_wait_for

args: {"text":"Assign Leave","time":30}

### Result
Waited for Assign Leave
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 30 * 1000));
await page.getByText("Assign Leave").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/leave/assignLeave
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-24T16-22-02-519Z.yml)

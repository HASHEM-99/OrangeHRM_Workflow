# browser_wait_for

args: {"text":"Add User","time":30}

### Result
Waited for Add User
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 30 * 1000));
await page.getByText("Add User").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-29T21-37-34-007Z.yml)
### Events
- New console entries: evidence\playwright-mcp\console-2026-10-29T21-37-03-223Z.log#L1-L5

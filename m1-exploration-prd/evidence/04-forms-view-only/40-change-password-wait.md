# browser_wait_for

args: {"text":"Update Password","time":30}

### Result
Waited for Update Password
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 30 * 1000));
await page.getByText("Update Password").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/pim/updatePassword
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-24T16-23-07-877Z.yml)
### Events
- New console entries: evidence\playwright-mcp\console-2026-10-24T16-22-37-250Z.log#L1

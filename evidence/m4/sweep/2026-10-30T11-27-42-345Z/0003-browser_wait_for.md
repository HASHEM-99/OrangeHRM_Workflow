# browser_wait_for

args: {"text":"Login","time":5}

### Result
Waited for Login
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 5 * 1000));
await page.getByText("Login").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-30T11-28-31-763Z.yml)
### Events
- New console entries: evidence\playwright-mcp\console-2026-10-30T11-27-47-286Z.log#L1

# browser_wait_for

args: {"text":"Email Subscriptions","time":5}

### Result
Waited for Email Subscriptions
### Ran Playwright code
```js
await new Promise(f => setTimeout(f, 5 * 1000));
await page.getByText("Email Subscriptions").first().waitFor({ state: 'visible' });
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewEmailNotification
- Page Title: OrangeHRM
### Snapshot
- [Snapshot](evidence\playwright-mcp\page-2026-10-29T23-34-33-723Z.yml)

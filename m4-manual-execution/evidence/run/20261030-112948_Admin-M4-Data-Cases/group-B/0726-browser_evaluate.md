# browser_evaluate

args: {"function":"() => document.querySelectorAll(\".oxd-form-loader, .oxd-loading-spinner\").length"}

### Result
0
### Ran Playwright code
```js
await page.evaluate('() => document.querySelectorAll(".oxd-form-loader, .oxd-loading-spinner").length');
```
### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveMemberships
- Page Title: OrangeHRM
- Console: 2 errors, 0 warnings
### Events
- New console entries: evidence\playwright-mcp\console-2026-10-30T11-59-58-271Z.log#L1-L5

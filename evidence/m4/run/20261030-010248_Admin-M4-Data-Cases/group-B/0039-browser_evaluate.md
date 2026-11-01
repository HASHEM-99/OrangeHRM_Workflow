# browser_evaluate

args: {"function":"() => document.querySelectorAll(\".oxd-form-loader, .oxd-loading-spinner\").length"}

### Result
0
### Ran Playwright code
```js
await page.evaluate('() => document.querySelectorAll(".oxd-form-loader, .oxd-loading-spinner").length');
```
### Events
- New console entries: evidence\playwright-mcp\console-2026-10-30T11-25-15-389Z.log#L1

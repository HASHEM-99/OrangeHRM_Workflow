# browser_evaluate

args: {"function":"() => document.querySelectorAll(\".oxd-form-loader, .oxd-loading-spinner\").length"}

### Result
1
### Ran Playwright code
```js
await page.evaluate('() => document.querySelectorAll(".oxd-form-loader, .oxd-loading-spinner").length');
```

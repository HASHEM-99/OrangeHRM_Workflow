# browser_evaluate

args: {"function":"() => document.querySelectorAll('input[type=\"password\"]').length"}

### Result
2
### Ran Playwright code
```js
await page.evaluate('() => document.querySelectorAll(\'input[type="password"]\').length');
```

# browser_evaluate

args: {"function":"() => [...document.querySelectorAll(\".oxd-loading-spinner\")].filter(e => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0; }).length"}

### Result
1
### Ran Playwright code
```js
await page.evaluate('() => [...document.querySelectorAll(".oxd-loading-spinner")].filter(e => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0; }).length');
```

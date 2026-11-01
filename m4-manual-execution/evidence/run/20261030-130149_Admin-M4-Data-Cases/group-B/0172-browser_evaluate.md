# browser_evaluate

args: {"function":"() => [...document.querySelectorAll(\".oxd-form-loader, .oxd-loading-spinner\")].filter(e => { const s = getComputedStyle(e); const b = e.getBoundingClientRect(); return s.display !== \"none\" && s.visibility !== \"hidden\" && Number(s.opacity) > 0 && b.width > 0 && b.height > 0; }).length"}

### Result
0
### Ran Playwright code
```js
await page.evaluate('() => [...document.querySelectorAll(".oxd-form-loader, .oxd-loading-spinner")].filter(e => { const s = getComputedStyle(e); const b = e.getBoundingClientRect(); return s.display !== "none" && s.visibility !== "hidden" && Number(s.opacity) > 0 && b.width > 0 && b.height > 0; }).length');
```

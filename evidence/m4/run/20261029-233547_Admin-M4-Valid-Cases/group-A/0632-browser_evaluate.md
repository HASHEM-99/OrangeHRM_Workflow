# browser_evaluate

args: {"function":"() => getComputedStyle(document.querySelector(\".oxd-topbar-header\") || document.body).backgroundImage"}

### Result
"linear-gradient(90deg, rgb(255, 146, 11) 0px, rgb(243, 92, 23) 90%)"
### Ran Playwright code
```js
await page.evaluate('() => getComputedStyle(document.querySelector(".oxd-topbar-header") || document.body).backgroundImage');
```

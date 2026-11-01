# browser_take_screenshot

args: {"filename":"evidence\\m4\\shots\\TC-ADM-120_header-uses-theme-colours_PASS.png","fullPage":false}

### Result
- [Screenshot of viewport](evidence\m4\shots\TC-ADM-120_header-uses-theme-colours_PASS.png)
### Ran Playwright code
```js
// Screenshot viewport and save it as evidence\m4\shots\TC-ADM-120_header-uses-theme-colours_PASS.png
await page.screenshot({
  fullPage: false,
  path: 'evidence\\m4\\shots\\TC-ADM-120_header-uses-theme-colours_PASS.png',
  scale: 'css',
  type: 'png'
});
```

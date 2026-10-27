# browser_take_screenshot

args: {"filename":"evidence\\m1\\02-module-tour\\recruitment.png","fullPage":true}

### Result
- [Screenshot of full page](evidence\m1\02-module-tour\recruitment.png)
### Ran Playwright code
```js
// Screenshot full page and save it as evidence\m1\02-module-tour\recruitment.png
await page.screenshot({
  fullPage: true,
  path: 'evidence\\m1\\02-module-tour\\recruitment.png',
  scale: 'css',
  type: 'png'
});
```

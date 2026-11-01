# browser_take_screenshot

args: {"filename":"evidence\\m4\\probe-checkbox\\users.png","fullPage":true}

### Result
- [Screenshot of full page](evidence\m4\probe-checkbox\users.png)
### Ran Playwright code
```js
// Screenshot full page and save it as evidence\m4\probe-checkbox\users.png
await page.screenshot({
  fullPage: true,
  path: 'evidence\\m4\\probe-checkbox\\users.png',
  scale: 'css',
  type: 'png'
});
```

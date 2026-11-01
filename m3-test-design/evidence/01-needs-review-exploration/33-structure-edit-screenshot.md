# browser_take_screenshot

args: {"filename":"evidence/m3/01-needs-review-exploration/structure-edit-mode.png","fullPage":true}

### Result
- [Screenshot of full page](evidence\m3\01-needs-review-exploration\structure-edit-mode.png)
### Ran Playwright code
```js
// Screenshot full page and save it as evidence\m3\01-needs-review-exploration\structure-edit-mode.png
await page.screenshot({
  fullPage: true,
  path: 'evidence\\m3\\01-needs-review-exploration\\structure-edit-mode.png',
  scale: 'css',
  type: 'png'
});
```

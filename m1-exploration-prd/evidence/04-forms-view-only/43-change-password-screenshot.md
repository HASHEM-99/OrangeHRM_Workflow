# browser_take_screenshot

args: {"filename":"evidence\\m1\\04-forms-view-only\\change-password.png","fullPage":true}

### Result
- [Screenshot of full page](evidence\m1\04-forms-view-only\change-password.png)
### Ran Playwright code
```js
// Screenshot full page and save it as evidence\m1\04-forms-view-only\change-password.png
await page.screenshot({
  fullPage: true,
  path: 'evidence\\m1\\04-forms-view-only\\change-password.png',
  scale: 'css',
  type: 'png'
});
```

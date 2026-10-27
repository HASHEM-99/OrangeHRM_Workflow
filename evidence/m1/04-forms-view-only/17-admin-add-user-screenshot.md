# browser_take_screenshot

args: {"filename":"evidence\\m1\\04-forms-view-only\\admin-add-user.png","fullPage":true}

### Result
- [Screenshot of full page](evidence\m1\04-forms-view-only\admin-add-user.png)
### Ran Playwright code
```js
// Screenshot full page and save it as evidence\m1\04-forms-view-only\admin-add-user.png
await page.screenshot({
  fullPage: true,
  path: 'evidence\\m1\\04-forms-view-only\\admin-add-user.png',
  scale: 'css',
  type: 'png'
});
```

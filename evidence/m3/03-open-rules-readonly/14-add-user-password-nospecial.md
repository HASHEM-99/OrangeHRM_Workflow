# browser_type

args: {"element":"Password (typing only, never saved)","target":".oxd-form-row.user-password-row input[type=\"password\"] >> nth=0","text":"Abcdefg1"}

### Ran Playwright code
```js
await page.locator('.oxd-form-row.user-password-row input[type="password"]').first().fill('Abcdefg1');
```

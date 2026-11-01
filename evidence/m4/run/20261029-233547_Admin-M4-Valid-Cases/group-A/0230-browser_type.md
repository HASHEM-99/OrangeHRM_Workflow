# browser_type

args: {"element":"input[type=\"password\"] >> nth=0","target":"input[type=\"password\"] >> nth=0","text":"Abc def1!x"}

### Ran Playwright code
```js
await page.locator('input[type="password"]').first().fill('Abc def1!x');
```

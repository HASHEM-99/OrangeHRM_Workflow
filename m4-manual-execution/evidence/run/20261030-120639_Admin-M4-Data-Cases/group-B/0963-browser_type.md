# browser_type

args: {"element":"form:has(label:has-text(\"Minimum Salary\")) .oxd-input-group:has(label:text-matches(\"^Maximum Salary\\*?$\")) input","target":"form:has(label:has-text(\"Minimum Salary\")) .oxd-input-group:has(label:text-matches(\"^Maximum Salary\\*?$\")) input","text":"2000"}

### Ran Playwright code
```js
await page.locator('form:has(label:has-text("Minimum Salary")) .oxd-input-group:has(label:text-matches("^Maximum Salary\\*?$")) input').fill('2000');
```

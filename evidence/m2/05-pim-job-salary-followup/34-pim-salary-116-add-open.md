# browser_click

args: {"element":"Salary Add","target":"button:has-text(\"Add\")"}

### Error
Error: browserBackend.callTool: Error: strict mode violation: locator('button:has-text("Add")') resolved to 2 elements:
    1) <button type="button" data-v-10d463b7="" data-v-3dab643a="" class="oxd-button oxd-button--medium oxd-button--text">…</button> aka getByRole('button', { name: ' Add' }).first()
    2) <button type="button" data-v-10d463b7="" data-v-3dab643a="" class="oxd-button oxd-button--medium oxd-button--text">…</button> aka getByRole('button', { name: ' Add' }).nth(1)

Call log:
[2m  - waiting for locator('button:has-text("Add")')[22m


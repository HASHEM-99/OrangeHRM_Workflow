# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/theme', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 200,
  "body": {
    "data": {
      "name": "default",
      "variables": {
        "primaryColor": "#FF7B1D",
        "primaryFontColor": "#FFFFFF",
        "secondaryColor": "#76BC21",
        "secondaryFontColor": "#FFFFFF",
        "primaryGradientStartColor": "#FF920B",
        "primaryGradientEndColor": "#F35C17"
      },
      "showSocialMediaImages": true,
      "clientLogo": null,
      "clientBanner": null,
      "loginBanner": null
    },
    "meta": [],
    "rels": []
  }
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/theme\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

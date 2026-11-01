# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/locations?limit=50&name=Canadian%20Regional%20HQ', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 200,
  "body": {
    "data": [
      {
        "id": 3,
        "name": "Canadian Regional HQ",
        "country": {
          "countryCode": "CA",
          "name": "CANADA",
          "countryName": "Canada"
        },
        "province": "",
        "city": "Ottawa",
        "address": "",
        "zipCode": "411",
        "phone": "1-876-267-6999",
        "fax": "",
        "note": "",
        "noOfEmployees": 0
      }
    ],
    "meta": {
      "total": 1
    },
    "rels": []
  }
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/locations?limit=50&name=Canadian%20Regional%20HQ\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

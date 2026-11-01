# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/locations?limit=200', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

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
      },
      {
        "id": 1,
        "name": "HQ - CA, USA",
        "country": {
          "countryCode": "US",
          "name": "UNITED STATES",
          "countryName": "United States"
        },
        "province": "CA",
        "city": "California",
        "address": "",
        "zipCode": "+1",
        "phone": "1-888-452-1508",
        "fax": "",
        "note": "",
        "noOfEmployees": 0
      },
      {
        "id": 2,
        "name": "New York Sales Office",
        "country": {
          "countryCode": "US",
          "name": "UNITED STATES",
          "countryName": "United States"
        },
        "province": "NY",
        "city": "New York",
        "address": "",
        "zipCode": "+1",
        "phone": "1 (866) 781-7104",
        "fax": "",
        "note": "",
        "noOfEmployees": 2
      },
      {
        "id": 7,
        "name": "Nexus lahore office",
        "country": {
          "countryCode": "PK",
          "name": "PAKISTAN",
          "countryName": "Pakistan"
        },
        "province": "Punjab",
        "city": "Lahore",
        "address": "House # 3 main gulberg lahore",
        "zipCode": "54000",
        "phone": "04235556670",
        "fax": "",
        "note": "HRM ",
        "noOfEmployees": 0
      },
      {
        "id": 5,
        "name": "Texas R&D",
        "country": {
          "countryCode": "US",
          "name": "UNITED STATES",
          "countryName": "United States"
        },
        "province": "TX",
        "city": "Texas",
        "address": "",
        "zipCode": "+1",
        "phone": "1 (866) 791-7204",
        "fax": "",
        "note": "",
        "noOfEmployees": 4
      }
    ],
    "meta": {
      "total": 5
    },
    "rels": []
  }
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/locations?limit=200\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

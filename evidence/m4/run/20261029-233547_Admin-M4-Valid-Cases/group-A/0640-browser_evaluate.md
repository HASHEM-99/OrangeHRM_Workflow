# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/pim/employees?limit=50&includeEmployees=onlyCurrent', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 200,
  "body": {
    "data": [
      {
        "empNumber": 230,
        "lastName": "&&%",
        "firstName": "&&&%%$",
        "middleName": "smith",
        "employeeId": "0432",
        "terminationId": null
      },
      {
        "empNumber": 104,
        "lastName": "010Z",
        "firstName": "A8DCo",
        "middleName": "4Ys",
        "employeeId": "0312",
        "terminationId": null
      },
      {
        "empNumber": 128,
        "lastName": "444444",
        "firstName": "123445",
        "middleName": "34",
        "employeeId": "dfgsjsjdh",
        "terminationId": null
      },
      {
        "empNumber": 86,
        "lastName": "5TlV",
        "firstName": "99N75",
        "middleName": "425",
        "employeeId": "0295",
        "terminationId": null
      },
      {
        "empNumber": 136,
        "lastName": "90jsnd",
        "firstName": "yedghjb1",
        "middleName": "ru84",
        "employeeId": "09876",
        "terminationId": null
      },
      {
        "empNumber": 69,
        "lastName": "Akunuri",
        "firstName": "Ranga",
        "middleName": "",
        "employeeId": "0277",
        "terminationId": null
      },
      {
        "empNumber": 234,
        "lastName": "Albano",
        "firstName": "Emanuel",
        "middleName": "Borges",
        "employeeId": "7697",
        "terminationId": null
      },
      {
        "empNumber": 183,
        "lastName": "Amiano",
        "firstName": "Timothy",
        "middleName": "Lewis ",
        "employeeId": "0383",
        "terminationId": null
      },
      {
        "empNumber": 95,
        "lastName": "Amiano",
        "firstName": "Timothy",
        "middleName": "Lewis",
        "employeeId": "0039",
        "terminationId": null
      },
      {
        "empNumber": 3,
        "lastName": "Anderson",
        "firstName": "Peter",
        "middleName": "Mac",
        "employeeId": "0007",
        "terminationId": null
      },
      {
        "empNumber": 289,
        "lastName": "arba",
        "firstName": "fede",
        "middleName": "",
        "employeeId": "0483",
        "terminationId": null
      },
      {
        "empNumber": 212,
        "lastName": "Arun Sharma",
        "firstName": "Arun Sharma",
        "middleName": "Arun Sharma",
        "employeeId": "0414",
        "terminationId": null
      },
      {
        "empNumber": 46,
        "lastName": "B",
        "firstName": "Ravi",
        "middleName": "M",
        "employeeId": "3322",
        "terminationId": null
      },
      {
        "empNumber": 166,
        "lastName": "Benny",
        "firstName": "Thomas",
        "middleName": "Kutty",
        "employeeId": "03694567",
        "terminationId": null
      },
      {
        "empNumber": 235,
        "lastName": "Borges",
        "firstName": "Emanuel",
        "middleName": "albano",
        "employeeId": "0436",
        "terminationId": null
      },
      {
        "empNumber": 116,
        "lastName": "Brown",
        "firstName": "Amelia",
        "middleName": "",
        "employeeId": "01715",
        "terminationId": null
      },
      {
        "empNumber": 160,
        "lastName": "Butler",
        "firstName": "James",
        "middleName": "",
        "employeeId": "0365",
        "terminationId": null
      },
      {
        "empNumber": 113,
        "lastName": "Carter",
        "firstName": "Charles",
        "middleName": "",
        "employeeId": "0320",
        "terminationId": null
      },
      {
        "empNumber": 360,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "2370",
        "terminationId": null
      },
      {
        "empNumber": 319,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "8993",
        "terminationId": null
      },
      {
        "empNumber": 332,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "621",
        "terminationId": null
      },
      {
        "empNumber": 366,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "1605",
        "terminationId": null
      },
      {
        "empNumber": 346,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "5989",
        "terminationId": null
      },
      {
        "empNumber": 325,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "5056",
        "terminationId": null
      },
      {
        "empNumber": 338,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "3768",
        "terminationId": null
      },
      {
        "empNumber": 372,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "8997",
        "terminationId": null
      },
      {
        "empNumber": 352,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "4175",
        "terminationId": null
      },
      {
        "empNumber": 311,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "6939",
        "terminationId": null
      },
      {
        "empNumber": 378,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "1858",
        "terminationId": null
      },
      {
        "empNumber": 358,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "7213",
        "terminationId": null
      },
      {
        "empNumber": 317,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "1743",
        "terminationId": null
      },
      {
        "empNumber": 330,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "6621",
        "terminationId": null
      },
      {
        "empNumber": 364,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "351",
        "terminationId": null
      },
      {
        "empNumber": 344,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "4087",
        "terminationId": null
      },
      {
        "empNumber": 323,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "5622",
        "terminationId": null
      },
      {
        "empNumber": 336,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "1524",
        "terminationId": null
      },
      {
        "empNumber": 370,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "4938",
        "terminationId": null
      },
      {
        "empNumber": 350,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "2205",
        "terminationId": null
      },
      {
        "empNumber": 309,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "855",
        "terminationId": null
      },
      {
        "empNumber": 376,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "9191",
        "terminationId": null
      },
      {
        "empNumber": 356,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "6552",
        "terminationId": null
      },
      {
        "empNumber": 315,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "4589",
        "terminationId": null
      },
      {
        "empNumber": 328,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "1443",
        "terminationId": null
      },
      {
        "empNumber": 362,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "4495",
        "terminationId": null
      },
      {
        "empNumber": 321,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "2589",
        "terminationId": null
      },
      {
        "empNumber": 334,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "443",
        "terminationId": null
      },
      {
        "empNumber": 368,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "3884",
        "terminationId": null
      },
      {
        "empNumber": 348,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "4111",
        "terminationId": null
      },
      {
        "empNumber": 327,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "4187",
        "terminationId": null
      },
      {
        "empNumber": 307,
        "lastName": "Conceição",
        "firstName": "Lucas",
        "middleName": "Da rosa",
        "employeeId": "6389",
        "terminationId": null
      }
    ],
    "meta": {
      "total": 268
    },
    "rels": []
  }
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/pim/employees?limit=50&includeEmployees=onlyCurrent\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

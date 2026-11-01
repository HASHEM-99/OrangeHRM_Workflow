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
        "middleName": "",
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
        "empNumber": 95,
        "lastName": "Amiano",
        "firstName": "Timothy",
        "middleName": "Lewis",
        "employeeId": "0039",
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
        "empNumber": 3,
        "lastName": "Anderson",
        "firstName": "Peter",
        "middleName": "Mac",
        "employeeId": "0007",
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
        "empNumber": 96,
        "lastName": "Das",
        "firstName": "Rahul",
        "middleName": "",
        "employeeId": "0304",
        "terminationId": null
      },
      {
        "empNumber": 101,
        "lastName": "Das",
        "firstName": "Rahul",
        "middleName": "",
        "employeeId": "123",
        "terminationId": null
      },
      {
        "empNumber": 99,
        "lastName": "Das",
        "firstName": "Rahul",
        "middleName": "",
        "employeeId": "kkt",
        "terminationId": null
      },
      {
        "empNumber": 98,
        "lastName": "Das",
        "firstName": "Rahul",
        "middleName": "",
        "employeeId": null,
        "terminationId": null
      },
      {
        "empNumber": 97,
        "lastName": "Das",
        "firstName": "Rahul",
        "middleName": "",
        "employeeId": null,
        "terminationId": null
      },
      {
        "empNumber": 222,
        "lastName": "DDDD",
        "firstName": "NNNN",
        "middleName": "",
        "employeeId": "0422",
        "terminationId": null
      },
      {
        "empNumber": 215,
        "lastName": "DDDD",
        "firstName": "NNNN",
        "middleName": "",
        "employeeId": "0415",
        "terminationId": null
      },
      {
        "empNumber": 82,
        "lastName": "dulvin",
        "firstName": "savina",
        "middleName": "dulvin",
        "employeeId": "0291029900",
        "terminationId": null
      },
      {
        "empNumber": 94,
        "lastName": "dulvin",
        "firstName": "savina",
        "middleName": "dulvin",
        "employeeId": "0303029900",
        "terminationId": null
      },
      {
        "empNumber": 84,
        "lastName": "dulvin",
        "firstName": "savina",
        "middleName": "dulvin",
        "employeeId": "0293029900",
        "terminationId": null
      },
      {
        "empNumber": 213,
        "lastName": "Employee",
        "firstName": "Test",
        "middleName": "",
        "employeeId": "4471",
        "terminationId": null
      },
      {
        "empNumber": 216,
        "lastName": "Employee",
        "firstName": "Test",
        "middleName": "",
        "employeeId": "5244",
        "terminationId": null
      },
      {
        "empNumber": 156,
        "lastName": "Evans",
        "firstName": "Joseph",
        "middleName": "",
        "employeeId": "0361",
        "terminationId": null
      },
      {
        "empNumber": 224,
        "lastName": "First",
        "firstName": "DuplicateUpdate",
        "middleName": "",
        "employeeId": "0426",
        "terminationId": null
      },
      {
        "empNumber": 198,
        "lastName": "First",
        "firstName": "DuplicateUpdate",
        "middleName": "",
        "employeeId": "0400",
        "terminationId": null
      },
      {
        "empNumber": 58,
        "lastName": "g",
        "firstName": "savi",
        "middleName": "N",
        "employeeId": "0266",
        "terminationId": null
      },
      {
        "empNumber": 231,
        "lastName": "Granada Contreras",
        "firstName": "Valery",
        "middleName": "",
        "employeeId": "0433",
        "terminationId": null
      },
      {
        "empNumber": 161,
        "lastName": "Gupta",
        "firstName": "Radha",
        "middleName": "",
        "employeeId": "0366",
        "terminationId": null
      },
      {
        "empNumber": 9,
        "lastName": "Hamilton",
        "firstName": "Russel",
        "middleName": "",
        "employeeId": "0034",
        "terminationId": null
      },
      {
        "empNumber": 11,
        "lastName": "Harmony",
        "firstName": "Rebecca",
        "middleName": "",
        "employeeId": "0042",
        "terminationId": null
      },
      {
        "empNumber": 83,
        "lastName": "hbfqkhjfqbhbfqkhjfqb",
        "firstName": "bmrtahvwhibmrtahvwhi",
        "middleName": "",
        "employeeId": "0292",
        "terminationId": null
      },
      {
        "empNumber": 91,
        "lastName": "hgfkag",
        "firstName": "Sagar",
        "middleName": "hag",
        "employeeId": "0300",
        "terminationId": null
      },
      {
        "empNumber": 135,
        "lastName": "hh",
        "firstName": "hh",
        "middleName": "",
        "employeeId": "0315hh",
        "terminationId": null
      },
      {
        "empNumber": 70,
        "lastName": "hzzdyzwxmwhzzdyzwxmw",
        "firstName": "uehwadquzwuehwadquzw",
        "middleName": "",
        "employeeId": "0279",
        "terminationId": null
      },
      {
        "empNumber": 81,
        "lastName": "ibuvlwtfsfibuvlwtfsf",
        "firstName": "dhbrukkuzldhbrukkuzl",
        "middleName": "",
        "employeeId": "0290",
        "terminationId": null
      },
      {
        "empNumber": 118,
        "lastName": "Jones",
        "firstName": "Emily",
        "middleName": "",
        "employeeId": "09557",
        "terminationId": null
      },
      {
        "empNumber": 39,
        "lastName": "Kohli",
        "firstName": "Virat",
        "middleName": "",
        "employeeId": "0249",
        "terminationId": null
      },
      {
        "empNumber": 111,
        "lastName": "L",
        "firstName": "Tristan",
        "middleName": "",
        "employeeId": "0318",
        "terminationId": null
      },
      {
        "empNumber": 112,
        "lastName": "latha",
        "firstName": "sree",
        "middleName": "hema",
        "employeeId": "0319",
        "terminationId": null
      },
      {
        "empNumber": 157,
        "lastName": "LName",
        "firstName": "FName",
        "middleName": "Mname",
        "employeeId": "1235",
        "terminationId": null
      },
      {
        "empNumber": 137,
        "lastName": "LName",
        "firstName": "Qwerty",
        "middleName": "Qwerty",
        "employeeId": "1234",
        "terminationId": null
      },
      {
        "empNumber": 52,
        "lastName": "lszuvmchnilszuvmchni",
        "firstName": "rkbqaoxdhzrkbqaoxdhz",
        "middleName": "",
        "employeeId": "0261",
        "terminationId": null
      },
      {
        "empNumber": 140,
        "lastName": "ltdyyf",
        "firstName": "ftndlm",
        "middleName": "",
        "employeeId": "ATPValue",
        "terminationId": null
      },
      {
        "empNumber": 149,
        "lastName": "ltpugr",
        "firstName": "ftioiu",
        "middleName": "",
        "employeeId": "ATPValue",
        "terminationId": null
      },
      {
        "empNumber": 141,
        "lastName": "ltpugr",
        "firstName": "ftioiu",
        "middleName": "",
        "employeeId": "ATPValue",
        "terminationId": null
      }
    ],
    "meta": {
      "total": 146
    },
    "rels": []
  }
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/pim/employees?limit=50&includeEmployees=onlyCurrent\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

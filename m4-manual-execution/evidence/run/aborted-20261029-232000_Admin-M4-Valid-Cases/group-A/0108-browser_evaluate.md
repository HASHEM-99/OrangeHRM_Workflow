# browser_evaluate

args: {"function":"async () => { const r = await fetch('/web/index.php/api/v2/admin/users?limit=50&offset=0&sortField=u.userName&sortOrder=ASC', { method: 'GET', credentials: 'same-origin' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }"}

### Result
{
  "status": 200,
  "body": {
    "data": [
      {
        "id": 67,
        "userName": "abcde1793313111574",
        "deleted": false,
        "status": true,
        "employee": {
          "empNumber": 213,
          "employeeId": "4471",
          "firstName": "Test",
          "middleName": "",
          "lastName": "Employee",
          "terminationId": null
        },
        "userRole": {
          "id": 2,
          "name": "ESS",
          "displayName": "ESS"
        }
      },
      {
        "id": 68,
        "userName": "abcdefghij1234567890abcdefg1793313142073",
        "deleted": false,
        "status": true,
        "employee": {
          "empNumber": 216,
          "employeeId": "5244",
          "firstName": "Test",
          "middleName": "",
          "lastName": "Employee",
          "terminationId": null
        },
        "userRole": {
          "id": 2,
          "name": "ESS",
          "displayName": "ESS"
        }
      },
      {
        "id": 1,
        "userName": "Admin",
        "deleted": false,
        "status": true,
        "employee": {
          "empNumber": 7,
          "employeeId": "770313",
          "firstName": "John",
          "middleName": "",
          "lastName": "Smith",
          "terminationId": null
        },
        "userRole": {
          "id": 1,
          "name": "Admin",
          "displayName": "Admin"
        }
      },
      {
        "id": 62,
        "userName": "ess312473687",
        "deleted": false,
        "status": true,
        "employee": {
          "empNumber": 205,
          "employeeId": "12473687",
          "firstName": "HRM_Apply",
          "middleName": "",
          "lastName": "TestEmp",
          "terminationId": null
        },
        "userRole": {
          "id": 2,
          "name": "ESS",
          "displayName": "ESS"
        }
      },
      {
        "id": 54,
        "userName": "FMLName",
        "deleted": false,
        "status": true,
        "employee": {
          "empNumber": 137,
          "employeeId": "1234",
          "firstName": "Qwerty",
          "middleName": "Qwerty",
          "lastName": "LName",
          "terminationId": null
        },
        "userRole": {
          "id": 2,
          "name": "ESS",
          "displayName": "ESS"
        }
      },
      {
        "id": 55,
        "userName": "FMLName1",
        "deleted": false,
        "status": true,
        "employee": {
          "empNumber": 157,
          "employeeId": "1235",
          "firstName": "FName",
          "middleName": "Mname",
          "lastName": "LName",
          "terminationId": null
        },
        "userRole": {
          "id": 2,
          "name": "ESS",
          "displayName": "ESS"
        }
      },
      {
        "id": 57,
        "userName": "HRM_LeaveE2E_U1630126",
        "deleted": false,
        "status": true,
        "employee": {
          "empNumber": 179,
          "employeeId": "0382",
          "firstName": "HRM_LeaveE2E1630126",
          "middleName": "",
          "lastName": "TestEmp",
          "terminationId": null
        },
        "userRole": {
          "id": 2,
          "name": "ESS",
          "displayName": "ESS"
        }
      },
      {
        "id": 60,
        "userName": "HRM_LeaveE2E_U2f2dfbae",
        "deleted": false,
        "status": true,
        "employee": {
          "empNumber": 204,
          "employeeId": "0406",
          "firstName": "HRM_LeaveE2E2f2dfbae",
          "middleName": "",
          "lastName": "TestEmp",
          "terminationId": null
        },
        "userRole": {
          "id": 2,
          "name": "ESS",
          "displayName": "ESS"
        }
      },
      {
        "id": 64,
        "userName": "HRM_LeaveE2E_U7a1e6b05",
        "deleted": false,
        "status": true,
        "employee": {
          "empNumber": 207,
          "employeeId": "0409",
          "firstName": "HRM_LeaveE2E7a1e6b05",
          "middleName": "",
          "lastName": "TestEmp",
          "terminationId": null
        },
        "userRole": {
          "id": 2,
          "name": "ESS",
          "displayName": "ESS"
        }
      },
      {
        "id": 59,
        "userName": "HRM_LeaveE2E_Uc7fef12c",
        "deleted": false,
        "status": true,
        "employee": {
          "empNumber": 202,
          "employeeId": "0404",
          "firstName": "HRM_LeaveE2Ec7fef12c",
          "middleName": "",
          "lastName": "TestEmp",
          "terminationId": null
        },
        "userRole": {
          "id": 2,
          "name": "ESS",
          "displayName": "ESS"
        }
      },
      {
        "id": 56,
        "userName": "Jobinsam@6742",
        "deleted": false,
        "status": true,
        "employee": {
          "empNumber": 165,
          "employeeId": "0367010",
          "firstName": "Jobin",
          "middleName": "Mathew",
          "lastName": "Sam",
          "terminationId": null
        },
        "userRole": {
          "id": 2,
          "name": "ESS",
          "displayName": "ESS"
        }
      },
      {
        "id": 66,
        "userName": "paul.admin1793313094658",
        "deleted": false,
        "status": true,
        "employee": {
          "empNumber": 216,
          "employeeId": "5244",
          "firstName": "Test",
          "middleName": "",
          "lastName": "Employee",
          "terminationId": null
        },
        "userRole": {
          "id": 1,
          "name": "Admin",
          "displayName": "Admin"
        }
      },
      {
        "id": 69,
        "userName": "paul.collins1793313172105",
        "deleted": false,
        "status": true,
        "employee": {
          "empNumber": 216,
          "employeeId": "5244",
          "firstName": "Test",
          "middleName": "",
          "lastName": "Employee",
          "terminationId": null
        },
        "userRole": {
          "id": 2,
          "name": "ESS",
          "displayName": "ESS"
        }
      },
      {
        "id": 70,
        "userName": "paul.collins1793313201354",
        "deleted": false,
        "status": true,
        "employee": {
          "empNumber": 216,
          "employeeId": "5244",
          "firstName": "Test",
          "middleName": "",
          "lastName": "Employee",
          "terminationId": null
        },
        "userRole": {
          "id": 2,
          "name": "ESS",
          "displayName": "ESS"
        }
      },
      {
        "id": 65,
        "userName": "paul.collins21793313077908",
        "deleted": false,
        "status": false,
        "employee": {
          "empNumber": 216,
          "employeeId": "5244",
          "firstName": "Test",
          "middleName": "",
          "lastName": "Employee",
          "terminationId": null
        },
        "userRole": {
          "id": 2,
          "name": "ESS",
          "displayName": "ESS"
        }
      },
      {
        "id": 58,
        "userName": "TAmiano",
        "deleted": false,
        "status": true,
        "employee": {
          "empNumber": 183,
          "employeeId": "0383",
          "firstName": "Timothy",
          "middleName": "Lewis ",
          "lastName": "Amiano",
          "terminationId": null
        },
        "userRole": {
          "id": 2,
          "name": "ESS",
          "displayName": "ESS"
        }
      },
      {
        "id": 71,
        "userName": "TAmiano7",
        "deleted": false,
        "status": true,
        "employee": {
          "empNumber": 183,
          "employeeId": "0383",
          "firstName": "Timothy",
          "middleName": "Lewis ",
          "lastName": "Amiano",
          "terminationId": null
        },
        "userRole": {
          "id": 2,
          "name": "ESS",
          "displayName": "ESS"
        }
      },
      {
        "id": 61,
        "userName": "TAmianos",
        "deleted": false,
        "status": true,
        "employee": {
          "empNumber": 183,
          "employeeId": "0383",
          "firstName": "Timothy",
          "middleName": "Lewis ",
          "lastName": "Amiano",
          "terminationId": null
        },
        "userRole": {
          "id": 2,
          "name": "ESS",
          "displayName": "ESS"
        }
      },
      {
        "id": 72,
        "userName": "valerygranada01",
        "deleted": false,
        "status": true,
        "employee": {
          "empNumber": 231,
          "employeeId": "0433",
          "firstName": "Valery",
          "middleName": "",
          "lastName": "Granada Contreras",
          "terminationId": null
        },
        "userRole": {
          "id": 2,
          "name": "ESS",
          "displayName": "ESS"
        }
      }
    ],
    "meta": {
      "total": 19
    },
    "rels": []
  }
}
### Ran Playwright code
```js
await page.evaluate('async () => { const r = await fetch(\'/web/index.php/api/v2/admin/users?limit=50&offset=0&sortField=u.userName&sortOrder=ASC\', { method: \'GET\', credentials: \'same-origin\' }); let b = null; try { b = await r.json(); } catch (e) {} return { status: r.status, body: b }; }');
```

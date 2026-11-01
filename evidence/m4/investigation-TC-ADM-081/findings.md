# TC-ADM-081 investigation

- created "QA_AI_1030inv_Unit" (id 19)
- subunit API calls: [{"i":18,"method":"GET","url":"/admin/subunits?mode=tree","status":"200"},{"i":19,"method":"GET","url":"/admin/subunits/19","status":"200"},{"i":20,"method":"GET","url":"/admin/subunits","status":"200"},{"i":21,"method":"PUT","url":"/admin/subunits/19","status":"422"}]
- PUT /admin/subunits/19 request-body: ### Result {"unitId":null,"name":"QA_AI_1030inv_Unit_Ed","description":null}
- PUT /admin/subunits/19 response-body: ### Result {"error":{"status":"422","message":"Invalid Parameter","data":{"invalidParamKeys":["unitId","description"]}}}
- dialog still open after Save: true
- visible spinners: 1
- stored name after Save: QA_AI_1030inv_Unit
- console: ### Result Total messages: 2 (Errors: 2, Warnings: 0) [ERROR] Failed to load resource: the server responded with a status of 422 () @ https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/admin/subunits/19:0 fe
- cleanup: DELETE /admin/subunits/19 → HTTP 200

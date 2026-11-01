# browser_network_requests

args: {"filter":"/api/v2/"}

### Result
18. [GET] https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/core/validation/unique?value=QA_AI_1030a_PayGrade&entityName=PayGrade&attributeName=name => [200] 
19. [GET] https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/core/validation/unique?value=QA_AI_1030a_PayGrade&entityName=PayGrade&attributeName=name => [200] 
20. [POST] https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/admin/pay-grades => [200] 
38. [GET] https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/admin/pay-grades/11 => [200] 
39. [GET] https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/admin/pay-grades/11/currencies?limit=50&offset=0 => [200] 
40. [GET] https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/core/validation/unique?value=QA_AI_1030a_PayGrade&entityName=PayGrade&attributeName=name&entityId=11 => [200] 

Note: 32 static requests not shown, run with "static" option to see them.

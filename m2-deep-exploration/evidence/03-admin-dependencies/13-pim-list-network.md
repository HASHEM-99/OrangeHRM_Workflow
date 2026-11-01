# browser_network_requests

args: {"filter":"/api/v2/admin/|/api/v2/pim/employees\\?|/api/v2/dashboard/"}

### Result
18. [GET] https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/pim/employees?limit=50&offset=0&model=detailed&includeEmployees=onlyCurrent&sortField=employee.firstName&sortOrder=ASC => [200] 
19. [GET] https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/admin/employment-statuses?limit=0 => [200] 
20. [GET] https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/admin/job-titles?limit=0 => [200] 
21. [GET] https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/admin/subunits => [200] 

Note: 16 static requests not shown, run with "static" option to see them.

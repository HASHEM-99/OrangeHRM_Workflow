# browser_network_requests

args: {"filter":"/api/v2/admin/|/api/v2/pim/employees\\?|/api/v2/dashboard/"}

### Result
19. [GET] https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/dashboard/employees/time-at-work?timezoneOffset=3&currentDate=2026-10-29&currentTime=15:52 => [200] 
20. [GET] https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/dashboard/employees/action-summary => [200] 
21. [GET] https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/dashboard/shortcuts => [200] 
23. [GET] https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/dashboard/employees/leaves?date=2026-10-29 => [200] 
24. [GET] https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/dashboard/employees/subunit => [200] 
25. [GET] https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/dashboard/employees/locations => [200] 

Note: 17 static requests not shown, run with "static" option to see them.

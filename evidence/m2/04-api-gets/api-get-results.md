| Probe | Request | Status | Result (abridged) |
|---|---|---|---|
| users-default | GET /api/v2/admin/users | 200 | data[20] first keys: id,userName,deleted,status,employee,userRole meta={"total":20} |
| users-limit2 | GET /api/v2/admin/users?limit=2&offset=0 | 200 | data[2] first keys: id,userName,deleted,status,employee,userRole meta={"total":20} |
| users-limit2-offset2 | GET /api/v2/admin/users?limit=2&offset=2 | 200 | data[2] first keys: id,userName,deleted,status,employee,userRole meta={"total":20} |
| users-sort-desc | GET /api/v2/admin/users?limit=5&sortField=u.userName&sortOrder=DESC | 200 | data[5] first keys: id,userName,deleted,status,employee,userRole meta={"total":20} |
| users-filter-username | GET /api/v2/admin/users?username=Admin | 200 | data[1] first keys: id,userName,deleted,status,employee,userRole meta={"total":1} |
| users-filter-role-admin | GET /api/v2/admin/users?userRoleId=1 | 200 | data[5] first keys: id,userName,deleted,status,employee,userRole meta={"total":5} |
| users-filter-role-ess | GET /api/v2/admin/users?userRoleId=2 | 200 | data[15] first keys: id,userName,deleted,status,employee,userRole meta={"total":15} |
| users-filter-status-false | GET /api/v2/admin/users?status=false | 200 | data[2] first keys: id,userName,deleted,status,employee,userRole meta={"total":2} |
| users-unknown-param | GET /api/v2/admin/users?foo=bar | 422 | error: {"status":"422","message":"Invalid Parameter","data":{"invalidParamKeys":["foo"]}} |
| users-bad-sortfield | GET /api/v2/admin/users?sortField=password | 422 | error: {"status":"422","message":"Invalid Parameter","data":{"invalidParamKeys":["sortField"]}} |
| users-bad-sortorder | GET /api/v2/admin/users?sortOrder=UP | 422 | error: {"status":"422","message":"Invalid Parameter","data":{"invalidParamKeys":["sortOrder"]}} |
| users-negative-limit | GET /api/v2/admin/users?limit=-1 | 422 | error: {"status":"422","message":"Invalid Parameter","data":{"invalidParamKeys":["limit"]}} |
| users-one-missing | GET /api/v2/admin/users/999999 | 404 | error: {"status":"404","message":"Record Not Found"} |
| users-one-nonnumeric | GET /api/v2/admin/users/abc | 422 | error: {"status":"422","message":"Invalid Parameter","data":{"invalidParamKeys":["id"]}} |
| username-check-existing | GET /api/v2/admin/validation/user-name?userName=Admin | 200 | data{valid} meta=[] |
| username-check-new | GET /api/v2/admin/validation/user-name?userName=qa_ai_m2_probe_1029 | 200 | data{valid} meta=[] |
| username-check-case | GET /api/v2/admin/validation/user-name?userName=admin | 200 | data{valid} meta=[] |
| job-titles-default | GET /api/v2/admin/job-titles | 200 | data[35] first keys: id,title,description,note,jobSpecification meta={"total":35} |
| job-titles-sort-desc | GET /api/v2/admin/job-titles?limit=3&sortField=jt.jobTitleName&sortOrder=DESC | 200 | data[3] first keys: id,title,description,note,jobSpecification meta={"total":35} |
| job-titles-one-missing | GET /api/v2/admin/job-titles/999999 | 404 | error: {"status":"404","message":"Record Not Found"} |
| job-categories-badsort | GET /api/v2/admin/job-categories?sortField=x.name | 422 | error: {"status":"422","message":"Invalid Parameter","data":{"invalidParamKeys":["sortField"]}} |
| employment-statuses | GET /api/v2/admin/employment-statuses | 200 | data[6] first keys: id,name meta={"total":6} |
| pay-grades | GET /api/v2/admin/pay-grades | 200 | data[6] first keys: id,name,currencies meta={"total":6} |
| work-shifts | GET /api/v2/admin/work-shifts | 200 | data[2] first keys: id,name,hoursPerDay,startTime,endTime meta={"total":2} |
| work-shift-employees | GET /api/v2/admin/work-shifts/employees?limit=5 | 200 | data[5] first keys: empNumber,lastName,firstName,middleName,employeeId,terminationId meta={"total":166} |
| locations | GET /api/v2/admin/locations | 200 | data[4] first keys: id,name,country,province,city,address,zipCode,phone,fax,note,noOfEmployees meta={"total":4} |
| subunits | GET /api/v2/admin/subunits | 200 | data[16] first keys: id,name,unitId,description,level,left,right meta=[] |
| subunits-one-root | GET /api/v2/admin/subunits/1 | 200 | data{id,name,unitId,description,level,left,right} meta=[] |
| organization | GET /api/v2/admin/organization | 200 | data{name,taxId,registrationNumber,phone,fax,email,country,province,city,zipCode,street1,street2,note} meta=[] |
| skills | GET /api/v2/admin/skills?limit=3 | 200 | data[3] first keys: id,name,description meta={"total":24} |
| educations | GET /api/v2/admin/educations | 200 | data[5] first keys: id,name meta={"total":5} |
| licenses | GET /api/v2/admin/licenses | 200 | data[6] first keys: id,name meta={"total":6} |
| languages | GET /api/v2/admin/languages | 200 | data[6] first keys: id,name meta={"total":6} |
| memberships | GET /api/v2/admin/memberships | 200 | data[6] first keys: id,name meta={"total":6} |
| nationalities | GET /api/v2/admin/nationalities?limit=3 | 200 | data[3] first keys: id,name meta={"total":193} |
| nationalities-total | GET /api/v2/admin/nationalities?limit=1 | 200 | data[1] first keys: id,name meta={"total":193} |
| email-configuration | GET /api/v2/admin/email-configuration | 200 | data{mailType,sentAs,smtpHost,smtpPort,smtpUsername,smtpAuthType,smtpSecurityType} meta=[] |
| email-subscriptions | GET /api/v2/admin/email-subscriptions | 200 | data[5] first keys: id,name,subscribers,isEnabled meta={"total":5} |
| localization | GET /api/v2/admin/localization | 200 | data{language,dateFormat} meta=[] |
| i18n-languages-active | GET /api/v2/admin/i18n/languages?activeOnly=true | 200 | data[9] first keys: id,name,code meta={"total":9} |
| modules | GET /api/v2/admin/modules | 200 | data{admin,pim,leave,time,recruitment,performance,maintenance,mobile,directory,claim,buzz} meta=[] |
| theme | GET /api/v2/admin/theme | 200 | data{name,variables,showSocialMediaImages,clientLogo,clientBanner,loginBanner} meta=[] |
| oauth-clients | GET /api/v2/admin/oauth-clients | 200 | data[1] first keys: id,name,clientId,redirectUri,enabled,confidential meta={"total":1} |
| openid-providers | GET /api/v2/auth/openid-providers | 200 | data[0] meta={"total":0} |
| ldap-config | GET /api/v2/admin/ldap-config | 200 | data{enable,hostname,port,encryption,ldapImplementation,bindAnonymously,bindUserDN,hasBindUserPassword,userLookupSettings,dataMapping,mergeLDAPUsersWithExistingSystemUsers,syncInterval} meta=[] |
| unique-jobtitle | GET /api/v2/core/validation/unique?entityName=JobTitle&attributeName=jobTitleName&value=Account%20Assistant | 200 | data{valid} meta=[] |
| core-about | GET /api/v2/core/about | 200 | data{companyName,productName,version,numberOfActiveEmployee,numberOfPastEmployee} meta=[] |
| data-groups | GET /api/v2/core/data-groups | 200 | {"data":{"personal_information":{"canRead":true,"canCreate":false,"canUpdate":true,"canDelete":false},"personal_attachment":{"canRead":true,"canCreate":true,"canUpdate":true,"canDelete":true},"personal_custom_fields":{"canRead":tr |

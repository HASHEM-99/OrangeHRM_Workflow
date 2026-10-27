## admin

- URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers
- Headings: Admin | / User Management | System Users
- Top menu: —
- Links: —
- Text inputs: Type for hints...
- Labels: Username | User Role | Employee Name | Status
- Comboboxes/selects shown as: —
- Buttons: Upgrade |  |  | Reset | Search |  Add |  | 
- Column headers:  | Username  | User Role  | Employee Name  | Status  | Actions
- Records: (5) Records Found
- API calls: GET /web/index.php/api/v2/admin/users [200]

## pim

- URL: https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList
- Headings: PIM | Employee Information
- Top menu: Employee List | Add Employee | Reports
- Links: Employee List ("#") | Add Employee ("#") | Reports ("#")
- Text inputs: Type for hints...
- Labels: Employee Name | Employee Id | Employment Status | Include | Current Employees Only | Supervisor Name | Job Title | Sub Unit
- Comboboxes/selects shown as: Current Employees Only
- Buttons: Upgrade |  |  | Reset | Search |  Add |  |  | 1 | 2 | 
- Column headers:  | Id  | First (& Middle) Name  | Last Name  | Job Title  | Employment Status  | Sub Unit  | Supervisor  | Actions
- Records: (98) Records Found
- API calls: GET /web/index.php/api/v2/pim/employees [200] | GET /web/index.php/api/v2/admin/employment-statuses [200] | GET /web/index.php/api/v2/admin/job-titles [200] | GET /web/index.php/api/v2/admin/subunits [200]

## leave

- URL: https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewLeaveList
- Headings: Leave | Leave List
- Top menu: Apply | My Leave
- Links: Apply ("#") | My Leave ("#")
- Text inputs: yyyy-dd-mm | Type for hints...
- Labels: From Date | To Date | Show Leave with Status* | Leave Type | Employee Name | Sub Unit | No Records Found
- Comboboxes/selects shown as: —
- Buttons: Upgrade |  |  | Reset | Search
- Column headers:  | Date | Employee Name | Leave Type | Leave Balance (Days) | Number of Days | Status | Comments | Actions
- Records: No Records Found
- API calls: GET /web/index.php/api/v2/leave/employees/leave-requests [200] | GET /web/index.php/api/v2/leave/leave-periods [200] | GET /web/index.php/api/v2/leave/workweek [200] | GET /web/index.php/api/v2/leave/leave-types [200] | GET /web/index.php/api/v2/leave/holidays [200]

## time

- URL: https://opensource-demo.orangehrmlive.com/web/index.php/time/viewEmployeeTimesheet
- Headings: Time | / Timesheets | Select Employee | Timesheets Pending Action
- Top menu: —
- Links: —
- Text inputs: Type for hints...
- Labels: Employee Name*
- Comboboxes/selects shown as: —
- Buttons: Upgrade |  | View
- Column headers: Employee Name | Timesheet Period | Actions
- Records: (3) Records Found
- API calls: GET /web/index.php/api/v2/time/employees/timesheets/list [200]

## recruitment

- URL: https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates
- Headings: Recruitment | Candidates
- Top menu: Candidates | Vacancies
- Links: Candidates ("#") | Vacancies ("#")
- Text inputs: Type for hints... | Enter comma seperated words... | From | To
- Labels: Job Title | Vacancy | Hiring Manager | Status | Candidate Name | Keywords | Date of Application | Method of Application
- Comboboxes/selects shown as: —
- Buttons: Upgrade |  |  | Reset | Search |  Add |  |  |  | 1 | 2 | 
- Column headers:  | Vacancy  | Candidate  | Hiring Manager  | Date of Application  | Status  | Actions
- Records: (60) Records Found
- API calls: GET /web/index.php/api/v2/recruitment/candidates [200] | GET /web/index.php/api/v2/admin/job-titles [200] | GET /web/index.php/api/v2/recruitment/vacancies [200] | GET /web/index.php/api/v2/recruitment/hiring-managers [200] | GET /web/index.php/api/v2/recruitment/candidates/statuses [200] | GET /web/index.php/api/v2/leave/workweek [200] | GET /web/index.php/api/v2/leave/holidays [200]

## my-info

- URL: https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/empNumber/7
- Headings: PIM | manda user | Personal Details | Custom Fields | Attachments
- Top menu: —
- Links: Personal Details (/web/index.php/pim/viewPersonalDetails/empNumber/7) | Contact Details (/web/index.php/pim/contactDetails/empNumber/7) | Emergency Contacts (/web/index.php/pim/viewEmergencyContacts/empNumber/7) | Dependents (/web/index.php/pim/viewDependents/empNumber/7) | Immigration (/web/index.php/pim/viewImmigration/empNumber/7) | Job (/web/index.php/pim/viewJobDetails/empNumber/7) | Salary (/web/index.php/pim/viewSalaryList/empNumber/7) | Report-to (/web/index.php/pim/viewReportToDetails/empNumber/7) | Qualifications (/web/index.php/pim/viewQualifications/empNumber/7) | Memberships (/web/index.php/pim/viewMemberships/empNumber/7)
- Text inputs: First Name | Middle Name | Last Name | yyyy-dd-mm
- Labels: Employee Full Name* | Employee Id | Other Id | Driver's License Number | License Expiry Date | Nationality | American | Marital Status | Single | Date of Birth | Gender | Blood Type | A+ | Test_Field
- Comboboxes/selects shown as: —
- Buttons: Upgrade |  | Save |  Add |  |  | 
- Column headers:  | File Name | Description | Size | Type | Date Added | Added By | Actions
- Records: (1) Record Found
- API calls: GET /web/index.php/api/v2/pim/employees/7/personal-details [200] | GET /web/index.php/api/v2/pim/employees/7 [200] | GET /web/index.php/api/v2/leave/workweek [200] | GET /web/index.php/api/v2/pim/employees/7/custom-fields [200] | GET /web/index.php/api/v2/pim/employees/7/screen/personal/attachments [200] | GET /web/index.php/api/v2/leave/holidays [200] | GET /web/index.php/api/v2/pim/employees [200]

## performance

- URL: https://opensource-demo.orangehrmlive.com/web/index.php/performance/searchEvaluatePerformanceReview
- Headings: Performance | / Manage Reviews | Employee Reviews
- Top menu: My Trackers | Employee Trackers
- Links: My Trackers ("#") | Employee Trackers ("#")
- Text inputs: Type for hints... | yyyy-dd-mm
- Labels: Employee Name | Job Title | Sub Unit | Include | Current Employees Only | Review Status | From Date | To Date | No Records Found
- Comboboxes/selects shown as: Current Employees Only
- Buttons: Upgrade |  |  | Reset | Search
- Column headers: Employee  | Job Title | Sub Unit | Review Period  | Due Date  | Review Status  | Actions
- Records: No Records Found
- API calls: GET /web/index.php/api/v2/performance/employees/reviews [200] | GET /web/index.php/api/v2/admin/job-titles [200] | GET /web/index.php/api/v2/admin/subunits [200] | GET /web/index.php/api/v2/leave/workweek [200] | GET /web/index.php/api/v2/leave/holidays [200]

## directory

- URL: https://opensource-demo.orangehrmlive.com/web/index.php/directory/viewDirectory
- Headings: Directory
- Top menu: —
- Links: —
- Text inputs: Type for hints...
- Labels: Employee Name | Job Title | Location
- Comboboxes/selects shown as: —
- Buttons: Upgrade |  |  | Reset | Search
- Column headers: —
- Records: (100) Records Found
- API calls: GET /web/index.php/api/v2/directory/employees [200]

## maintenance

- URL: https://opensource-demo.orangehrmlive.com/web/index.php/maintenance/purgeEmployee
- Headings: Administrator Access
- Top menu: —
- Links: —
- Text inputs: —
- Labels: Username | Password
- Comboboxes/selects shown as: —
- Buttons: Cancel | Confirm
- Column headers: —
- Records: —
- API calls: —

## claim

- URL: https://opensource-demo.orangehrmlive.com/web/index.php/claim/viewAssignClaim
- Headings: Claim | Employee Claims
- Top menu: Submit Claim | My Claims | Employee Claims | Assign Claim
- Links: Submit Claim ("#") | My Claims ("#") | Employee Claims ("#") | Assign Claim ("#")
- Text inputs: Type for hints... | yyyy-dd-mm
- Labels: Employee Name | Reference Id | Event Name | Status | From Date | To Date | Include | Current Employees Only
- Comboboxes/selects shown as: Current Employees Only
- Buttons: Upgrade |  |  | Reset | Search |  Assign Claim | View Details
- Column headers: Reference Id  | Employee Name  | Event Name  | Description | Currency | Submitted Date  | Status  | Amount | Actions
- Records: (3) Records Found
- API calls: GET /web/index.php/api/v2/claim/employees/requests [200] | GET /web/index.php/api/v2/claim/events [200] | GET /web/index.php/api/v2/leave/workweek [200] | GET /web/index.php/api/v2/leave/holidays [200]

## buzz

- URL: https://opensource-demo.orangehrmlive.com/web/index.php/buzz/viewBuzz
- Headings: Buzz
- Top menu: —
- Links: —
- Text inputs: What's on your mind?
- Labels: —
- Comboboxes/selects shown as: —
- Buttons: Upgrade |  | Post | Share Photos | Share Video |  Most Recent Posts |  Most Liked Posts |  Most Commented Posts |  |  | 
- Column headers: —
- Records: —
- API calls: GET /web/index.php/api/v2/buzz/feed [200] | GET /web/index.php/api/v2/buzz/anniversaries [200]


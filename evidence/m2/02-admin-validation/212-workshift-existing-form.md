# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveWorkShifts
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f34e156]:
  - generic [ref=f34e160]:
    - generic [ref=f34e161]: Shift Name*
    - textbox [ref=f34e164]: General
    - generic [ref=f34e213]: Already exists
  - separator [ref=f34e165]
  - generic [ref=f34e166]:
    - paragraph [ref=f34e167]: Working Hours *
    - generic [ref=f34e168]:
      - generic [ref=f34e170]:
        - generic [ref=f34e171]: From
        - generic [ref=f34e175]:
          - textbox "hh:mm" [active] [ref=f34e176]: 09:00 AM
          - generic [ref=f34e177] [cursor=pointer]: 
      - generic [ref=f34e179]:
        - generic [ref=f34e180]: To
        - generic [ref=f34e184]:
          - textbox "hh:mm" [ref=f34e185]: 05:00 PM
          - generic [ref=f34e186] [cursor=pointer]: 
      - generic [ref=f34e188]:
        - generic [ref=f34e189]: Duration Per Day
        - paragraph [ref=f34e192]: "8.00"
  - generic [ref=f34e196]:
    - generic [ref=f34e197]: Assigned Employees
    - textbox "Type for hints..." [ref=f34e202]
  - separator [ref=f34e204]
  - generic [ref=f34e205]:
    - paragraph [ref=f34e206]: "* Required"
    - button "Cancel" [ref=f34e207] [cursor=pointer]
    - button "Save" [ref=f34e208] [cursor=pointer]
```

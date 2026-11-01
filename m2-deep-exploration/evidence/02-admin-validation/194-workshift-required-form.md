# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveWorkShifts
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f31e156]:
  - generic [ref=f31e160]:
    - generic [ref=f31e161]: Shift Name*
    - textbox [ref=f31e164]
  - separator [ref=f31e165]
  - generic [ref=f31e166]:
    - paragraph [ref=f31e167]: Working Hours *
    - generic [ref=f31e168]:
      - generic [ref=f31e170]:
        - generic [ref=f31e171]: From
        - generic [ref=f31e175]:
          - textbox "hh:mm" [active] [ref=f31e176]: 09:00 AM
          - generic [ref=f31e177] [cursor=pointer]: 
      - generic [ref=f31e179]:
        - generic [ref=f31e180]: To
        - generic [ref=f31e184]:
          - textbox "hh:mm" [ref=f31e185]: 05:00 PM
          - generic [ref=f31e186] [cursor=pointer]: 
      - generic [ref=f31e188]:
        - generic [ref=f31e189]: Duration Per Day
        - paragraph [ref=f31e192]: "8.00"
  - generic [ref=f31e196]:
    - generic [ref=f31e197]: Assigned Employees
    - textbox "Type for hints..." [ref=f31e202]
  - separator [ref=f31e204]
  - generic [ref=f31e205]:
    - paragraph [ref=f31e206]: "* Required"
    - button "Cancel" [ref=f31e207] [cursor=pointer]
    - button "Save" [ref=f31e208] [cursor=pointer]
```

# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveWorkShifts
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f58e156]:
  - generic [ref=f58e160]:
    - generic [ref=f58e161]: Shift Name*
    - textbox [ref=f58e164]
  - separator [ref=f58e165]
  - generic [ref=f58e166]:
    - paragraph [ref=f58e167]: Working Hours *
    - generic [ref=f58e168]:
      - generic [ref=f58e170]:
        - generic [ref=f58e171]: From
        - generic [ref=f58e175]:
          - textbox "hh:mm" [ref=f58e176]: 05:00 PM
          - generic [ref=f58e177] [cursor=pointer]: 
      - generic [ref=f58e179]:
        - generic [ref=f58e180]: To
        - generic [ref=f58e184]:
          - textbox "hh:mm" [ref=f58e185]: 09:00 AM
          - generic [ref=f58e186] [cursor=pointer]: 
        - generic [ref=f58e213]: To time should be after from time
      - generic [ref=f58e188]:
        - generic [ref=f58e189]: Duration Per Day
        - paragraph [ref=f58e192]: "0.00"
  - generic [ref=f58e196]:
    - generic [ref=f58e197]: Assigned Employees
    - textbox "Type for hints..." [active] [ref=f58e202]
  - separator [ref=f58e204]
  - generic [ref=f58e205]:
    - paragraph [ref=f58e206]: "* Required"
    - button "Cancel" [ref=f58e207] [cursor=pointer]
    - button "Save" [ref=f58e208] [cursor=pointer]
```

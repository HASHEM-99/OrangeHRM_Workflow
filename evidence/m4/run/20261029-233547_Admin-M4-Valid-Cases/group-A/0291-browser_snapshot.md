# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveWorkShifts
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f58e160]:
  - generic [ref=f58e164]:
    - generic [ref=f58e165]: Shift Name*
    - textbox [ref=f58e168]
    - generic [ref=f58e217]: Required
  - separator [ref=f58e169]
  - generic [ref=f58e170]:
    - paragraph [ref=f58e171]: Working Hours *
    - generic [ref=f58e172]:
      - generic [ref=f58e174]:
        - generic [ref=f58e175]: From
        - generic [ref=f58e179]:
          - textbox "hh:mm" [ref=f58e180]: 09:00 AM
          - generic [ref=f58e181] [cursor=pointer]: 
      - generic [ref=f58e183]:
        - generic [ref=f58e184]: To
        - generic [ref=f58e188]:
          - textbox "hh:mm" [ref=f58e189]: 05:00 PM
          - generic [ref=f58e190] [cursor=pointer]: 
      - generic [ref=f58e192]:
        - generic [ref=f58e193]: Duration Per Day
        - paragraph [ref=f58e196]: "8.00"
  - generic [ref=f58e200]:
    - generic [ref=f58e201]: Assigned Employees
    - textbox "Type for hints..." [ref=f58e206]
  - separator [ref=f58e208]
  - generic [ref=f58e209]:
    - paragraph [ref=f58e210]: "* Required"
    - button "Cancel" [ref=f58e211] [cursor=pointer]
    - button "Save" [active] [ref=f58e212] [cursor=pointer]
```

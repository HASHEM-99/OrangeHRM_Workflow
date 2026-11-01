# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveWorkShifts
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f32e156]:
  - generic [ref=f32e160]:
    - generic [ref=f32e161]: Shift Name*
    - textbox [ref=f32e164]: QQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQQ
    - generic [ref=f32e213]: Should not exceed 50 characters
  - separator [ref=f32e165]
  - generic [ref=f32e166]:
    - paragraph [ref=f32e167]: Working Hours *
    - generic [ref=f32e168]:
      - generic [ref=f32e170]:
        - generic [ref=f32e171]: From
        - generic [ref=f32e175]:
          - textbox "hh:mm" [active] [ref=f32e176]: 09:00 AM
          - generic [ref=f32e177] [cursor=pointer]: 
      - generic [ref=f32e179]:
        - generic [ref=f32e180]: To
        - generic [ref=f32e184]:
          - textbox "hh:mm" [ref=f32e185]: 05:00 PM
          - generic [ref=f32e186] [cursor=pointer]: 
      - generic [ref=f32e188]:
        - generic [ref=f32e189]: Duration Per Day
        - paragraph [ref=f32e192]: "8.00"
  - generic [ref=f32e196]:
    - generic [ref=f32e197]: Assigned Employees
    - textbox "Type for hints..." [ref=f32e202]
  - separator [ref=f32e204]
  - generic [ref=f32e205]:
    - paragraph [ref=f32e206]: "* Required"
    - button "Cancel" [ref=f32e207] [cursor=pointer]
    - button "Save" [ref=f32e208] [cursor=pointer]
```

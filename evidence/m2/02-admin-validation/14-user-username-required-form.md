# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f2e156]:
  - generic [ref=f2e158]:
    - generic [ref=f2e160]:
      - generic [ref=f2e161]: User Role*
      - generic [ref=f2e165] [cursor=pointer]:
        - generic [ref=f2e166]: "-- Select --"
        - generic [ref=f2e167]: 
    - generic [ref=f2e170]:
      - generic [ref=f2e171]: Employee Name*
      - textbox "Type for hints..." [ref=f2e176]
    - generic [ref=f2e178]:
      - generic [ref=f2e179]: Status*
      - generic [ref=f2e183] [cursor=pointer]:
        - generic [ref=f2e184]: "-- Select --"
        - generic [ref=f2e185]: 
    - generic [ref=f2e188]:
      - generic [ref=f2e189]: Username*
      - textbox [ref=f2e192]
      - generic [ref=f2e217]: Required
  - generic [ref=f2e194]:
    - generic [ref=f2e195]:
      - generic [ref=f2e196]:
        - generic [ref=f2e197]: Password*
        - textbox [active] [ref=f2e200]
      - paragraph [ref=f2e201]: For a strong password, please use a hard to guess combination of text with upper and lower case characters, symbols and numbers
    - generic [ref=f2e203]:
      - generic [ref=f2e204]: Confirm Password*
      - textbox [ref=f2e207]
  - separator [ref=f2e208]
  - generic [ref=f2e209]:
    - paragraph [ref=f2e210]: "* Required"
    - button "Cancel" [ref=f2e211] [cursor=pointer]
    - button "Save" [ref=f2e212] [cursor=pointer]
```

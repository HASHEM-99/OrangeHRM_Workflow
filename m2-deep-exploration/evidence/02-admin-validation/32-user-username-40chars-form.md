# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f5e156]:
  - generic [ref=f5e158]:
    - generic [ref=f5e160]:
      - generic [ref=f5e161]: User Role*
      - generic [ref=f5e165] [cursor=pointer]:
        - generic [ref=f5e166]: "-- Select --"
        - generic [ref=f5e167]: 
    - generic [ref=f5e170]:
      - generic [ref=f5e171]: Employee Name*
      - textbox "Type for hints..." [ref=f5e176]
    - generic [ref=f5e178]:
      - generic [ref=f5e179]: Status*
      - generic [ref=f5e183] [cursor=pointer]:
        - generic [ref=f5e184]: "-- Select --"
        - generic [ref=f5e185]: 
    - generic [ref=f5e188]:
      - generic [ref=f5e189]: Username*
      - textbox [ref=f5e192]: qaaibbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
  - generic [ref=f5e194]:
    - generic [ref=f5e195]:
      - generic [ref=f5e196]:
        - generic [ref=f5e197]: Password*
        - textbox [active] [ref=f5e200]
      - paragraph [ref=f5e201]: For a strong password, please use a hard to guess combination of text with upper and lower case characters, symbols and numbers
    - generic [ref=f5e203]:
      - generic [ref=f5e204]: Confirm Password*
      - textbox [ref=f5e207]
  - separator [ref=f5e208]
  - generic [ref=f5e209]:
    - paragraph [ref=f5e210]: "* Required"
    - button "Cancel" [ref=f5e211] [cursor=pointer]
    - button "Save" [ref=f5e212] [cursor=pointer]
```

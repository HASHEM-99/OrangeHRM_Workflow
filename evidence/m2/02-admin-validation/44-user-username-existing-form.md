# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f7e156]:
  - generic [ref=f7e158]:
    - generic [ref=f7e160]:
      - generic [ref=f7e161]: User Role*
      - generic [ref=f7e165] [cursor=pointer]:
        - generic [ref=f7e166]: "-- Select --"
        - generic [ref=f7e167]: 
    - generic [ref=f7e170]:
      - generic [ref=f7e171]: Employee Name*
      - textbox "Type for hints..." [ref=f7e176]
    - generic [ref=f7e178]:
      - generic [ref=f7e179]: Status*
      - generic [ref=f7e183] [cursor=pointer]:
        - generic [ref=f7e184]: "-- Select --"
        - generic [ref=f7e185]: 
    - generic [ref=f7e188]:
      - generic [ref=f7e189]: Username*
      - textbox [ref=f7e192]: Admin
      - generic [ref=f7e217]: Already exists
  - generic [ref=f7e194]:
    - generic [ref=f7e195]:
      - generic [ref=f7e196]:
        - generic [ref=f7e197]: Password*
        - textbox [active] [ref=f7e200]
      - paragraph [ref=f7e201]: For a strong password, please use a hard to guess combination of text with upper and lower case characters, symbols and numbers
    - generic [ref=f7e203]:
      - generic [ref=f7e204]: Confirm Password*
      - textbox [ref=f7e207]
  - separator [ref=f7e208]
  - generic [ref=f7e209]:
    - paragraph [ref=f7e210]: "* Required"
    - button "Cancel" [ref=f7e211] [cursor=pointer]
    - button "Save" [ref=f7e212] [cursor=pointer]
```

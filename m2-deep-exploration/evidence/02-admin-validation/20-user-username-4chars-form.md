# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f3e156]:
  - generic [ref=f3e158]:
    - generic [ref=f3e160]:
      - generic [ref=f3e161]: User Role*
      - generic [ref=f3e165] [cursor=pointer]:
        - generic [ref=f3e166]: "-- Select --"
        - generic [ref=f3e167]: 
    - generic [ref=f3e170]:
      - generic [ref=f3e171]: Employee Name*
      - textbox "Type for hints..." [ref=f3e176]
    - generic [ref=f3e178]:
      - generic [ref=f3e179]: Status*
      - generic [ref=f3e183] [cursor=pointer]:
        - generic [ref=f3e184]: "-- Select --"
        - generic [ref=f3e185]: 
    - generic [ref=f3e188]:
      - generic [ref=f3e189]: Username*
      - textbox [ref=f3e192]: abcd
      - generic [ref=f3e217]: Should be at least 5 characters
  - generic [ref=f3e194]:
    - generic [ref=f3e195]:
      - generic [ref=f3e196]:
        - generic [ref=f3e197]: Password*
        - textbox [active] [ref=f3e200]
      - paragraph [ref=f3e201]: For a strong password, please use a hard to guess combination of text with upper and lower case characters, symbols and numbers
    - generic [ref=f3e203]:
      - generic [ref=f3e204]: Confirm Password*
      - textbox [ref=f3e207]
  - separator [ref=f3e208]
  - generic [ref=f3e209]:
    - paragraph [ref=f3e210]: "* Required"
    - button "Cancel" [ref=f3e211] [cursor=pointer]
    - button "Save" [ref=f3e212] [cursor=pointer]
```

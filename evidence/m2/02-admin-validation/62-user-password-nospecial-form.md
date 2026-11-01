# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f10e156]:
  - generic [ref=f10e158]:
    - generic [ref=f10e160]:
      - generic [ref=f10e161]: User Role*
      - generic [ref=f10e165] [cursor=pointer]:
        - generic [ref=f10e166]: "-- Select --"
        - generic [ref=f10e167]: 
    - generic [ref=f10e170]:
      - generic [ref=f10e171]: Employee Name*
      - textbox "Type for hints..." [ref=f10e176]
    - generic [ref=f10e178]:
      - generic [ref=f10e179]: Status*
      - generic [ref=f10e183] [cursor=pointer]:
        - generic [ref=f10e184]: "-- Select --"
        - generic [ref=f10e185]: 
    - generic [ref=f10e188]:
      - generic [ref=f10e189]: Username*
      - textbox [ref=f10e192]
  - generic [ref=f10e194]:
    - generic [ref=f10e195]:
      - generic [ref=f10e217]: Weak
      - generic [ref=f10e196]:
        - generic [ref=f10e197]: Password*
        - textbox [ref=f10e200]: Abcdefg1
      - paragraph [ref=f10e201]: For a strong password, please use a hard to guess combination of text with upper and lower case characters, symbols and numbers
    - generic [ref=f10e203]:
      - generic [ref=f10e204]: Confirm Password*
      - textbox [active] [ref=f10e207]
  - separator [ref=f10e208]
  - generic [ref=f10e209]:
    - paragraph [ref=f10e210]: "* Required"
    - button "Cancel" [ref=f10e211] [cursor=pointer]
    - button "Save" [ref=f10e212] [cursor=pointer]
```

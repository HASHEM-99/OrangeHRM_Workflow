# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f9e156]:
  - generic [ref=f9e158]:
    - generic [ref=f9e160]:
      - generic [ref=f9e161]: User Role*
      - generic [ref=f9e165] [cursor=pointer]:
        - generic [ref=f9e166]: "-- Select --"
        - generic [ref=f9e167]: 
    - generic [ref=f9e170]:
      - generic [ref=f9e171]: Employee Name*
      - textbox "Type for hints..." [ref=f9e176]
    - generic [ref=f9e178]:
      - generic [ref=f9e179]: Status*
      - generic [ref=f9e183] [cursor=pointer]:
        - generic [ref=f9e184]: "-- Select --"
        - generic [ref=f9e185]: 
    - generic [ref=f9e188]:
      - generic [ref=f9e189]: Username*
      - textbox [ref=f9e192]
  - generic [ref=f9e194]:
    - generic [ref=f9e195]:
      - generic [ref=f9e217]: Very Weak
      - generic [ref=f9e196]:
        - generic [ref=f9e197]: Password*
        - textbox [ref=f9e200]: abcdefgh
        - generic [ref=f9e218]: Your password must contain minimum 1 number
      - paragraph [ref=f9e201]: For a strong password, please use a hard to guess combination of text with upper and lower case characters, symbols and numbers
    - generic [ref=f9e203]:
      - generic [ref=f9e204]: Confirm Password*
      - textbox [active] [ref=f9e207]
  - separator [ref=f9e208]
  - generic [ref=f9e209]:
    - paragraph [ref=f9e210]: "* Required"
    - button "Cancel" [ref=f9e211] [cursor=pointer]
    - button "Save" [ref=f9e212] [cursor=pointer]
```

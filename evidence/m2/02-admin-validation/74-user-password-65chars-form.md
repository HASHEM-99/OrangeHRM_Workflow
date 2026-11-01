# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f12e156]:
  - generic [ref=f12e158]:
    - generic [ref=f12e160]:
      - generic [ref=f12e161]: User Role*
      - generic [ref=f12e165] [cursor=pointer]:
        - generic [ref=f12e166]: "-- Select --"
        - generic [ref=f12e167]: 
    - generic [ref=f12e170]:
      - generic [ref=f12e171]: Employee Name*
      - textbox "Type for hints..." [ref=f12e176]
    - generic [ref=f12e178]:
      - generic [ref=f12e179]: Status*
      - generic [ref=f12e183] [cursor=pointer]:
        - generic [ref=f12e184]: "-- Select --"
        - generic [ref=f12e185]: 
    - generic [ref=f12e188]:
      - generic [ref=f12e189]: Username*
      - textbox [ref=f12e192]
  - generic [ref=f12e194]:
    - generic [ref=f12e195]:
      - generic [ref=f12e217]: Very Weak
      - generic [ref=f12e196]:
        - generic [ref=f12e197]: Password*
        - textbox [ref=f12e200]: Aa1!xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
        - generic [ref=f12e218]: Should not exceed 64 characters
      - paragraph [ref=f12e201]: For a strong password, please use a hard to guess combination of text with upper and lower case characters, symbols and numbers
    - generic [ref=f12e203]:
      - generic [ref=f12e204]: Confirm Password*
      - textbox [active] [ref=f12e207]
  - separator [ref=f12e208]
  - generic [ref=f12e209]:
    - paragraph [ref=f12e210]: "* Required"
    - button "Cancel" [ref=f12e211] [cursor=pointer]
    - button "Save" [ref=f12e212] [cursor=pointer]
```

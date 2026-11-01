# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f8e156]:
  - generic [ref=f8e158]:
    - generic [ref=f8e160]:
      - generic [ref=f8e161]: User Role*
      - generic [ref=f8e165] [cursor=pointer]:
        - generic [ref=f8e166]: "-- Select --"
        - generic [ref=f8e167]: 
    - generic [ref=f8e170]:
      - generic [ref=f8e171]: Employee Name*
      - textbox "Type for hints..." [ref=f8e176]
    - generic [ref=f8e178]:
      - generic [ref=f8e179]: Status*
      - generic [ref=f8e183] [cursor=pointer]:
        - generic [ref=f8e184]: "-- Select --"
        - generic [ref=f8e185]: 
    - generic [ref=f8e188]:
      - generic [ref=f8e189]: Username*
      - textbox [ref=f8e192]
  - generic [ref=f8e194]:
    - generic [ref=f8e195]:
      - generic [ref=f8e217]: Very Weak
      - generic [ref=f8e196]:
        - generic [ref=f8e197]: Password*
        - textbox [ref=f8e200]: abc
        - generic [ref=f8e218]: Should have at least 7 characters
      - paragraph [ref=f8e201]: For a strong password, please use a hard to guess combination of text with upper and lower case characters, symbols and numbers
    - generic [ref=f8e203]:
      - generic [ref=f8e204]: Confirm Password*
      - textbox [active] [ref=f8e207]
  - separator [ref=f8e208]
  - generic [ref=f8e209]:
    - paragraph [ref=f8e210]: "* Required"
    - button "Cancel" [ref=f8e211] [cursor=pointer]
    - button "Save" [ref=f8e212] [cursor=pointer]
```

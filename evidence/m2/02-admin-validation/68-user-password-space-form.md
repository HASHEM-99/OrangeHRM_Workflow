# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f11e156]:
  - generic [ref=f11e158]:
    - generic [ref=f11e160]:
      - generic [ref=f11e161]: User Role*
      - generic [ref=f11e165] [cursor=pointer]:
        - generic [ref=f11e166]: "-- Select --"
        - generic [ref=f11e167]: 
    - generic [ref=f11e170]:
      - generic [ref=f11e171]: Employee Name*
      - textbox "Type for hints..." [ref=f11e176]
    - generic [ref=f11e178]:
      - generic [ref=f11e179]: Status*
      - generic [ref=f11e183] [cursor=pointer]:
        - generic [ref=f11e184]: "-- Select --"
        - generic [ref=f11e185]: 
    - generic [ref=f11e188]:
      - generic [ref=f11e189]: Username*
      - textbox [ref=f11e192]
  - generic [ref=f11e194]:
    - generic [ref=f11e195]:
      - generic [ref=f11e217]: Better
      - generic [ref=f11e196]:
        - generic [ref=f11e197]: Password*
        - textbox [ref=f11e200]: Abc def1!x
        - generic [ref=f11e218]: Your password should not contain spaces
      - paragraph [ref=f11e201]: For a strong password, please use a hard to guess combination of text with upper and lower case characters, symbols and numbers
    - generic [ref=f11e203]:
      - generic [ref=f11e204]: Confirm Password*
      - textbox [active] [ref=f11e207]
  - separator [ref=f11e208]
  - generic [ref=f11e209]:
    - paragraph [ref=f11e210]: "* Required"
    - button "Cancel" [ref=f11e211] [cursor=pointer]
    - button "Save" [ref=f11e212] [cursor=pointer]
```

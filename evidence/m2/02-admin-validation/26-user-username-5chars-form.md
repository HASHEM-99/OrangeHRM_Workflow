# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f4e156]:
  - generic [ref=f4e158]:
    - generic [ref=f4e160]:
      - generic [ref=f4e161]: User Role*
      - generic [ref=f4e165] [cursor=pointer]:
        - generic [ref=f4e166]: "-- Select --"
        - generic [ref=f4e167]: 
    - generic [ref=f4e170]:
      - generic [ref=f4e171]: Employee Name*
      - textbox "Type for hints..." [ref=f4e176]
    - generic [ref=f4e178]:
      - generic [ref=f4e179]: Status*
      - generic [ref=f4e183] [cursor=pointer]:
        - generic [ref=f4e184]: "-- Select --"
        - generic [ref=f4e185]: 
    - generic [ref=f4e188]:
      - generic [ref=f4e189]: Username*
      - textbox [ref=f4e192]: qaaib
  - generic [ref=f4e194]:
    - generic [ref=f4e195]:
      - generic [ref=f4e196]:
        - generic [ref=f4e197]: Password*
        - textbox [active] [ref=f4e200]
      - paragraph [ref=f4e201]: For a strong password, please use a hard to guess combination of text with upper and lower case characters, symbols and numbers
    - generic [ref=f4e203]:
      - generic [ref=f4e204]: Confirm Password*
      - textbox [ref=f4e207]
  - separator [ref=f4e208]
  - generic [ref=f4e209]:
    - paragraph [ref=f4e210]: "* Required"
    - button "Cancel" [ref=f4e211] [cursor=pointer]
    - button "Save" [ref=f4e212] [cursor=pointer]
```

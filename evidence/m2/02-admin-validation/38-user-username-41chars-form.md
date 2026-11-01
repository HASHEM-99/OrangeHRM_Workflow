# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f6e156]:
  - generic [ref=f6e158]:
    - generic [ref=f6e160]:
      - generic [ref=f6e161]: User Role*
      - generic [ref=f6e165] [cursor=pointer]:
        - generic [ref=f6e166]: "-- Select --"
        - generic [ref=f6e167]: 
    - generic [ref=f6e170]:
      - generic [ref=f6e171]: Employee Name*
      - textbox "Type for hints..." [ref=f6e176]
    - generic [ref=f6e178]:
      - generic [ref=f6e179]: Status*
      - generic [ref=f6e183] [cursor=pointer]:
        - generic [ref=f6e184]: "-- Select --"
        - generic [ref=f6e185]: 
    - generic [ref=f6e188]:
      - generic [ref=f6e189]: Username*
      - textbox [ref=f6e192]: qaaibbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
      - generic [ref=f6e217]: Should not exceed 40 characters
  - generic [ref=f6e194]:
    - generic [ref=f6e195]:
      - generic [ref=f6e196]:
        - generic [ref=f6e197]: Password*
        - textbox [active] [ref=f6e200]
      - paragraph [ref=f6e201]: For a strong password, please use a hard to guess combination of text with upper and lower case characters, symbols and numbers
    - generic [ref=f6e203]:
      - generic [ref=f6e204]: Confirm Password*
      - textbox [ref=f6e207]
  - separator [ref=f6e208]
  - generic [ref=f6e209]:
    - paragraph [ref=f6e210]: "* Required"
    - button "Cancel" [ref=f6e211] [cursor=pointer]
    - button "Save" [ref=f6e212] [cursor=pointer]
```

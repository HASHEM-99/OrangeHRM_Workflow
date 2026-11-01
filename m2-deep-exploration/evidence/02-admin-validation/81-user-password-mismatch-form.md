# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f13e156]:
  - generic [ref=f13e158]:
    - generic [ref=f13e160]:
      - generic [ref=f13e161]: User Role*
      - generic [ref=f13e165] [cursor=pointer]:
        - generic [ref=f13e166]: "-- Select --"
        - generic [ref=f13e167]: 
    - generic [ref=f13e170]:
      - generic [ref=f13e171]: Employee Name*
      - textbox "Type for hints..." [ref=f13e176]
    - generic [ref=f13e178]:
      - generic [ref=f13e179]: Status*
      - generic [ref=f13e183] [cursor=pointer]:
        - generic [ref=f13e184]: "-- Select --"
        - generic [ref=f13e185]: 
    - generic [ref=f13e188]:
      - generic [ref=f13e189]: Username*
      - textbox [ref=f13e192]
  - generic [ref=f13e194]:
    - generic [ref=f13e195]:
      - generic [ref=f13e217]: Strongest
      - generic [ref=f13e196]:
        - generic [ref=f13e197]: Password*
        - textbox [ref=f13e200]: Qa_Ai_Strong#2026
      - paragraph [ref=f13e201]: For a strong password, please use a hard to guess combination of text with upper and lower case characters, symbols and numbers
    - generic [ref=f13e203]:
      - generic [ref=f13e204]: Confirm Password*
      - textbox [ref=f13e207]: Qa_Ai_Strong#2027
      - generic [ref=f13e218]: Passwords do not match
  - separator [ref=f13e208]
  - generic [ref=f13e209]:
    - paragraph [ref=f13e210]: "* Required"
    - button "Cancel" [active] [ref=f13e211] [cursor=pointer]
    - button "Save" [ref=f13e212] [cursor=pointer]
```

# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f14e156]:
  - generic [ref=f14e158]:
    - generic [ref=f14e160]:
      - generic [ref=f14e161]: User Role*
      - generic [ref=f14e165] [cursor=pointer]:
        - generic [ref=f14e166]: "-- Select --"
        - generic [ref=f14e167]: 
    - generic [ref=f14e170]:
      - generic [ref=f14e171]: Employee Name*
      - textbox "Type for hints..." [ref=f14e176]: zzqqxxnomatch
      - generic [ref=f14e217]: Invalid
    - generic [ref=f14e178]:
      - generic [ref=f14e179]: Status*
      - generic [ref=f14e182]:
        - generic [ref=f14e183] [cursor=pointer]:
          - generic [active] [ref=f14e184]: "-- Select --"
          - generic [ref=f14e185]: 
        - listbox [ref=f14e218]:
          - option "-- Select --" [ref=f14e219] [cursor=pointer]
          - option "Enabled" [ref=f14e220] [cursor=pointer]
          - option "Disabled" [ref=f14e222] [cursor=pointer]
    - generic [ref=f14e188]:
      - generic [ref=f14e189]: Username*
      - textbox [ref=f14e192]
  - generic [ref=f14e194]:
    - generic [ref=f14e195]:
      - generic [ref=f14e196]:
        - generic [ref=f14e197]: Password*
        - textbox [ref=f14e200]
      - paragraph [ref=f14e201]: For a strong password, please use a hard to guess combination of text with upper and lower case characters, symbols and numbers
    - generic [ref=f14e203]:
      - generic [ref=f14e204]: Confirm Password*
      - textbox [ref=f14e207]
  - separator [ref=f14e208]
  - generic [ref=f14e209]:
    - paragraph [ref=f14e210]: "* Required"
    - button "Cancel" [ref=f14e211] [cursor=pointer]
    - button "Save" [ref=f14e212] [cursor=pointer]
```

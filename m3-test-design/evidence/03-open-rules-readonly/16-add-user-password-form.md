# browser_snapshot

args: {"target":".oxd-form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f2e160]:
  - generic [ref=f2e162]:
    - generic [ref=f2e164]:
      - generic [ref=f2e165]: User Role*
      - generic [ref=f2e169] [cursor=pointer]:
        - generic [ref=f2e170]: "-- Select --"
        - generic [ref=f2e171]: 
    - generic [ref=f2e174]:
      - generic [ref=f2e175]: Employee Name*
      - textbox "Type for hints..." [ref=f2e180]
    - generic [ref=f2e182]:
      - generic [ref=f2e183]: Status*
      - generic [ref=f2e187] [cursor=pointer]:
        - generic [ref=f2e188]: "-- Select --"
        - generic [ref=f2e189]: 
    - generic [ref=f2e192]:
      - generic [ref=f2e193]: Username*
      - textbox [ref=f2e196]
  - generic [ref=f2e198]:
    - generic [ref=f2e199]:
      - generic [ref=f2e221]: Weak
      - generic [ref=f2e200]:
        - generic [ref=f2e201]: Password*
        - textbox [active] [ref=f2e204]: Abcdefg1
      - paragraph [ref=f2e205]: For a strong password, please use a hard to guess combination of text with upper and lower case characters, symbols and numbers
    - generic [ref=f2e207]:
      - generic [ref=f2e208]: Confirm Password*
      - textbox [ref=f2e211]
  - separator [ref=f2e212]
  - generic [ref=f2e213]:
    - paragraph [ref=f2e214]: "* Required"
    - button "Cancel" [ref=f2e215] [cursor=pointer]
    - button "Save" [ref=f2e216] [cursor=pointer]
```

# browser_snapshot

args: {"target":"form"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f53e160]:
  - generic [ref=f53e162]:
    - generic [ref=f53e164]:
      - generic [ref=f53e165]: User Role*
      - generic [ref=f53e169] [cursor=pointer]:
        - generic [ref=f53e170]: "-- Select --"
        - generic [ref=f53e171]: 
      - generic [ref=f53e221]: Required
    - generic [ref=f53e174]:
      - generic [ref=f53e175]: Employee Name*
      - textbox "Type for hints..." [ref=f53e180]
      - generic [ref=f53e222]: Required
    - generic [ref=f53e182]:
      - generic [ref=f53e183]: Status*
      - generic [ref=f53e187] [cursor=pointer]:
        - generic [ref=f53e188]: "-- Select --"
        - generic [ref=f53e189]: 
      - generic [ref=f53e223]: Required
    - generic [ref=f53e192]:
      - generic [ref=f53e193]: Username*
      - textbox [ref=f53e196]
      - generic [ref=f53e224]: Required
  - generic [ref=f53e198]:
    - generic [ref=f53e199]:
      - generic [ref=f53e200]:
        - generic [ref=f53e201]: Password*
        - textbox [ref=f53e204]
        - generic [ref=f53e225]: Required
      - paragraph [ref=f53e205]: For a strong password, please use a hard to guess combination of text with upper and lower case characters, symbols and numbers
    - generic [ref=f53e207]:
      - generic [ref=f53e208]: Confirm Password*
      - textbox [ref=f53e211]
      - generic [ref=f53e226]: Passwords do not match
  - separator [ref=f53e212]
  - generic [ref=f53e213]:
    - paragraph [ref=f53e214]: "* Required"
    - button "Cancel" [ref=f53e215] [cursor=pointer]
    - button "Save" [active] [ref=f53e216] [cursor=pointer]
```

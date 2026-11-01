# browser_snapshot

args: {"target":".oxd-sidepanel-body"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f165e10]:
  - generic [ref=f165e11]:
    - generic [ref=f165e12]:
      - textbox "Search" [ref=f165e15]
      - button "" [ref=f165e16] [cursor=pointer]
    - separator [ref=f165e18]
  - list [ref=f165e19]:
    - listitem [ref=f165e20]:
      - link "Leave" [ref=f165e21] [cursor=pointer]:
        - /url: /web/index.php/leave/viewLeaveModule
    - listitem [ref=f165e25]:
      - link "Time" [ref=f165e26] [cursor=pointer]:
        - /url: /web/index.php/time/viewTimeModule
    - listitem [ref=f165e33]:
      - link "My Info" [ref=f165e34] [cursor=pointer]:
        - /url: /web/index.php/pim/viewMyDetails
    - listitem [ref=f165e41]:
      - link "Performance" [ref=f165e42] [cursor=pointer]:
        - /url: /web/index.php/performance/viewPerformanceModule
    - listitem [ref=f165e51]:
      - link "Dashboard" [ref=f165e52] [cursor=pointer]:
        - /url: /web/index.php/dashboard/index
    - listitem [ref=f165e56]:
      - link "Directory" [ref=f165e57] [cursor=pointer]:
        - /url: /web/index.php/directory/viewDirectory
    - listitem [ref=f165e61]:
      - link "Claim" [ref=f165e62] [cursor=pointer]:
        - /url: /web/index.php/claim/viewClaimModule
    - listitem [ref=f165e70]:
      - link "Buzz" [ref=f165e71] [cursor=pointer]:
        - /url: /web/index.php/buzz/viewBuzz
```

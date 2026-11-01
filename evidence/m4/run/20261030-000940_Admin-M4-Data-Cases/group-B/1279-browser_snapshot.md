# browser_snapshot

args: {"target":".oxd-sidepanel-body"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f185e10]:
  - generic [ref=f185e11]:
    - generic [ref=f185e12]:
      - textbox "Search" [ref=f185e15]
      - button "" [ref=f185e16] [cursor=pointer]
    - separator [ref=f185e18]
  - list [ref=f185e19]:
    - listitem [ref=f185e20]:
      - link "Leave" [ref=f185e21] [cursor=pointer]:
        - /url: /web/index.php/leave/viewLeaveModule
    - listitem [ref=f185e25]:
      - link "Time" [ref=f185e26] [cursor=pointer]:
        - /url: /web/index.php/time/viewTimeModule
    - listitem [ref=f185e33]:
      - link "My Info" [ref=f185e34] [cursor=pointer]:
        - /url: /web/index.php/pim/viewMyDetails
    - listitem [ref=f185e41]:
      - link "Performance" [ref=f185e42] [cursor=pointer]:
        - /url: /web/index.php/performance/viewPerformanceModule
    - listitem [ref=f185e51]:
      - link "Dashboard" [ref=f185e52] [cursor=pointer]:
        - /url: /web/index.php/dashboard/index
    - listitem [ref=f185e56]:
      - link "Directory" [ref=f185e57] [cursor=pointer]:
        - /url: /web/index.php/directory/viewDirectory
    - listitem [ref=f185e61]:
      - link "Claim" [ref=f185e62] [cursor=pointer]:
        - /url: /web/index.php/claim/viewClaimModule
    - listitem [ref=f185e70]:
      - link "Buzz" [ref=f185e71] [cursor=pointer]:
        - /url: /web/index.php/buzz/viewBuzz
```

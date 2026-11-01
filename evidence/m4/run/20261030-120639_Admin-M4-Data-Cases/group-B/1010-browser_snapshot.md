# browser_snapshot

args: {"target":"form:has(label:has-text(\"Minimum Salary\"))"}

### Page
- Page URL: https://opensource-demo.orangehrmlive.com/web/index.php/admin/payGrade/6
- Page Title: OrangeHRM
### Snapshot
```yaml
- generic [ref=f147e235]:
  - generic [ref=f147e239]:
    - generic [ref=f147e240]: Currency*
    - textbox [disabled] [ref=f147e243]: Euro
  - generic [ref=f147e245]:
    - generic [ref=f147e247]:
      - generic [ref=f147e248]: Minimum Salary
      - textbox [ref=f147e251]: "1"
    - generic [ref=f147e253]:
      - generic [ref=f147e254]: Maximum Salary
      - textbox [ref=f147e257]: "1.234"
      - generic [ref=f147e278]: Should be a valid number (xxx.xx)
  - separator [ref=f147e258]
  - generic [ref=f147e259]:
    - paragraph [ref=f147e260]: "* Required"
    - button "Cancel" [active] [ref=f147e261] [cursor=pointer]
    - button "Save" [ref=f147e262] [cursor=pointer]
```

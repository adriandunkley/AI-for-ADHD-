# Distraction gate

*By Adrian Dunkley*

```mermaid
flowchart TD
 A[Selected task] --> B[New request or idea]
 B --> C{Immediate safety issue or verified deadline?}
 C -->|Yes or uncertain| D[Check source and show user]
 C -->|No| E[Parking list]
 D --> F[User decides whether to switch]
 E --> G[Return to task]
 F --> G
 G --> H[Agreed review point]
 H --> I[Promote, keep or drop by choice]
```

[<img src="../assets/diagram-credit.svg" width="600" alt="Adrian Dunkley · github.com/adriandunkley/AI-for-ADHD-"/>](https://github.com/adriandunkley/AI-for-ADHD-)

Text alternative: Check real urgency, park other ideas, and let the user choose whether to switch tasks and review later.

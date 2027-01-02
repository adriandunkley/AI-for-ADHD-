# Voice capture

*By Adrian Dunkley*

```mermaid
flowchart TD
 A[Supplied transcript] --> B[Extract and label]
 B --> C[Tasks]
 B --> D[Ideas]
 B --> E[Meeting proposals]
 B --> F[Message drafts]
 B --> G[Reference notes]
 C --> H[Check owner and due date]
 E --> H
 F --> H
 H --> I{User approves?}
 I -->|Yes| J[Act if permitted and verify]
 I -->|No| K[Keep as proposal]
```

[<img src="../assets/diagram-credit.svg" width="600" alt="Adrian Dunkley · github.com/adriandunkley/AI-for-ADHD-"/>](https://github.com/adriandunkley/AI-for-ADHD-)

Text alternative: Categorise the note, check actionable items and ask the user before saving or sending. Ideas remain separate from tasks.

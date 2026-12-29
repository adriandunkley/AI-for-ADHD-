# Permission boundary

```mermaid
flowchart TD
 A[User request and permitted data] --> B[Check scope]
 B --> C[Draft output]
 C --> D{External action needed?}
 D -->|No| E[Deliver draft]
 D -->|Yes| F[Show exact proposed action]
 F --> G{Supported and approved?}
 G -->|No| H[Stop or provide manual option]
 G -->|Yes| I[Enforce permission outside model]
 I --> J[Execute specific approved action]
 J --> K[Verify destination]
```

Text alternative: Draft by default; require actual tool support and permission before a write. Enforce permissions outside the model and verify results.

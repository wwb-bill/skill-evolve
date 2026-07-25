# skill-evolve

Self-evolving agent skills. Create, persist, track usage, evolve over time.

```typescript
import { SkillEvolver } from "skill-evolve";
const se = new SkillEvolver();
const s = se.create("search", "web_search", "code...");
se.recordUsage(s.id, true);
se.query({ capability: "web", minSuccessRate: 0.8 });
```

MIT

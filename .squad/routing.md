# Squad Routing Rules

Routes work to the appropriate team member based on issue type, label, and description.

## Routing Matrix

### Issue Type → Agent Assignment

| Issue Type | Primary Agent | Backup | Escalation |
|-----------|---------------|--------|-----------|
| Feature (Frontend) | Trinity | Apoc | Neo |
| Feature (Backend) | Cypher | Neo | Neo |
| Feature (Full Stack) | Neo (coordinates) | Trinity + Cypher | Neo |
| Bug Report | Agent Smith | Morpheus | Neo |
| Test Case / QA | Morpheus | Trinity + Cypher | Neo |
| Documentation | Oracle | Neo | Neo |
| Code Review | Apoc | Neo | Neo |
| DevOps / Deployment | Tank | Neo | Neo |
| Performance | Agent Smith + Cypher | Trinity | Neo |
| Security | Cypher + Neo | Agent Smith | Neo |
| Architecture | Neo | Cypher + Trinity | Neo |

## Label-Based Routing

```
type:feature-frontend → Trinity
type:feature-backend → Cypher
type:feature-fullstack → Neo
type:bug → Agent Smith
type:test → Morpheus
type:docs → Oracle
type:devops → Tank
type:review → Apoc
priority:p0 → Neo (immediate escalation)
priority:p1 → Agent (immediate action)
priority:p2 → Agent (within 24h)
priority:p3 → Agent (backlog)
```

## Escalation Path

```
Individual Agent
    ↓ (blocker detected)
Neo (Lead) 
    ↓ (unresolved)
Team Discussion / Decide
    ↓ (decision made)
Execute & Log in decisions.md
```

## Decision Criteria

- **Complexity**: Multi-agent issues go to Neo
- **Risk**: Security/data issues go to Cypher, then Neo
- **Timeline**: P0 always escalates to Neo immediately
- **Dependencies**: Coordination issues go through Neo
- **Standards**: Code quality issues reviewed by Apoc

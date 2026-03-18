# gemini.md — Project Constitution
> **Status:** 🟡 PENDING — Awaiting Discovery Answers
> **Last Updated:** 2026-03-18
> **Protocol:** B.L.A.S.T. v1.0

---

## 📌 North Star (Project Goal)
> _To be defined after Discovery Questions are answered._

---

## 📐 Data Schema

### Input Payload
```json
// To be defined after Discovery phase
{
  "input": "PENDING"
}
```

### Output / Delivery Payload
```json
// To be defined after Discovery phase
{
  "output": "PENDING"
}
```

---

## 🔗 Integrations
| Service | Purpose | Status |
|---------|---------|--------|
| _PENDING_ | _PENDING_ | ⬜ Not started |

---

## 🧠 Behavioral Rules
> _To be defined after Discovery Questions are answered._

1. PENDING

---

## 🏗️ Architectural Invariants
1. All intermediate/temp files go in `.tmp/` — never committed.
2. All secrets go in `.env` — never hardcoded.
3. Tools in `tools/` are atomic, deterministic Python scripts.
4. SOPs in `architecture/` are the source of truth for logic. Update them before updating code.
5. A project is only "Complete" when the payload reaches its final cloud destination.
6. `gemini.md` is law — only update when a schema changes, a rule is added, or architecture is modified.

---

## 🔧 Environment Variables Required
```
# .env template — fill in after Link phase
# PENDING — to be populated from Discovery answers
```

---

## 📋 Maintenance Log
| Date | Change | Author |
|------|--------|--------|
| 2026-03-18 | Project initialized via B.L.A.S.T. Protocol 0 | System Pilot |

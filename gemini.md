# gemini.md — Project Constitution
> **Status:** 🟡 PARTIAL — Awaiting website prompt content
> **Last Updated:** 2026-03-18
> **Protocol:** B.L.A.S.T. v1.0

---

## 📌 North Star (Project Goal)
> Build a **beautiful, visually engaging static website** as a personal information-collection overview. No backend, no integrations — pure frontend excellence.

---

## 📐 Data Schema

### Input Payload
```json
// Static website — no dynamic data input at this stage
{
  "input": "static content / copy from user prompt"
}
```

### Output / Delivery Payload
```json
// A visually stunning static website
{
  "output": "index.html + CSS + assets, deployed locally and committed to GitHub"
}
```

---

## 🔗 Integrations
| Service | Purpose | Status |
|---------|---------|--------|
| None | Static site — no external integrations at this stage | ✅ N/A |

---

## 🧠 Behavioral Rules
1. Static HTML/CSS only — no backend, no database, no API calls.
2. Visual quality is the primary success metric.
3. All assets go in the project root or `assets/` subdirectory.
4. Site must be self-contained and openable via `index.html`.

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

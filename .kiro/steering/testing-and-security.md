---
inclusion: always
---
# Testing and security

Validate every request and every agent reply with Zod before using it, and treat agent output as untrusted data. Cover the deterministic rules with fast-check properties: determinism, contains → DECLARED_CONFLICT, monotonic severity, raise-only AI merge, and quantity-preserving shopping consolidation. Test the unknown states (empty ingredients, brand-dependent products, unknown allergen info) as INFORMATION_MISSING, never as NO_DECLARED_CONFLICT. Use synthetic fixtures only. Keep the dashboard token, the gateway's `.app_secret` and any credentials out of logs, recordings, screenshots and git. Request only the `/api/chat` and `/api/chat/slots` permissions. Keep warning states usable without colour.

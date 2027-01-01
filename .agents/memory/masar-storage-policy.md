---
name: Masar storage policy
description: User-approved provider and cost boundary for Masar file storage.
---

Use Supabase Storage on its Free plan with a private bucket for Masar file storage. Do not provision Replit App Storage, enable paid services, or upgrade subscriptions. Keep the existing Replit application, PostgreSQL database, authentication, and deployment architecture unchanged. Keep storage credentials server-side.

**Why:** The user stated that project credits are exhausted and no additional expenses are authorized.

**How to apply:** For file-storage work, use only the user-configured private Supabase bucket, preserve application authorization checks, and obtain credentials through Replit Secrets. Do not initiate paid provisioning.

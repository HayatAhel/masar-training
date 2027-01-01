---
name: Masar dev instrumentation
description: Compatibility issue between Replit Cartographer metadata injection and generic TSX JSX in Masar.
---

In Masar's Vite development server, Cartographer can insert metadata inside generic JSX tags such as `<Tabs<Tab ...>`, producing invalid markup that Babel rejects. TypeScript may still pass, so compare the Vite-transformed error snippet with the source before rewriting valid JSX.

**Why:** The public preview failed on multiple otherwise-valid generic component usages. Removing Cartographer from this artifact's development plugins restored the preview while keeping the dev banner and runtime error overlay.

**How to apply:** If a Masar TSX parse error appears at a generic JSX type argument, inspect whether Cartographer injected metadata before changing application components.

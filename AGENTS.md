<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

<!-- BEGIN:agentation -->
# Agentation

Agentation is the visual annotation toolbar for AI-driven design review. It's installed in `src/app/layout.tsx` and loaded on every page/route in development mode only (`process.env.NODE_ENV === "development"`).

## Setup
- Package: `agentation` (npm)
- Import: `import { Agentation } from "agentation"`
- Location: Inside `<body>`, after `{children}`, wrapped in dev-only check
- All routes (/, /login, /dashboard) have it automatically since it's in the root layout

## Usage
Run `npm run dev` and the annotation toolbar appears on any page. Use it to leave visual feedback annotations that AI agents can read and act upon.
<!-- END:agentation -->

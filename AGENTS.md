# APVR Infotech — AI Development Instructions

## 1. Project Overview

This repository contains the official website project for APVR Infotech.

The project must remain organized, maintainable, accessible, responsive, and suitable for handover to another developer.

The repository root is:

`APVR-INFOTECH`

Do not create another nested application root or duplicate the project structure.

## 2. Technology Stack

Current project technologies:

- Astro
- React
- TypeScript configuration
- Node.js
- npm
- Playwright for end-to-end testing

Tailwind CSS may be introduced after checking compatibility and obtaining approval for the implementation approach.

Do not assume that a planned dependency is already installed.

Before adding a dependency, inspect the existing package configuration and determine whether it is actually needed.

## 3. Mandatory Development Rules

- Inspect existing files before modifying them.
- Understand the existing architecture before introducing new patterns.
- Prefer simple, reusable, maintainable components.
- Avoid unnecessary dependencies and abstractions.
- Do not duplicate existing functionality.
- Preserve working functionality unless a change is required and approved.
- Keep naming conventions consistent.
- Use meaningful component, variable, and file names.
- Keep application code separate from configuration, tests, and static assets.
- Do not leave unused files, experimental code, or temporary debugging statements.

## 4. Design and Client Requirements

The client's supplied design references, layouts, assets, branding, and approved content are the source of truth.

Before implementing a significant visual change:

1. Inspect the available design materials.
2. Identify page structure, typography, colors, spacing, and responsive behavior.
3. Prepare an implementation proposal.
4. Wait for user approval before proceeding with significant changes.

Do not invent a new visual identity or replace client-approved design decisions without approval.

Do not fabricate:

- Client names
- Testimonials
- Case studies
- Certifications
- Awards
- Business statistics
- Project results
- Customer counts
- Company claims

If business information is missing or inconsistent, flag it for verification instead of guessing.

## 5. Architecture and Code Organization

Use Astro for page composition and rendering.

Use React components where interactive behavior justifies them.

Keep components reusable and avoid unnecessarily large page files.

Suggested organization as the project develops:

- `src/components/` — reusable UI components
- `src/layouts/` — shared page layouts
- `src/pages/` — route definitions
- `src/styles/` — global styles and design tokens
- `src/data/` — structured content where appropriate
- `public/images/` — static images and visual assets
- `tests/` — automated tests

Do not create empty folders or unnecessary abstractions merely to match this suggestion.

## 6. Accessibility and Performance

- Use semantic HTML.
- Support keyboard navigation.
- Provide meaningful alternative text for informative images.
- Maintain appropriate color contrast.
- Use responsive layouts.
- Avoid unnecessary JavaScript and client-side hydration.
- Optimize images and other static assets.
- Include appropriate page titles and metadata.
- Avoid layout shifts and unnecessary animation.

## 7. Testing and Quality

Before considering a significant implementation complete:

- Run the relevant Playwright tests.
- Run `npm run build`.
- Check browser console errors.
- Verify responsive layouts where applicable.
- Verify navigation and interactive components.
- Fix errors introduced by the changes.

Do not remove or weaken tests merely to make them pass.

## 8. Git and Project Safety

- Keep all application work inside the repository root.
- Never commit `node_modules`, build output, local secrets, or generated test reports.
- Keep `package-lock.json` synchronized with dependency changes.
- Do not overwrite unrelated user changes.
- Use meaningful commit messages.

## 9. Approval and Deployment Rules

The user controls project decisions and approvals.

Before significant changes, explain the proposed work and wait for approval.

Never perform any of the following without explicit approval:

- Deploying the website
- Publishing production changes
- Changing DNS or hosting configuration
- Modifying production services
- Purchasing paid services
- Making irreversible project changes

Local development and local testing are permitted.

## 10. Documentation

Keep README.md updated when project setup, scripts, dependencies, architecture, or development workflows change.

Consult official documentation when working with framework features:

- Astro: https://docs.astro.build/
- React: https://react.dev/
- Playwright: https://playwright.dev/docs/ 

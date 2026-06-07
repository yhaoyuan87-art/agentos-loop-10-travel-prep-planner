# Architecture

## Overview
Use a static HTML/CSS/JavaScript implementation with index.html, styles.css, and app.js unless the repository already has a stronger convention. Keep all data in curated seed objects, derive filters from those objects, and avoid backend, account, persistence, and external-service dependencies in the first batch. The product should be structured as a small deterministic client-side application: semantic HTML for landmarks and controls, CSS variables and media queries for layout, and JavaScript functions for state, filtering, rendering, detail selection, empty state, and reset.

## Data Model
Define a primary seed array whose objects include id, title/name, category-like facets, status-like facets when useful, summary text, detail text, and domain-specific fields required by the confirmed intent. Derive filter options from the seed data where possible so controls stay aligned with records. Keep ids unique and stable for selection and review evidence.

## Execution Flow
On load, initialize state, derive summary metrics, render filters, render the list, and render the default detail. On input or select changes, update state, recompute matches, update the count, render matching cards, and show empty-state recovery when needed. On card activation by click or keyboard, update selected id and rerender detail. Reset clears all filters and search.

## Integrations
Version 1 has no runtime integrations. GitHub publication is handled by AgentOS after Eval passes. Future persistence, imports, exports, APIs, or team features must remain backlog items until the static workflow has been reviewed.

## Risks
Fallback planning may be less domain-specific than a perfect planner response, so implementation tasks must compensate by reading the confirmed intent carefully. The biggest risks are thin seed data, controls that do not affect results, missing focus states, mobile overflow, and README evidence that claims review without reproducible steps.
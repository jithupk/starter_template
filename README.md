# Project Starter Guide

## Purpose
This project is a reusable landing page starter built with:
- semantic HTML
- LESS-based project styling
- local vendor assets
- reusable custom components
- Bootstrap for grid and selected utility support

## Main Pages
- `index.html`: clean landing-page starter for real project builds
- `style-guide.html`: workflow, structure, and starter guidance reference page

## Folder Structure
- `assets/css/main.less`: LESS entry file
- `assets/css/abstracts`: variables and mixins
- `assets/css/base`: reset, typography, helpers, utilities
- `assets/css/layout`: header and footer
- `assets/css/components`: reusable UI components
- `assets/css/pages/_home.less`: page-specific styles for starter pages and showcase page
- `assets/js/main.js`: shared UI behaviors
- `assets/vendor`: local third-party libraries

## Naming Rules
- `c-`: custom components
- `u-`: custom utilities
- Bootstrap classes: use for layout/grid or when they do not conflict with your system
- page-specific styling: keep it in page partials like `_home.less`

## Styling Rules
- project styles stay in `.less` files only
- keep `main.less` as the only entry file
- all imported LESS files except `main.less` are partials and use `_`
- do not put shared section spacing into `_utilities.less` unless you explicitly want utility classes there
- prefer reusable component partials for anything you may repeat across pages

## JS Rules
- use `data-*` hooks for interaction
- keep behavior reusable and component-based
- avoid tying custom behavior to Bootstrap component class names
- if a component can be semantic first, prefer that approach

## Recommended Workflow For New Projects
1. Duplicate this starter.
2. Use `index.html` for landing pages.
3. Open `style-guide.html` when you need workflow or structure guidance.
4. Keep shared patterns inside `assets/css/components`.
5. Put page-specific changes in `_home.less` or a new page partial later.
6. Remove unused demo or sample markup before final delivery.

## Current Component Library
This starter already includes:
- accordion
- alerts
- badges
- banner
- breadcrumb
- collapse
- counters
- dropdown
- empty state
- form controls
- lightbox video modal
- modal
- offcanvas
- pagination
- popovers
- pricing cards
- progress
- skeleton loader
- slider
- spinners
- success/info states
- tables
- tabs
- team cards
- testimonials
- toasts
- tooltips
- upload UI

## Notes
- Bootstrap, Font Awesome, jQuery, Swiper, and LESS runtime are loaded locally.
- `index.html` is intentionally lighter so it can be used as the real landing-page entry page.
- `style-guide.html` keeps starter guidance out of the real project page.

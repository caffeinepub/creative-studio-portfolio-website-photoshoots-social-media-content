# Specification

## Summary
**Goal:** Make the site’s content easy to update by centralizing all editable copy/data in one place and providing clear editing instructions in-app and in the repo.

**Planned changes:**
- Add a single centralized content module (under `frontend/src/data/`) that holds all user-editable site content: hero text/buttons, services content, portfolio items, about text, stats, contact email, and footer social links.
- Refactor existing sections (Hero, Services, Portfolio, About, Contact, Header/Footer) to read displayed text/data from the centralized content module instead of hard-coded strings.
- Add a visible “How to edit this site” entry point in the UI (e.g., in the footer) that opens an in-app dialog/section with step-by-step instructions pointing to the centralized content file and what fields map to which sections.
- Add a repository editing guide (e.g., `frontend/EDITING.md` or README update) describing how to update content, replace images in `frontend/public/assets/generated`, and rebuild/redeploy the frontend.

**User-visible outcome:** The site’s text and data can be updated by editing a single content file, and users can open an in-app help panel plus follow a repo guide to update copy, portfolio items, the contact email, social links, and swap site images.

# PR Pathway Hub

**Tagline:** Find and explore Canadian immigration selection updates.

## The problem

People researching Canadian permanent residence pathways must navigate
multiple pages and documents to find requirements, selection updates
and scoring criteria. PR Pathway Hub aims to bring relevant information
together in a clear, mobile-friendly website.

## Live website

[View PR Pathway Hub on GitHub Pages](https://rishabhssworld.github.io/studio-project-1/site/)

The website has been tested on desktop and a physical mobile phone.
No installation is required to access the hosted version.

## Screenshots

### Home page — Desktop (1280px)

![Home page](screenshots/m2/home-1280.png)

### Browse Updates — Desktop (1280px)

![Browse Updates desktop](screenshots/m2/core-1280.png)

### Browse Updates — Mobile (375px)

![Browse Updates mobile](screenshots/m2/core-375.png)

## How to run locally

1. Download or clone this repository.
2. Open the project folder in VS Code.
3. Open `site/index.html` using the Live Server extension.
4. Navigate to Browse Updates to explore the interactive features.

A local web server is required because JavaScript uses `fetch()` to
load the JSON dataset.

No npm installation or build command is required.

## What is built — Milestone 2

### Show

- Loads 10 historical immigration selection updates from a local JSON file.
- Displays records in descending date order.
- Displays the three latest recorded updates on the Home page.
- Handles loading, empty and error states.

### Find

- Live search by immigration program or selection category.
- Case-insensitive search that ignores extra leading and trailing spaces.
- Dynamic program and stream dropdown filters.
- Combined search, program and stream filtering.
- Automatic result counts and no-match messages.

### Add

- Form for adding temporary selection updates.
- Input validation with clear error messages.
- Safe rendering of user-entered text.
- Review and unreview functionality.
- Automatically updated review tally.

### Accessibility and responsive design

- Responsive layouts tested at 375px, 800px and 1280px.
- Visible keyboard focus indicators.
- Accessible form labels and colour contrast.
- ARIA live regions and form error alerts.
- JavaScript-disabled fallback messages.

## Testing and validation

- Functional testing of the Show, Find and Add features.
- Successful and unsuccessful JSON fetch testing.
- HTML validation: zero errors and warnings on both pages.
- CSS validation: zero errors and four non-blocking warnings.
- No horizontal overflow at the three tested screen widths.

Testing details and debugging records are documented in `notebook-m2.md`.

## Current limitations

- The dataset contains selected historical immigration updates,
  not live immigration information.
- Newly added records and review states are temporary and reset
  when the page is refreshed.
- There is no backend, database or administrator authentication.
- Eligibility requirements and points calculators are not implemented.
- This is an independent student prototype and is not affiliated
  with the Government of Canada.

## What comes next

- [#12 — Implement a server-side API for selection updates](https://github.com/rishabhssworld/studio-project-1/issues/12)
- [#13 — Implement persistent storage for selection updates](https://github.com/rishabhssworld/studio-project-1/issues/13)
- [#14 — Implement administrator authentication and server-side validation](https://github.com/rishabhssworld/studio-project-1/issues/14)

## Folder structure

- `notebook.md` — Milestone 1 research, design and reflection.
- `notebook-m2.md` — Milestone 2 planning, implementation, testing and reflection.
- `design/storyboard/` — Storyboard images.
- `design/wireframes/` — Phone and desktop wireframes.
- `screenshots/m2/` — Milestone 2 screenshots and validation evidence.
- `site/index.html` — Home page.
- `site/updates.html` — Browse Updates page.
- `site/styles.css` — Shared stylesheet.
- `site/app.js` — Browse Updates functionality.
- `site/home.js` — Home page functionality.
- `site/data.json` — Historical selection updates.

## Tools used

- VS Code and Live Server
- HTML5 and CSS3
- Vanilla JavaScript
- JSON
- Git and GitHub
- Chrome DevTools
- W3C HTML and CSS validators
- ChatGPT for planning, drafting, code assistance and debugging guidance

See the project notebooks for further details about development,
testing, design decisions and AI-assisted work.

### Bonus — GitHub Pages deployment (+2 marks)

- Deployed the website using GitHub Pages from the main branch.
- Verified that the JSON data loads correctly on the hosted website.
- Tested navigation, search, filtering and review functionality.
- Tested the responsive layout on a physical Android phone.
- Confirmed that the website works without horizontal scrolling.
- Added the live website link to README.md.

Live website:
https://rishabhssworld.github.io/studio-project-1/site/

Mobile testing evidence:

![GitHub Pages mobile testing](screenshots/m2/github-pages-mobile.png)

# Museum Technical Architecture

## Stack
- **HTML5:** Semantic structure.
- **CSS3:** Custom variables, CSS Grid/Flexbox, backdrop-filter for glassmorphism.
- **Vanilla JS:** Fetching JSON, routing, event listeners. No heavy frameworks.

## Data Flow
1. User loads index.html.
2. js/app.js initializes and calls js/data-loader.js.
3. data-loader.js fetches data/*.json and museum/*.md files asynchronously.
4. JS parses the data and renders the DOM dynamically.

## Component Structure (JS)
- Router: Handles navigation between halls without page reloads (SPA).
- Renderer: Functions like 
enderLobby(), 
enderHall(hallId).
- UIUtils: Helpers for modals, notifications, and animations.

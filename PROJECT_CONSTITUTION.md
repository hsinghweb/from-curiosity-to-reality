# PROJECT CONSTITUTION
## "From Curiosity to Reality: 2 Years of AI/ML/GenAI Learners"

This document serves as the master prompt, Software Requirements Specification (SRS), Product Requirements Document (PRD), Creative Direction, and Technical Architecture for the digital museum project. It must be strictly followed by all developers and AI coding assistants.

---

## Part 1: Project Foundation

### 1.1 Vision
To create a stunning, immersive digital museum that immortalizes the two-year journey of the "AI/ML/GenAI Learners" WhatsApp group. The museum will showcase the evolution of thought, shared knowledge, and professional growth of a community exploring the bleeding edge of Artificial Intelligence.

### 1.2 Mission
- Transform 1,088 unstructured WhatsApp messages into a structured, engaging narrative.
- Build a web experience that feels like walking through a futuristic digital museum.
- Honor the contributions of group members (Himanshu, Milind, Sudip, Abhimanyu, etc.).
- Produce a repository that serves as a gold-standard portfolio piece.

### 1.3 Project Philosophy
- **Storytelling over Data Dumping:** We don't just show chat logs; we extract the *meaning* behind them.
- **Premium Aesthetics:** The UI must wow the user with glassmorphism, fluid animations, and a polished dark-mode design system.
- **Iterative Excellence:** Every commit must be atomic, logical, and tell a part of the development story.

### 1.4 Project Goals
- Extract key topics, predictions, and milestones from July 2024 to July 2026.
- Create an interactive web application deployable to GitHub Pages.
- Maintain a flawless, professional Git commit history.

### 1.5 Non-Goals
- We are *not* building a backend server or database; all data will be static JSON files.
- We are *not* building a generic chat visualizer. This is a curated museum experience.
- We are *not* rushing the code. Quality of documentation and architecture comes first.

### 1.6 Success Criteria
- A fully functional, responsive HTML/CSS/JS website.
- 0 JavaScript console errors.
- A well-documented repository that a stranger could easily navigate and understand.

---

## Part 2: Complete Museum Architecture

### 2.1 Museum Layout (The Halls)
The digital museum is divided into distinct thematic "Halls":
- **The Grand Lobby:** Introduction, global statistics (1,088 messages, 2 years), and the mission statement.
- **Hall 01: The Beginning:** The origin story (July 1, 2024), member introductions, and early ambitions.
- **Hall 02: The AI Landscape (2024-2026):** Exploring the hot topics: OpenAI, Google, Nvidia, Data Engineering.
- **Hall 03: The Library of Resources:** Curated links, courses, code snippets, and YouTube videos shared by the community.
- **Hall 04: The Oracle (Predictions vs Reality):** Examining the predictions made by members and comparing them to how the AI landscape actually evolved.
- **Hall of Fame:** Recognizing top contributors (Himanshu, Milind, Sudip, Abhimanyu, Ankit).

### 2.2 Visitor Journey
1. **Entry:** Visitor lands on a sleek, animated landing page with a timeline showing "2 Years of AI".
2. **Onboarding:** A brief interactive intro explaining the museum's purpose.
3. **Exploration:** Visitor can scroll chronologically or jump to specific Halls using a sticky side-navigation.
4. **Deep Dive:** Clicking on "Artifacts" (chat snippets or resources) reveals a modal with curator notes.

### 2.3 Information Architecture
- **Raw Data:** `WhatsApp Chat.txt`
- **Processed Data:** Cleaned JSON files (timeline, members, stats).
- **Content:** Markdown files describing each hall.
- **Presentation:** HTML rendered via JavaScript parsing the JSON/Markdown.

---

## Part 3: Repository Architecture

### 3.1 Folder Structure
```
.
├── .github/                   # GitHub specific configs (actions, PR templates)
├── data/                      # Structured JSON data extracted from chats
│   ├── ai-evolution.json      # Keywords and topics tracking
│   ├── members.json           # Intro data, roles, contributions
│   ├── milestones.json        # Key dates in the group
│   ├── predictions.json       # Extracted predictions
│   ├── questions.json         # Good questions asked in the group
│   ├── quotes.json            # Notable quotes from members
│   ├── resources.json         # Links, papers, videos shared
│   └── statistics.json        # Message counts, timestamps
├── docs/                      # Project documentation and constitution
│   ├── curators-notebook.md   # Notes on how data was cleaned
│   ├── museum-analysis-v1.md  # Comprehensive chat analysis
│   ├── museum-architecture.md # Tech architecture details
│   ├── museum-blueprint.md    # UI wireframe / layout description
│   ├── museum-curation.md     # Strategy for picking what to show
│   └── project-roadmap.md     # Phase-by-phase execution plan
├── museum/                    # Markdown content for each hall
│   ├── hall-01-the-beginning.md
│   └── hall-02-ai-landscape-2024.md
├── src/                       # Source code for the web app
│   ├── css/
│   │   └── style.css          # Design system & styles
│   ├── js/
│   │   ├── app.js             # Main application logic
│   │   └── data-loader.js     # Fetches and parses JSON
│   └── index.html             # Main entry point
├── .gitignore
├── LICENSE
├── PROJECT_CONSTITUTION.md    # This file
└── README.md
```

### 3.2 File Responsibilities
- **Data (JSON):** Acts as the single source of truth for the museum content.
- **Museum (Markdown):** Provides narrative context to the data.
- **Src (HTML/CSS/JS):** Renders the narrative and data.

### 3.3 Coding Standards
- **HTML:** Semantic HTML5, accessible tags (aria-labels).
- **CSS:** Use CSS variables for theming. No frameworks (Tailwind/Bootstrap) unless strictly necessary. Aim for pure CSS glassmorphism.
- **JS:** Vanilla JavaScript (ES6+). Modular functions.
- **JSON:** Strictly formatted, validated before commit.

### 3.4 Git Strategy
- Every commit must correspond to a distinct logical phase of development.
- Commit messages follow conventional commits format (e.g., `feat:`, `docs:`, `chore:`).
- No massive dumps of files unless they belong to the same logical boundary.

---

## Part 4: Data Model

### 4.1 JSON Schemas
**members.json**
```json
{
  "id": "member_name",
  "name": "Full Name",
  "yoe": 16,
  "company": "Company Name",
  "role": "Job Title",
  "message_count": 527,
  "first_message_date": "02/07/2024"
}
```

**timeline.json**
```json
{
  "date": "01/07/2024",
  "event": "Group created by Himanshu Singh",
  "description": "The inception of the AI learners community."
}
```

### 4.2 Content Pipeline
1. **Extraction:** Python scripts (run locally) parse the `WhatsApp Chat.txt`.
2. **Structuring:** The scripts output JSON files into `data/`.
3. **Curation:** Manual review of the JSON to ensure high quality (removing noise/spam).
4. **Rendering:** JavaScript fetches the JSON and builds the DOM.

### 4.3 Museum Database
Since we don't have a backend, the `data/` folder acts as our NoSQL database. All relationships (e.g., a quote belonging to a member) are handled via ID referencing in JSON.

---

## Part 5: UI/UX Design System

### 5.1 Typography
- **Headings:** `Outfit` (Bold, Modern, Tech-focused)
- **Body Text:** `Inter` or `Roboto` (Highly readable for long text)

### 5.2 Colors
- **Background:** Deep slate (`#0f172a`) to create a dark-mode first museum feel.
- **Primary Accents:** Electric Blue (`#3b82f6`) and Purple (`#8b5cf6`).
- **Cards/Artifacts:** Semi-transparent white (`rgba(255, 255, 255, 0.05)`) with a blur backdrop.

### 5.3 Animations
- **Scroll Reveal:** Elements fade and slide up as the user scrolls.
- **Hover States:** Artifact cards slightly elevate and glow on hover.
- **Transitions:** Smooth, ease-in-out transitions (0.3s) for all interactive elements.

### 5.4 Accessibility & Responsiveness
- All contrast ratios must pass WCAG AA standards.
- Mobile-first approach: The museum must be easily navigable on a smartphone.

---

## Part 6: AI Analysis Methodology

### 6.1 Chat Analysis Framework
- **Entity Extraction:** Identify companies, tools, and algorithms mentioned (e.g., ChatGPT, Claude, RAG, LangChain).
- **Sentiment & Tone:** Analyze the enthusiasm and tone around specific announcements.

### 6.2 Prediction Evaluation
- Extract messages where members predicted future AI trends.
- The "Oracle" section will contrast these predictions with current (2026) reality.

### 6.3 Curator's Methodology
- Prioritize high-signal content. Casual greetings are excluded unless they provide context (like the intro messages).
- Maintain objectivity. Present the data as historical facts.

---

## Part 7: Development Roadmap

### 7.1 Milestones
- **Milestone 1:** Constitution & Foundation (Commits 1-2)
- **Milestone 2:** Data Engineering (Commits 3-6)
- **Milestone 3:** Content Generation (Commits 7-8)
- **Milestone 4:** Frontend Development & Polish
- **Milestone 5:** GitHub Pages Deployment

### 7.2 Testing & Deployment
- Local testing via VSCode Live Server or `python -m http.server`.
- Deployment via standard GitHub Pages targeting the `main` branch.

### 7.3 Future Extensions
- Search functionality across museum artifacts.
- Audio narration for halls.
- User comments/guestbook.

---

## Part 8: Appendix

### 8.1 Prompting Guidelines for Future AI Assistants
- When tasked with creating a hall or modifying data, always reference this constitution.
- Do not invent data. Extract strictly from `WhatsApp Chat.txt`.
- Adhere strictly to the established JSON schemas.

### 8.2 Maintenance Guidelines
- Ensure the `PROJECT_CONSTITUTION.md` remains the single source of truth. If the architecture changes, update this document before writing code.

### 8.3 Final Vision Statement
"To ensure the curiosity, debates, and shared knowledge of the AI/ML/GenAI Learners group are not lost to the scrolling ether, but preserved as a digital monument to the community's passion."

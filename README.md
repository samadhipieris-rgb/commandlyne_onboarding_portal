# CommandLyne Onboarding Academy

A self-contained, interactive certification course that teaches customers and users how to use
CommandLyne — from their first agent (Beginner) to connecting & automating real systems (Pro) to
governing the platform at organisation scale (Expert).

It is a **static website** — pure HTML, CSS and JavaScript with no build step and no server. That
makes it trivial to host on Netlify (or any static host) and to version in git.

## What's in the box

```
CommandLyne_Onboarding_Portal/
├── index.html      ← the whole app: layout, styles, and the course engine (JS)
├── data.js         ← all course content (levels, modules, lessons, quizzes, exams)
├── web/            ← real User Guide screenshots used in the animated "How to use" steps
└── README.md       ← this file
```

The engine in `index.html` reads the course model from `data.js`. To change wording, add a module,
or tweak a quiz, edit `data.js` only — no engine changes needed.

## Course structure

- **Level 1 — Beginner (Foundations):** what CommandLyne is, signing in, creating your first agent,
  initial setup, the chat interface.
- **Level 2 — Pro (Connecting & Automating):** the **full** Connectors catalogue, the **full**
  Integrations catalogue (Google Services, gcloud, Admin Console, Jira, BambooHR, GitHub, Chrome
  Relay, Canva, DialPad MCP), Team Skills, Background Tasks/Routines/Canvas, Browser Automation,
  Agent Config & Lifecycle, and Channel Settings/Feedback/Help.
- **Level 3 — Expert (Govern & Scale):** hierarchy & governance, usage monitoring, policies & spend
  limits, the wider ecosystem (linked/remote agents, Skill Marketplace), administering teams &
  settings, and a capstone.

Each module has an auto-graded quiz (70% to pass). Each level ends with a certification exam that
unlocks a personalised, downloadable/printable certificate. Modules unlock in order; a level unlocks
only after the previous level's exam is passed.

## Where learner progress is stored

Progress (name, completed modules, passed exams, and the last place the learner was) is saved in the
**browser's `localStorage`** under the key `clyne_academy_v1`. Practically:

- It is saved automatically and **resumes from where the learner stopped** — they do not restart from
  the beginning. The dashboard also shows a "Continue where you left off" button.
- It is **per-browser and per-device**. The same person on a different browser or computer, or after
  clearing site data, starts fresh. Progress is *not* shared between people.
- Because this is a static site, there is **no central database**. If you later need org-wide tracking
  (who completed what, admin reports, shared accounts), that requires adding a backend / auth — happy
  to scope that separately.

The "Reset progress" link in the sidebar clears the stored data for that browser.

## Run locally

Because the screenshots load via relative paths, open it through a tiny local server rather than
double-clicking the file (some browsers block local file image loading):

```bash
cd CommandLyne_Onboarding_Portal
python3 -m http.server 8000
# then visit http://localhost:8000
```

(Double-clicking `index.html` also works in most browsers; the local server is just the most reliable.)

## Put it in git

```bash
cd CommandLyne_Onboarding_Portal
git init
git add .
git commit -m "CommandLyne Onboarding Academy"
# create an empty repo on GitHub/GitLab first, then:
git remote add origin <your-repo-url>
git branch -M main
git push -u origin main
```

## Deploy to Netlify

This site needs **no build command** and **no environment variables**. Two easy options:

**A. Drag & drop (fastest):**
1. Go to https://app.netlify.com/drop
2. Drag the entire `CommandLyne_Onboarding_Portal` folder onto the page.
3. Netlify gives you a live URL in seconds.

**B. Connect the git repo (best for updates):**
1. In Netlify: **Add new site → Import an existing project** and pick your repo.
2. **Build command:** leave empty. **Publish directory:** `.` (the repo root) — or
   `CommandLyne_Onboarding_Portal` if you committed the parent folder.
3. Deploy. Every push to `main` redeploys automatically.

An optional `netlify.toml` is included with the publish directory preset.

## Editing content

All content lives in `data.js`:

- `COURSE.levels[]` → each level has `modules[]` and one `exam`.
- A module's `lesson` has `what`, `why`, `benefits[]`, `steps[]` (each step has `img` →
  a screenshot in `web/`), `useCase`, `realWorld`, and an optional `practical`.
- `quiz[]` entries are `{ q, options[], answer (index), explain }`.
- `COURSE.passMark` is the pass threshold (0.7 = 70%).

To add a screenshot, drop the image in `web/` and point a step's `img` at `IMG + "yourfile.jpg"`.

---

Brand note: the product is written as **CommandLyne** throughout.

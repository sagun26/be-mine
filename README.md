# Will You Be Mine? 💕

A playful interactive single-page app with animated hearts, teasing prompts, and a series of "Yes/No" questions. The project was refactored to separate concerns by moving inline CSS and JavaScript into `style.css` and `script.js`.

**Files**
- `index.html` — Markup (links to `style.css` and `script.js`).
- `style.css` — Extracted styles for layout, animations, and components.
- `script.js` — Extracted behavior: animations, timers, navigation, and interaction.

**How to view**
Open `index.html` in any modern browser (drag into browser or run a simple HTTP server):

```bash
# using Python 3
python3 -m http.server 8000
# then open http://localhost:8000 in your browser
```

**Notes**
- The page uses a remote sound file; disable network or change the URL in `script.js` if needed.
- No build tools or dependencies required — just static files.

**Next steps (optional)**
- Improve accessibility (keyboard navigation and ARIA labels).
- Make the content configurable via JSON to allow different question sets.
- Add unit tests for JS logic with a headless browser test runner.

Enjoy! 💕

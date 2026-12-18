# Sixth Grade Learning Center

A static learning website for sixth graders. It includes Newton’s Laws of Motion with a cart lab, formula triangle, worked examples, and practice. The homepage also links to short activities in Mathematics, Social Studies, Spanish, and Language Arts, plus Study and Review.

## Run locally

From the repository root, run `python -m http.server 3000` and open `http://localhost:3000/`. The same files are served from the root of `main` on GitHub Pages. No build step or account is required.

## Add content

- `assets/content.js` holds subject activities and the lesson catalog. A subject activity has an explanation and a multiple-choice question with a hint and an explanation for the answer.
- Add lessons with the same structure to the `lessons` array. The Science index, lesson routes, and Study and Review pick up entries from this catalog. Keep lesson and question IDs stable so existing completion records keep working.
- For a lesson with a different activity structure, add its rendering and interaction logic in `assets/app.js`. Shared layout and controls are styled in `assets/style.css`.
- Every lesson uses the shared `assets/narration.js` component. Load it before lesson scripts, use `<div data-narration-mount></div>` for controls (or `LearningNarrator.controlsHTML()` plus `mount()` after dynamic rendering), and call `LearningNarrator.speak(text)` from user-initiated Read aloud buttons. Use `LearningNarrator.speak(text, 'es-MX')` for Spanish pronunciation. Call `LearningNarrator.stop('Choose a Read aloud button.', true)` when switching topics or questions. Do not create separate speech engines or speed settings. English voices and rate are saved locally; the default is 0.9×, adjustable 0.5×–1.5×. Voice availability varies by device. Changing voice or speed during playback restarts the passage. Existing MP3 clips are retained in the repository but are no longer automatically played, so English narration uses one voice throughout the site on a given browser. Never publish private student or assignment material.

Practice completion is stored in the current browser using local storage. The site collects no student names or answers and sends no progress data to a server.

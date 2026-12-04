# Sixth Grade Learning Center

A static learning website for sixth graders. It includes Newton’s Laws of Motion with a cart lab, formula triangle, worked examples, and practice. The homepage also links to short activities in Mathematics, Social Studies, Spanish, and Language Arts, plus Study and Review.

## Run locally

From the repository root, run `python -m http.server 3000` and open `http://localhost:3000/`. The same files are served from the root of `main` on GitHub Pages. No build step or account is required.

## Add content

- `assets/content.js` holds subject activities and the lesson catalog. A subject activity has an explanation and a multiple-choice question with a hint and an explanation for the answer.
- Add lessons with the same structure to the `lessons` array. The Science index, lesson routes, and Study and Review pick up entries from this catalog. Keep lesson and question IDs stable so existing completion records keep working.
- For a lesson with a different activity structure, add its rendering and interaction logic in `assets/app.js`. Shared layout and controls are styled in `assets/style.css`.
- Narration controls use matching MP3 clips in `assets/audio/`. Update the corresponding clips when lesson text changes. The bundled narration was generated with the [Piper LJ Speech high-quality voice](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_US/ljspeech/high), with spoken formulas and units, short pauses between sentences, and consistent volume. Controls without a playable clip use device speech synthesis when available.

Practice completion is stored in the current browser using local storage. The site collects no student names or answers and sends no progress data to a server.

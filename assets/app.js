import * as mathAssignment from './math-expressions.js';
import { assignmentCount, assignmentPage, assignmentRoute, assignmentSpeech, assignmentTitle, setupAssignment } from './spanish-assignment.js?v=2';
import { subjects, lessons } from './content.js';

const main = document.querySelector('main');
const speechStatus = document.querySelector('#speech-status');
const storageKey = 'learning-center-v1';
let progress = {};
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved && typeof saved === 'object' && !Array.isArray(saved)) progress = saved;
} catch {
  // The activities can still run when storage is unavailable.
}

const solved = (id) => progress[id] === true;
const count = (lesson) => lesson.questions.filter(({ id }) => solved(lesson.id + '/' + id)).length;
const listen = (label = 'Read aloud', clip = '', spanishText = '') => `<button class="listen" type="button" data-listen="${clip}"${spanishText ? ` data-say-es="${spanishText}"` : ''}><span aria-hidden="true">◖))</span> ${label}</button>`;
const audioSettings = () => `<div class="audio-settings">
  <label>Reading speed <select data-speed><option value=".75">0.75×</option><option value="1">1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select></label>
  <button class="listen" type="button" data-stop>Stop audio</button>
</div>`;

function lessonLink(lesson) {
  const total = count(lesson);
  return `<a class="button" href="#lesson/${lesson.id}">${total ? 'Revisit lesson' : 'Start lesson'}</a>`;
}

function home() {
  const featured = lessons[0];
  return `<section class="hero" aria-labelledby="welcome">
    <div class="hero-text">
      <p class="eyebrow"><span></span> GRADE 6 LEARNING CENTER</p>
      <h1 id="welcome">A little discovery<br> <em>every day.</em></h1>
      <p>Explore your subjects, try hands-on activities, and practice at your own pace.</p>
      <a class="button" href="#subjects">Explore subjects</a>
    </div>
    <div class="hero-art" aria-hidden="true">
      <span class="art-grid"></span><span class="orbit orbit-one"></span><span class="orbit orbit-two"></span>
      <span class="planet"></span><span class="satellite"></span><span class="art-star star-one">✦</span>
      <span class="art-star star-two">✧</span><span class="art-star star-three">+</span><span class="art-dot"></span>
      <span class="art-caption">✧ &nbsp; STAY CURIOUS</span>
    </div>
  </section>
  <section class="subjects" id="subjects" aria-labelledby="subject-title">
    <h2 id="subject-title" tabindex="-1">Choose a subject</h2>
    <div class="subject-grid">${subjects.map((subject) => `
      <a class="subject-card ${subject.color}" href="#${subject.id}">
        <span class="tile-icon" aria-hidden="true">${subject.icon}</span>
        <h3>${subject.name}</h3><p>${subject.description}</p>
      </a>`).join('')}</div>
  </section>
  <section class="featured">
    <div class="tile-icon mint" aria-hidden="true">◎</div>
    <div><p class="eyebrow">FEATURED SCIENCE LESSON</p><h2>${featured.title}</h2><p>${featured.summary}</p></div>
    ${lessonLink(featured)}
  </section>`;
}

function questionCard(question, key) {
  const clip = key.replace('/', '-');
  return `<article class="question" data-question="${key}" data-read>
    <div class="section-head"><h3>${question.question}</h3>${listen('Read aloud', clip)}</div>
    <span class="saved" ${solved(key) ? '' : 'hidden'}>✓ Completed</span>
    <div class="choices" role="group" aria-label="Answer choices">${question.options.map((option, index) =>
      `<button type="button" data-answer="${index}" aria-pressed="false"${key === 'spanish' ? ' lang="es-MX"' : ''}>${option}</button>`).join('')}</div>
    <div class="hint"><button type="button" class="listen" data-hint aria-expanded="false">Show hint</button>
      <div data-hint-text data-read hidden><p>${question.hint}</p>${listen('Read hint', clip + '-hint')}</div></div>
    <div data-feedback-block data-read hidden><p class="feedback" data-feedback role="status"></p>${listen('Read feedback')}</div>
  </article>`;
}

function spanishAssignmentLink() {
  const count = assignmentCount();
  return `<div class="lesson-row"><div><h3 lang="es">${assignmentTitle}</h3>
    <p>${count ? count + ' of 7 responses entered' : 'Tell a story in the first person, then write one from six scenes.'}</p></div>
    <a class="button" href="#${assignmentRoute}">${count ? 'Continue assignment' : 'Open assignment'}</a></div>`;
}

function mathAssignmentLink() {
  const count = mathAssignment.count();
  return `<div class="lesson-row"><div><h3>${mathAssignment.title}</h3>
    <p>${count ? count + ' of 19 problems answered' : 'Practice order of operations, grouping, and word problems.'}</p></div>
    <a class="button" href="#${mathAssignment.route}">${count ? 'Continue math assignment' : 'Open math assignment'}</a></div>`;
}

const spanishVocabulary = [
  ['Hola', 'Hello', 'hola'],
  ['Gracias', 'Thank you', 'gracias'],
  ['Adiós', 'Goodbye', 'adios']
];

function spanishVocabularyList() {
  return `<ul class="pronunciation-list">${spanishVocabulary.map(([word, translation, clip]) =>
    `<li><span><strong lang="es-MX">${word}</strong> · ${translation}</span>${listen('Hear ' + word, 'say-' + clip, word)}</li>`
  ).join('')}</ul>`;
}

function subjectPage(subject) {
  const { activity } = subject;
  return `<a class="back" href="#subjects">All subjects</a>
    <div class="page-banner ${subject.color}"><span class="tile-icon" aria-hidden="true">${subject.icon}</span>
      <h1>${subject.name}</h1><p>${subject.description}</p></div>
    ${subject.id === 'mathematics' ? `<section class="panel"><h2>Math assignment</h2>${mathAssignmentLink()}<div class="lesson-row"><div><h3>Generate equivalent expressions</h3><p>Lesson 3-6: distribute, factor, combine like terms and check page 165.</p></div><a class="button" href="equivalent-expressions.html">Open lesson</a></div></section>` : ''}
    ${subject.id === 'spanish' ? `<section class="panel"><h2>Writing assignment</h2>${spanishAssignmentLink()}</section>` : ''}
    ${activity ? `${audioSettings()}<section class="panel" data-read>
      <div class="section-head"><h2>${activity.title}</h2>${listen('Read aloud', subject.id + '-intro')}</div>${subject.id === 'spanish' ? spanishVocabularyList() : `<p>${activity.text}</p>`}
    </section><section class="panel"><h2>Try it</h2>${questionCard(activity, subject.id)}</section>` :
    `<section class="panel"><h2>Science lessons</h2>${lessons.map(lesson => `
      <div class="lesson-row"><div><h3>${lesson.title}</h3><p>${lesson.summary}</p></div>${lessonLink(lesson)}</div>`).join('')}</section>`}`;
}

function review() {
  return `<a class="back" href="#subjects">All subjects</a>
    <div class="page-banner rose"><span class="tile-icon" aria-hidden="true">✓</span><h1>Study and Review</h1>
    <p>Your progress is saved in this browser.</p></div>
    <section class="panel"><h2>Lesson progress</h2>
      ${lessons.map(lesson => `<div class="lesson-row"><div><h3>${lesson.title}</h3>
      <p>${count(lesson)} of ${lesson.questions.length} practice questions completed</p>
      <progress aria-label="${lesson.title} progress" max="${lesson.questions.length}" value="${count(lesson)}"></progress></div>
      ${lessonLink(lesson)}</div>`).join('')}
    </section><section class="panel"><h2>Assignments</h2>${mathAssignmentLink()}<div class="lesson-row"><div><h3>Generate equivalent expressions</h3><p>Lesson 3-6: distribute, factor, combine like terms and check page 165.</p></div><a class="button" href="equivalent-expressions.html">Open lesson</a></div>${spanishAssignmentLink()}</section><section class="panel"><h2>Quick practice</h2><ul class="review-list">
      ${subjects.filter(subject => subject.activity).map(subject => `<li><a href="#${subject.id}">${subject.activity.title}</a>
        <span>${solved(subject.id) ? '✓ Completed' : 'Ready to try'}</span></li>`).join('')}
    </ul></section>`;
}

function lessonPage(lesson) {
  return `<a class="back" href="#science">Science lessons</a>
    <section class="page-banner mint" data-read>
      <p class="eyebrow">SCIENCE · FORCES AND MOTION</p><h1>${lesson.title}</h1><p>${lesson.summary}</p>${listen('Read aloud', lesson.id + '-intro')}
    </section>
    <div class="lesson-tools">
      <nav aria-label="Lesson sections">
        ${[['laws', 'The three laws'], ['triangle', 'Formula triangle'], ['examples', 'Worked examples'], ['practice', 'Practice']].map(([id, label]) =>
          `<a href="#lesson/${lesson.id}/${id}">${label}</a>`).join('')}
      </nav>${audioSettings()}
    </div>
    <section class="panel" id="laws" aria-labelledby="laws-title">
      <h2 id="laws-title" tabindex="-1">The three laws</h2>
      <div class="law-grid">${lesson.laws.map((law, index) => `<article class="law" data-read>
        <span class="law-number" aria-label="Law ${index + 1}">${index + 1}</span>
        <h3>${law.title}</h3><p>${law.definition}</p><p><strong>Everyday example</strong><br>${law.example}</p>
        ${listen('Read aloud', lesson.id + '-law-' + (index + 1))}
      </article>`).join('')}</div>
    </section>
    ${lesson.cartLab ? `<section class="panel" id="cart-lab" aria-labelledby="cart-title">
      <div data-read><div class="section-head"><h2 id="cart-title">Shopping cart lab</h2>${listen('Read aloud', lesson.id + '-cart')}</div>
      <p>Choose a net force and a cart mass. Watch how much the cart speeds up in one second. Try doubling the force, then doubling the mass.</p></div>
      <div class="cart-controls">
        <label>Net force <select data-force><option value="4">4 N</option><option value="8">8 N</option><option value="12">12 N</option></select></label>
        <label>Cart mass <select data-mass><option value="1">1 kg</option><option value="2" selected>2 kg</option><option value="4">4 kg</option></select></label>
      </div>
      <div class="track" aria-hidden="true"><span class="cart">🛒</span></div>
      <p class="cart-result" data-cart-result role="status"></p>
    </section>` : ''}
    <section class="panel" id="triangle" aria-labelledby="triangle-title">
      <div data-read><div class="section-head"><h2 id="triangle-title" tabindex="-1">Formula triangle</h2>${listen('Read aloud', lesson.id + '-triangle')}</div>
      <p>Tap the letter you want to find. Covering it leaves the two values you need.</p>
      <ol><li>Pick the missing value.</li><li>Multiply if the letters are side by side. Divide the top by the bottom if they’re stacked.</li><li>Write the answer with its unit.</li></ol></div>
      <div class="triangle-layout">
        <div class="triangle" role="group" aria-label="Formula triangle">
          ${Object.entries(lesson.formulas).map(([letter, details]) =>
            `<button class="term term-${letter}" type="button" data-term="${letter}" aria-pressed="false"><strong>${letter}</strong> ${details.name}</button>`).join('')}
        </div>
        <div class="formula-result" data-read>
          <div aria-live="polite" data-formula><h3>Choose F, M, or A</h3><p>Your formula will appear here.</p></div>${listen('Read formula', lesson.id + '-formula-intro')}
        </div>
      </div>
    </section>
    <section class="panel" id="examples" aria-labelledby="examples-title">
      <h2 id="examples-title" tabindex="-1">Worked examples</h2>
      <div class="example-grid">${lesson.examples.map((example, index) => `<article class="example" data-read>
        <h3>${example.name}</h3><p class="equation">${example.formula}</p>
        <ol>${example.steps.map(step => `<li>${step}</li>`).join('')}</ol>${listen('Read aloud', lesson.id + '-example-' + (index + 1))}
      </article>`).join('')}</div>
    </section>
    <section class="panel" id="practice" aria-labelledby="practice-title">
      <div data-read><div class="section-head"><h2 id="practice-title" tabindex="-1">Give it a try</h2>${listen('Read aloud', lesson.id + '-practice-intro')}</div>
      <p>Choose an answer to check it. You can use a hint and try again as often as you like.</p>
      <p class="progress-label" data-progress-label role="status">${count(lesson)} of ${lesson.questions.length} completed</p>
      <progress aria-label="Practice progress" max="${lesson.questions.length}" value="${count(lesson)}"></progress></div>
      <div class="practice-list">${lesson.questions.map(question => questionCard(question, lesson.id + '/' + question.id)).join('')}</div>
    </section>`;
}

let currentView;
let readingSpeed = '1';
let activeSpeech;
let activeAudio;

function stopAudio() {
  activeSpeech = undefined;
  activeAudio?.pause();
  activeAudio = undefined;
  window.speechSynthesis?.cancel();
}

function speak(button) {
  stopAudio();
  const clip = button.dataset.listen;
  if (clip) {
    const audio = new Audio(new URL('audio/' + clip + '.mp3?v=3', import.meta.url));
    activeAudio = audio;
    audio.playbackRate = Number(readingSpeed);
    audio.onended = () => {
      if (activeAudio === audio) speechStatus.textContent = 'Reading finished.';
    };
    audio.play().then(() => {
      if (activeAudio === audio) speechStatus.textContent = 'Reading aloud.';
    }).catch(() => {
      if (activeAudio === audio) speakWithDevice(button);
    });
    return;
  }
  speakWithDevice(button);
}

function speakWithDevice(button) {
  if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
    speechStatus.textContent = 'Read aloud is unavailable in this browser.';
    button.textContent = 'Audio unavailable';
    return;
  }
  const assignmentPassage = button.dataset.sayEs
    ? { text: button.dataset.sayEs, lang: 'es-MX' }
    : assignmentSpeech(button);
  const copy = button.closest('[data-read]')?.cloneNode(true);
  if (!assignmentPassage && !copy) return;
  copy?.querySelectorAll('[data-listen], [data-hint], [hidden], progress, [aria-hidden="true"]').forEach(element => element.remove());
  const passage = assignmentPassage?.text ?? [...copy.querySelectorAll('h1, h2, h3, p, li, [data-answer]')]
    .map(element => element.textContent.trim()).filter(Boolean).join('. ')
    .replace(/m\/s²/g, 'meters per second squared').replace(/\bkg\b/g, 'kilograms')
    .replace(/(\d) N\b/g, '$1 newtons').replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ');
  stopAudio();
  const utterance = new SpeechSynthesisUtterance(passage);
  utterance.lang = assignmentPassage?.lang || 'en-US';
  utterance.rate = Number(readingSpeed);
  activeSpeech = utterance;
  speechStatus.textContent = 'Reading aloud.';
  utterance.onend = () => {
    if (activeSpeech === utterance) speechStatus.textContent = 'Reading finished.';
  };
  utterance.onerror = () => {
    if (activeSpeech === utterance) speechStatus.textContent = 'Audio could not play. Check that your device has a speech voice installed.';
  };
  window.speechSynthesis.speak(utterance);
}

function render(moveFocus = false) {
  const [route, lessonId, section] = location.hash.slice(1).split('/');
  const lesson = route === 'lesson' && lessons.find(item => item.id === lessonId);
  const subject = subjects.find(item => item.id === route);
  const assignment = route + '/' + lessonId === assignmentRoute;
  const math = route + '/' + lessonId === mathAssignment.route;
  const view = math ? mathAssignment.route : assignment ? assignmentRoute : lesson ? 'lesson/' + lesson.id : subject?.id || 'home';
  if (view !== currentView) {
    stopAudio();
    currentView = view;
    window.onbeforeprint = null;
    main.innerHTML = math ? mathAssignment.page(listen, audioSettings) : assignment ? assignmentPage(listen, audioSettings) : lesson ? lessonPage(lesson) : view === 'review' ? review() : subject ? subjectPage(subject) : home();
    const speed = main.querySelector('[data-speed]');
    if (speed) speed.value = readingSpeed;
    if (lesson?.cartLab) updateCart();
    if (assignment) setupAssignment(main);
    if (math) mathAssignment.setup(main);
    document.title = (math ? mathAssignment.title : assignment ? assignmentTitle : lesson?.title || subject?.name || 'Learning Center') + ' · Grade 6';
    document.querySelectorAll('[data-nav]').forEach(link => {
      if (link.dataset.nav === view) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }
  const target = route === 'subjects' ? document.querySelector('#subject-title') :
    lesson && ['laws', 'triangle', 'examples', 'practice'].includes(section) ? document.querySelector('#' + section).querySelector('h2') : null;
  if (target) {
    if (moveFocus) target.focus({ preventScroll: true });
    target.scrollIntoView();
  } else if (moveFocus || route === 'main') {
    main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function updateCart() {
  const force = Number(main.querySelector('[data-force]').value);
  const mass = Number(main.querySelector('[data-mass]').value);
  const acceleration = force / mass;
  main.querySelector('.track').style.setProperty('--cart-position', acceleration / 12);
  main.querySelector('[data-cart-result]').textContent =
    force + ' N ÷ ' + mass + ' kg = ' + acceleration + ' m/s². In one second, the cart gains ' + acceleration + ' m/s of speed.';
}

main.addEventListener('change', (event) => {
  if (event.target.matches('[data-speed]')) {
    readingSpeed = event.target.value;
    if (activeAudio) activeAudio.playbackRate = Number(readingSpeed);
  }
  if (event.target.matches('[data-force], [data-mass]')) updateCart();
});

main.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.hasAttribute('data-listen')) speak(button);
  if (button.hasAttribute('data-stop')) {
    stopAudio();
    speechStatus.textContent = 'Audio stopped.';
  }
  const lesson = lessons.find(item => currentView === 'lesson/' + item.id);
  if (button.dataset.term && lesson) {
    const item = lesson.formulas[button.dataset.term];
    const result = main.querySelector('.formula-result');
    result.querySelector('[data-listen]').dataset.listen = lesson.id + '-formula-' + button.dataset.term;
    main.querySelectorAll('[data-term]').forEach(term => term.setAttribute('aria-pressed', String(term === button)));
    main.querySelector('[data-formula]').innerHTML = `<h3>Find ${item.name.toLowerCase()}</h3>
      <p class="equation">${item.formula}</p><p>${item.rule}</p><p>Unit: ${item.unit}.</p>`;
  }
  const card = button.closest('[data-question]');
  if (!card) return;
  if (button.hasAttribute('data-hint')) {
    const hint = card.querySelector('[data-hint-text]');
    hint.hidden = !hint.hidden;
    button.setAttribute('aria-expanded', String(!hint.hidden));
    button.textContent = hint.hidden ? 'Show hint' : 'Hide hint';
  }
  if (button.hasAttribute('data-answer')) {
    const key = card.dataset.question;
    const question = lesson ? lesson.questions.find(item => key === lesson.id + '/' + item.id) :
      subjects.find(subject => subject.id === key).activity;
    const correct = Number(button.dataset.answer) === question.answer;
    card.querySelectorAll('[data-answer]').forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
    const feedback = card.querySelector('[data-feedback-block]');
    feedback.hidden = false;
    feedback.querySelector('[data-listen]').dataset.listen = key.replace('/', '-') + (correct ? '-correct' : '-retry');
    feedback.querySelector('[data-feedback]').textContent = correct ?
      'Nice work! ' + question.explanation : 'Keep going! Try the hint, then choose another answer.';
    if (correct) {
      progress[key] = true;
      try {
        localStorage.setItem(storageKey, JSON.stringify(progress));
      } catch {
        card.querySelector('[data-feedback]').textContent += ' Progress is saved for this visit only.';
      }
      card.querySelector('.saved').hidden = false;
      if (lesson) {
        main.querySelector('progress').value = count(lesson);
        main.querySelector('[data-progress-label]').textContent = count(lesson) + ' of ' + lesson.questions.length + ' completed';
      }
    }
  }
});

document.querySelector('.skip').addEventListener('click', (event) => {
  event.preventDefault();
  main.focus();
});
window.addEventListener('hashchange', () => render(true));
window.addEventListener('pagehide', stopAudio);
render();

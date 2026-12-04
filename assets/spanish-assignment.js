export const assignmentTitle = '¡Cierra la puerta!';
export const assignmentRoute = 'spanish/door-story';
const draftKey = 'learning-center-spanish-door-story-v1';

const story = [
  'Son las ocho de la mañana.',
  '|Teakia| |abre| la puerta de la escuela.',
  '|Teakia| no |cierra| la puerta.',
  '|Teakia| nunca |cierra| la puerta.',
  'La señora Williams dice: «¡|Cierra| la puerta!», pero |Teakia| no |cierra| la puerta.',
  '|Teakia| |camina| a |su| clase de español.',
  'La señora Williams |cierra| la puerta.'
];
const scenes = [
  ['🕖 🚪 🏫', 'A girl opens the school door at seven o’clock.'],
  ['👩 💬 🚪', 'A woman tells the girl to close the door.'],
  ['👩 🚪', 'The woman closes the door.'],
  ['🕑 🚪 👧', 'At two o’clock, the girl opens the door again.'],
  ['👨 💬 🚪', 'A man calls for the door to be closed.'],
  ['🐕 🚪', 'A dog closes the door.']
];
const wordBank = [
  ['abre → abro', 'she opens → I open', 'abre-abro'],
  ['cierra → cierro', 'she closes → I close', 'cierra-cierro'],
  ['camina → camino', 'she walks → I walk', 'camina-camino'],
  ['su → mi', 'her → my', 'su-mi'],
  ['yo', 'I', 'yo']
];
const rewritePrompt = 'Rewrite the whole story in Spanish as if you were Teakia telling it about yourself.';

function readDraft() {
  try {
    const saved = JSON.parse(localStorage.getItem(draftKey));
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  } catch {
    return {};
  }
}

let draft = readDraft();

export function assignmentCount() {
  return ['rewrite', ...scenes.map((_, index) => 'scene-' + index)]
    .filter(key => typeof draft[key] === 'string' && draft[key].trim()).length;
}

export function assignmentPage(listen, audioSettings) {
  let wordIndex = 0;
  const markup = story.map(sentence => sentence.replace(/\|([^|]+)\|/g, (_, word) => {
    const id = wordIndex++;
    return `<button class="mark-word" type="button" data-mark="${id}" aria-pressed="false">${word}</button>`;
  })).join(' ');
  return `<div class="assignment-screen">
    <a class="back" href="#spanish">Spanish activities</a>
    <header class="page-banner yellow">
      <p class="eyebrow">SPANISH · WRITING ASSIGNMENT</p>
      <h1 lang="es">${assignmentTitle}</h1>
      <p>Practice telling a story in the first person, then write a new story in Spanish.</p>
    </header>
    ${audioSettings()}
    <section class="panel">
      <div data-read><div class="section-head"><h2>1. Tell the story as Teakia</h2>${listen('Read directions', 'door-rewrite-directions')}</div>
      <p>First person means the character tells the story. Change words about Teakia, like <span lang="es">abre</span> and <span lang="es">su</span>. Keep the actions of other people and what they say.</p>
      <ol><li>Read the story. Tap words that you think should change to underline them.</li>
      <li>Use the word bank to change actions and words that show ownership.</li>
      <li>${rewritePrompt}</li></ol></div>
      <article class="assignment-story">
        <div class="section-head"><h3>Original story</h3>${listen('Read story in Spanish', 'door-story')}</div>
        <p lang="es">${markup}</p>
      </article>
      <div class="assignment-help">
        <h3>Word bank</h3>
        <ul class="pronunciation-list">${wordBank.map(([es, en, clip]) =>
          `<li><span><strong lang="es-MX">${es}</strong> · ${en}</span>${listen('Hear ' + es.replace(' → ', ' and '), 'say-' + clip, es.replace(' → ', '. '))}</li>`
        ).join('')}</ul>
        <details><summary>See a worked example</summary>
        <p><strong>Third person:</strong> <span lang="es-MX">Ana abre su mochila.</span><br><strong>First person:</strong> <span lang="es-MX">Abro mi mochila.</span></p>
        ${listen('Hear the example in Spanish', 'door-example-es', 'Ana abre su mochila. Abro mi mochila.')}
        <p>Change <span lang="es">abre</span> to <span lang="es">abro</span> and <span lang="es">su</span> to <span lang="es">mi</span>. In Spanish, you can leave out <span lang="es">yo</span> when the verb already shows who is speaking.</p></details>
      </div>
      <label class="answer-label" for="door-rewrite">Your first-person rewrite</label>
      <textarea id="door-rewrite" data-draft="rewrite" rows="7" lang="es" spellcheck="true"></textarea>
    </section>
    <section class="panel">
      <div data-read><div class="section-head"><h2>2. Write a story from six scenes</h2>${listen('Read directions', 'door-scenes-directions')}</div>
      <p>Write one or more Spanish sentences for each scene. Read your sentences together and check that they tell one story in order.</p></div>
      <div class="assignment-help"><details><summary>Get a writing hint</summary><p>Try <span lang="es">primero</span> (first), <span lang="es">luego</span> (then), or <span lang="es">por fin</span> (finally) to connect events. Choose either a narrator who says <span lang="es">yo</span> or a narrator who describes the characters.</p>${listen('Hear the connecting words', 'door-connectors-es', 'Primero. Luego. Por fin.')}</details></div>
      <div class="scene-grid">${scenes.map(([icon, prompt], index) => `<article class="scene">
        <div data-read><div class="scene-icon" aria-hidden="true">${icon}</div><div class="section-head"><h3>Scene ${index + 1}</h3>${listen('Read scene', 'door-scene-' + (index + 1))}</div>
        <p>${prompt}</p></div>
        <label class="answer-label" for="door-scene-${index}">Your Spanish sentences for scene ${index + 1}</label>
        <textarea id="door-scene-${index}" data-draft="scene-${index}" rows="4" lang="es" spellcheck="true"></textarea>
      </article>`).join('')}</div>
    </section>
    <section class="panel assignment-export">
      <h2>Export your assignment</h2>
      <p data-assignment-progress role="status"></p>
      <p data-save-status>Your answers are saved in this browser as you type.</p>
      <p>Print or save as a PDF to include the directions, scene prompts, and every answer.</p>
      <div class="choices"><button type="button" class="button" data-print-assignment>Print / Save as PDF</button>
        <button type="button" class="listen" data-download-assignment>Download text</button></div>
      <p class="assignment-credit">Adapted from <cite>Somos 1, Unit 3</cite>, pages 34 and 36, The Comprehensible Classroom.</p>
    </section>
  </div><article class="assignment-paper"></article>`;
}

export function assignmentSpeech(button) {
  return button.dataset.listen === 'door-story' ? {
    text: story.join(' ').replaceAll('|', ''),
    lang: 'es-MX'
  } : null;
}

export function setupAssignment(main) {
  const screen = main.querySelector('.assignment-screen');
  const paper = main.querySelector('.assignment-paper');
  const fields = [...screen.querySelectorAll('[data-draft]')];
  const marks = [...screen.querySelectorAll('[data-mark]')];
  const progress = screen.querySelector('[data-assignment-progress]');
  const saveStatus = screen.querySelector('[data-save-status]');
  fields.forEach(field => {
    const value = draft[field.dataset.draft];
    field.value = typeof value === 'string' ? value : '';
  });
  marks.forEach(mark => {
    mark.setAttribute('aria-pressed', String(Array.isArray(draft.marks) && draft.marks.includes(mark.dataset.mark)));
  });

  function update() {
    progress.textContent = `${assignmentCount()} of ${fields.length} responses entered`;
  }

  function save() {
    try {
      localStorage.setItem(draftKey, JSON.stringify(draft));
    } catch {
      saveStatus.textContent = 'This browser could not save your draft. Export your work before leaving.';
    }
  }

  function renderPaper() {
    paper.innerHTML = `<h1 lang="es">${assignmentTitle}</h1>
      <h2>1. Tell the story as Teakia</h2><p>${rewritePrompt}</p>
      <p class="paper-story" lang="es"></p>
      <h3>Your first-person rewrite</h3><p class="paper-answer" lang="es"></p>
      <h2>2. Write a story from six scenes</h2><p>Write one or more Spanish sentences for each scene.</p>
      ${scenes.map(([, prompt], index) => `<section><h3>Scene ${index + 1}</h3><p>${prompt}</p>
        <p class="paper-answer" lang="es"></p></section>`).join('')}`;
    let index = 0;
    const markedStory = story.join(' ').replace(/\|([^|]+)\|/g, (_, word) =>
      marks[index++].getAttribute('aria-pressed') === 'true' ? `<u>${word}</u>` : word);
    paper.querySelector('.paper-story').innerHTML = markedStory;
    paper.querySelectorAll('.paper-answer').forEach((answer, fieldIndex) => {
      answer.textContent = fields[fieldIndex].value.trim() || '[No response entered]';
    });
  }

  screen.addEventListener('input', event => {
    const key = event.target.dataset.draft;
    if (!key) return;
    draft[key] = event.target.value;
    save();
    update();
    renderPaper();
  });
  screen.addEventListener('click', event => {
    const mark = event.target.closest('[data-mark]');
    if (mark) {
      mark.setAttribute('aria-pressed', String(mark.getAttribute('aria-pressed') !== 'true'));
      draft.marks = marks.filter(item => item.getAttribute('aria-pressed') === 'true').map(item => item.dataset.mark);
      save();
      renderPaper();
    }
    if (event.target.closest('[data-print-assignment]')) window.print();
    if (event.target.closest('[data-download-assignment]')) {
      const copy = paper.cloneNode(true);
      copy.querySelectorAll('u').forEach(word => word.replaceWith('[' + word.textContent + ']'));
      const text = [...copy.querySelectorAll('h1, h2, h3, p')].map(item => item.textContent).join('\n\n');
      const url = URL.createObjectURL(new Blob([text + '\n'], { type: 'text/plain;charset=utf-8' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'cierra-la-puerta.txt';
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  });
  update();
  renderPaper();
}

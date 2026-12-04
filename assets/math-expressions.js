export const title = '3-3 Write and Evaluate Numerical Expressions';
export const route = 'mathematics/numerical-expressions';
const draftKey = 'learning-center-math-expressions-v1';

const groups = [
  { title: 'Problems 1–3 · Evaluate step by step', directions: 'Use the order of operations. Fill in each missing number.', problems: [
    { n: 1, prompt: '0.2² ÷ [7.9 − (4.1 + 1.8)]', steps: [
      ['0.2² ÷ [7.9 − ', 5.9, ']'], ['0.2² ÷ ', 2], [0.04, ' ÷ ', 2], ['Final value: ', 0.02]
    ], hint: 'Add 4.1 and 1.8 first. Then subtract that sum from 7.9.' },
    { n: 2, prompt: '(14.7 + 9.3) × (1/2)²', steps: [
      [24, ' × (1/2)²'], [24, ' × ', 0.25], ['Final value: ', 6]
    ], hint: 'Squaring one-half means multiplying one-half by itself.' },
    { n: 3, prompt: '12.3 + (6² − 11.8) − 1', steps: [
      ['12.3 + (', 36, ' − 11.8) − 1'], ['12.3 + ', 24.2, ' − 1'], [36.5, ' − 1'], ['Final value: ', 35.5]
    ], hint: 'Inside the parentheses, square 6 before subtracting 11.8.' }
  ] },
  { title: 'Problems 4–6 · Evaluate', directions: 'Find the value of each expression.', problems: [
    { n: 4, prompt: '5² − 9 ÷ 3', answer: 22, hint: 'Find 5 squared and 9 divided by 3 before subtracting.' },
    { n: 5, prompt: '8 + 6 − 2 × 2 − 3²', answer: 1, hint: 'Work out the exponent and multiplication first. Finish from left to right.' },
    { n: 6, prompt: '4² ÷ [(3.2 × 2) + 1.6]', answer: 2, hint: 'Simplify the entire bracket before dividing.' }
  ] },
  { title: 'Problems 7–9 · Group to reach a target', directions: 'Add grouping symbols without changing the order of the numbers or operations.', problems: [
    { n: 7, prompt: '12 × 2² − 18.4 + 0.6', target: 29, hint: 'Try grouping the two decimal numbers so their sum is subtracted.' },
    { n: 8, prompt: '5² − 0.2 × 8 + 12 × 1/2', target: 23, hint: 'Try treating 8 + 12 as one quantity.' },
    { n: 9, prompt: '19 + 1⁵ ÷ 1/2 + 5', target: 45, hint: 'Try grouping the first sum before you divide by one-half.' }
  ] },
  { title: 'Problems 10–17 · Apply and explain', directions: 'Write the expression and show your reasoning where the question asks for it.', problems: [
    { n: 10, prompt: 'A rectangular backyard is 27 feet long. Its width is one-third of its length plus 4 feet. Write and evaluate an expression for the area.', hint: 'Find the width inside parentheses. Then use length × width.' },
    { n: 11, prompt: 'Write a numerical expression with at least three operations that has the same value as (12 − 9)² × (4 + 3). Explain why the values are equal.', hint: 'Evaluate the given expression first. Use that result as your target.' },
    { n: 12, prompt: 'A basketball team scored 38 points in its first game and 77 points total in its next two games. The team saves $0.50 per point. Ivy says 38 + 77 × 0.5 gives the savings. Is she right? Explain.', hint: 'Ask which points the expression multiplies by 0.5.' },
    { n: 13, prompt: '3² + 7 × 4 + 5', target: 69, hint: 'Try grouping the sum of 3 squared and 7 before multiplying by 4.' },
    { n: 14, prompt: 'A computer costs $800. Jessica pays $120 down, gets a $50 discount, and receives half the remaining balance as a gift. Use [800 − (120 + 50)] ÷ 2 to find how much she still owes in dollars.', answer: 315, hint: 'Combine the down payment and discount, subtract from 800, then halve the result.' },
    { n: 15, prompt: 'Luke needs to replace the fencing around a garden with sides of 3 ft, 14 ft, 12 ft, and 14 ft. The 3-ft side is a gate that stays. Write and evaluate an expression for the feet of fencing he needs.', diagram: true, hint: 'Include both 14-foot sides and the 12-foot side. Leave out the gate.' },
    { n: 16, prompt: 'Hailey walks at 3.5 miles per hour. For 3 weeks, she walked 6 hours per week at that rate. For 1 week, she walked for 4 hours at half that rate. Write and evaluate an expression for her total miles.', hint: 'Find the distance for the three weeks and for the slower week separately. Add the two distances.' },
    { n: 17, prompt: 'James says these four expressions have the same value. Do you agree? Explain using the value of each expression.', lines: ['2³ + 3 × 9 − 4²', '(2³ + 3) × 9 − 4²', '2³ + 3 × (9 − 4)²', '2³ + (3 × 9 − 4²)'], hint: 'Respect each expression’s grouping. Can you find two results that differ?' }
  ] },
  { title: 'Problems 18–19 · Match expressions', directions: 'Choose the equivalent value for each expression.', problems: [
    { n: 18, prompt: 'Match each expression to its value.', options: [5, 25, 97, 50], matches: [
      ['102.4 − [(2³ × 3) + 13.8] ÷ 7', 97], ['1/2 × [(3³ − 17) ÷ 1/6] + 20', 50],
      ['4 + [(1⁶ × 18) + 3]', 25], ['[(7.21 × 2) + 0.58] ÷ 3', 5]
    ], hint: 'Start inside the innermost group. Dividing by one-sixth is the same as multiplying by six.' },
    { n: 19, prompt: 'Match each expression to its value.', options: [3.2, 4, 9.19, 14], matches: [
      ['10 − 1.8² ÷ (9 × (2/3)²)', 9.19], ['9 + [(7 − 1/6 × 24) + 12] ÷ 3', 14],
      ['[(7.3 + 3.6) − 4.7] + 1.8 − 2²', 4], ['[(11.2 + 8.8) × 1/4] − 1.8', 3.2]
    ], hint: 'In the first expression, square the fraction before multiplying by 9.' }
  ] }
];
const problems = groups.flatMap(group => group.problems);
const diagram = `<svg class="garden-diagram" viewBox="0 0 250 160" role="img" aria-label="Garden with a 3 foot gate, two 14 foot sides, and a 12 foot base">
  <path d="M105 35 L52 125 H198 L145 35" fill="none" stroke="currentColor" stroke-width="3"/>
  <path d="M105 35 H145" stroke="currentColor" stroke-width="3" stroke-dasharray="5 4"/>
  <g fill="currentColor" text-anchor="middle" font-size="14"><text x="125" y="25">3 ft gate</text><text x="55" y="77">14 ft</text><text x="194" y="77">14 ft</text><text x="125" y="148">12 ft</text></g>
</svg>`;

function loadDraft() {
  try {
    const saved = JSON.parse(localStorage.getItem(draftKey));
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  } catch {
    return {};
  }
}

const draft = loadDraft();
const blank = '[No response entered]';
const stepValues = steps => steps.flat().filter(part => typeof part === 'number');
const keys = problem => (problem.steps ? stepValues(problem.steps) : problem.matches || [null])
  .map((_, index) => problem.n + '-' + index);
const valueOf = key => typeof draft[key] === 'string' ? draft[key].trim() : '';
export const count = () => problems.filter(problem => keys(problem).every(key => valueOf(key))).length;

function stepFields(steps, fields, number) {
  let field = 0;
  return steps.map((row, rowIndex) => {
    const contents = row.map((part, partIndex) => {
      if (typeof part === 'string') return part;
      const label = rowIndex === steps.length - 1 ? 'final value' :
        'step ' + (rowIndex + 1) + (partIndex > 0 && typeof row[0] === 'number' ? ', second blank' : '');
      const key = fields[field];
      field += 1;
      return `<input data-math-draft="${key}" inputmode="decimal" aria-label="Problem ${number}, ${label}">`;
    }).join('');
    return `<div class="math-step">${contents}</div>`;
  }).join('');
}

function problemCard(problem, listen) {
  const { n, prompt, steps, matches, options, answer, hint, lines, target } = problem;
  const fields = keys(problem);
  return `<article class="scene math-problem" data-problem="${n}">
    <div data-read><div class="section-head"><h3>Problem ${n}</h3>${listen('Read problem', 'math33-' + n)}</div>
      <p>${prompt}</p>${target !== undefined ? `<p>${n === 13 ? 'Add parentheses to make the expression equal ' : 'Target value: '}${target}.</p>` : ''}
      ${lines ? `<ul>${lines.map(line => `<li>${line}</li>`).join('')}</ul>` : ''}
      ${matches ? `<ul class="sr-only">${matches.map(([expression]) => `<li>${expression}</li>`).join('')}<li>Choices: ${options.join(', ')}.</li></ul>` : ''}
    </div>
    ${problem.diagram ? diagram : ''}
    ${steps ? stepFields(steps, fields, n) :
    matches ? matches.map(([expression], i) => `<label class="math-step">${expression}
      <select data-math-draft="${fields[i]}" aria-label="Problem ${n}, match ${i + 1}"><option value="">Choose a value</option>
      ${options.map(option => `<option>${option}</option>`).join('')}</select></label>`).join('') :
    `<label class="answer-label" for="math-${n}">Your answer to problem ${n}</label>
      ${answer !== undefined ? `<input id="math-${n}" data-math-draft="${fields[0]}" inputmode="decimal">` :
        `<textarea id="math-${n}" data-math-draft="${fields[0]}" rows="${target ? 2 : 3}"></textarea>`}`}
    <details class="math-hint"><summary>Show hint</summary><p>${hint}</p></details>
    ${steps || matches || answer !== undefined ? '<button class="listen" type="button" data-check-math>Check answer</button><p class="feedback" role="status"></p>' : ''}
  </article>`;
}

export function page(listen, audioSettings) {
  return `<div class="assignment-screen">
    <a class="back" href="#mathematics">Mathematics activities</a>
    <header class="page-banner lilac"><p class="eyebrow">MATHEMATICS · ADDITIONAL PRACTICE</p>
      <h1>${title}</h1><p>Decide which operation comes first, then show your work.</p></header>
    ${audioSettings()}
    <section class="panel" data-read>
      <div class="section-head"><h2>Order of operations</h2>${listen('Read aloud', 'math33-intro')}</div>
      <ol><li>Start inside parentheses and brackets, working from the innermost group out.</li>
      <li>Evaluate exponents.</li><li>Multiply and divide from left to right.</li>
      <li>Add and subtract from left to right.</li></ol>
      <h3>Worked example</h3><p>20 − 2 × (3 + 1)² ÷ 4</p>
      <ol><li>Inside the parentheses, 3 + 1 = 4.</li><li>Square 4 to get 16.</li>
      <li>Multiply 2 × 16, then divide 32 by 4 to get 8.</li><li>Subtract 8 from 20. The answer is 12.</li></ol>
      <p>When typing an expression, you can use <kbd>*</kbd> for multiplication, <kbd>/</kbd> for division, and <kbd>^</kbd> for a power.</p>
    </section>
    ${groups.map(group => `<section class="panel"><h2>${group.title}</h2><p>${group.directions}</p>
      <div class="practice-list">${group.problems.map(problem => problemCard(problem, listen)).join('')}</div></section>`).join('')}
    <section class="panel assignment-export"><h2>Export your assignment</h2>
      <p data-math-progress role="status"></p><p data-math-save>Your answers save in this browser as you type.</p>
      <p>Save or print all prompts and responses together.</p>
      <div class="choices"><button type="button" class="button" data-print-math>Print / Save as PDF</button>
      <button type="button" class="listen" data-download-math>Download text</button></div>
      <p class="assignment-credit">Adapted from Savvas, 3-3 Additional Practice, pages 31–32.</p>
    </section></div><article class="assignment-paper"></article>`;
}

function expectedValues(problem) {
  return (problem.steps && stepValues(problem.steps)) || problem.matches?.map(match => match[1]) || [problem.answer];
}

function numeric(text) {
  const number = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/;
  if (number.test(text)) return Number(text);
  const [numerator, denominator, extra] = text.split('/').map(part => part.trim());
  return extra === undefined && number.test(numerator) && denominator && number.test(denominator)
    ? Number(numerator) / Number(denominator) : NaN;
}

export function setup(main) {
  const screen = main.querySelector('.assignment-screen');
  const paper = main.querySelector('.assignment-paper');
  const progress = screen.querySelector('[data-math-progress]');
  screen.querySelectorAll('[data-math-draft]').forEach(field => { field.value = draft[field.dataset.mathDraft] || ''; });

  function update() {
    progress.textContent = count() + ' of ' + problems.length + ' problems answered';
  }

  function renderPaper() {
    paper.innerHTML = `<h1>${title}</h1>${groups.map(group => `<section><h2>${group.title}</h2><p>${group.directions}</p>
      ${group.problems.map(problem => `<section class="math-paper-problem" data-paper-problem="${problem.n}">
        <h3>Problem ${problem.n}</h3><p>${problem.prompt}</p>
        ${problem.target === undefined ? '' : `<p>Add grouping symbols to make the expression equal ${problem.target}.</p>`}
        ${problem.lines?.map(line => `<p>${line}</p>`).join('') || ''}${problem.diagram ? diagram : ''}
        ${problem.matches ? `<p>Choices: ${problem.options.join(', ')}</p>` : ''}
        <p class="paper-answer"></p></section>`).join('')}</section>`).join('')}`;
    for (const problem of problems) {
      const replies = keys(problem).map(key => valueOf(key) || blank);
      let field = 0;
      const answer = problem.steps ? problem.steps.map(row => row.map(part => typeof part === 'string' ? part : replies[field++]).join('')).join('\n')
        : problem.matches ? problem.matches.map(([expression], i) => expression + ' = ' + replies[i]).join('\n')
        : 'Answer: ' + replies[0];
      paper.querySelector(`[data-paper-problem="${problem.n}"] .paper-answer`).textContent = answer;
    }
  }

  screen.addEventListener('input', event => {
    const key = event.target.dataset.mathDraft;
    if (!key) return;
    draft[key] = event.target.value;
    try {
      localStorage.setItem(draftKey, JSON.stringify(draft));
    } catch {
      screen.querySelector('[data-math-save]').textContent = 'This browser could not save your draft. Export your work before leaving.';
    }
    const feedback = event.target.closest('[data-problem]').querySelector('.feedback');
    if (feedback) feedback.textContent = '';
    update();
  });
  window.onbeforeprint = renderPaper;
  screen.addEventListener('click', event => {
    if (event.target.closest('[data-check-math]')) {
      const card = event.target.closest('[data-problem]');
      const problem = problems.find(item => item.n === Number(card.dataset.problem));
      const values = keys(problem).map(valueOf);
      const expected = expectedValues(problem);
      const correct = values.filter((value, index) => Math.abs(numeric(value) - expected[index]) < 1e-9).length;
      card.querySelector('.feedback').textContent = correct === values.length ? 'Nice work! Every value checks out.'
        : 'You have ' + correct + ' of ' + values.length + ' values correct. Use the hint and try again.';
    }
    if (event.target.closest('[data-print-math]')) {
      renderPaper();
      window.print();
    }
    if (event.target.closest('[data-download-math]')) {
      renderPaper();
      const parts = [...paper.querySelectorAll('h1, h2, h3, p')].map(item => item.textContent);
      const url = URL.createObjectURL(new Blob([parts.join('\n\n') + '\n'], { type: 'text/plain;charset=utf-8' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'numerical-expressions-3-3.txt';
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  });
  renderPaper();
  update();
}

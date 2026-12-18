/* Shared Learning Center narration. No account, network request, or student data storage. */
(() => {
  'use strict';
  const synth = window.speechSynthesis;
  const available = Boolean(synth && window.SpeechSynthesisUtterance);
  const key = 'learning-center-narration-v1';
  let prefs = { rate: 0.9, voice: '' };
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved && typeof saved === 'object') {
      const rate = Number(saved.rate);
      if (Number.isFinite(rate) && rate >= 0.5 && rate <= 1.5) prefs.rate = rate;
      if (typeof saved.voice === 'string') prefs.voice = saved.voice;
    }
  } catch {}
  function save() { try { localStorage.setItem(key, JSON.stringify(prefs)); } catch {} }
  let state = 'idle', status = available ? 'Choose a Read aloud button.' : 'Read aloud is unavailable in this browser.';
  let last = null, active = null, currentVoice = null, generation = 0, chunks = [], chunkIndex = 0;
  const english = v => /^en[-_]US$/i.test(v.lang);
  const voiceId = v => v.voiceURI || v.name;
  const voices = () => available ? synth.getVoices() : [];
  function rank(v) {
    const name = v.name.toLowerCase();
    // Prefer high-quality local US voices when available; deterministic tie-break below.
    return (v.localService ? 100 : 0) + (/enhanced|premium|natural|neural/.test(name) ? 40 : 0)
      + (/samantha|ava|allison|jenny|aria|google us english|zira/.test(name) ? 10 : 0)
      + (v.default ? 1 : 0);
  }
  function ordered(list) { return list.slice().sort((a,b) => rank(b)-rank(a) || a.name.localeCompare(b.name) || voiceId(a).localeCompare(voiceId(b))); }
  function chooseVoice(lang) {
    const list = voices();
    if (/^es/i.test(lang)) {
      return ordered(list.filter(v => v.lang.toLowerCase() === lang.toLowerCase()))[0]
        || ordered(list.filter(v => /^es/i.test(v.lang)))[0];
    }
    const us = ordered(list.filter(english));
    return us.find(v => voiceId(v) === prefs.voice) || us[0];
  }
  function update() {
    document.querySelectorAll('[data-narration-controls]').forEach(panel => {
      const select = panel.querySelector('[data-narration-voice]');
      if (select) {
        const us = ordered(voices().filter(english));
        const ids = JSON.stringify(us.map(v => [voiceId(v),v.name]));
        if (select.dataset.options !== ids) {
          select.replaceChildren(new Option('Automatic (US English)', ''));
          us.forEach(v => select.add(new Option(v.name, voiceId(v))));
          select.dataset.options = ids;
        }
        select.value = us.some(v => voiceId(v) === prefs.voice) ? prefs.voice : '';
        select.disabled = !available || !us.length;
      }
      const rate = panel.querySelector('[data-narration-rate]');
      if (rate) { rate.value = String(prefs.rate); rate.disabled = !available; }
      panel.querySelector('[data-narration-speed-label]').textContent = prefs.rate.toFixed(1) + '×';
      panel.querySelector('[data-narration-status]').textContent = status;
      const pause = panel.querySelector('[data-narration-pause]');
      pause.textContent = state === 'paused' ? 'Resume' : 'Pause';
      pause.disabled = !available || !['playing','paused'].includes(state);
      panel.querySelector('[data-narration-stop]').disabled = !available || state === 'idle';
      panel.querySelector('[data-narration-restart]').disabled = !available || !last;
    });
  }
  function stop(message = 'Audio stopped.', clear = false) {
    generation++;
    active = null;
    if (available) synth.cancel();
    if (clear) last = null;
    state = 'idle';
    status = available ? message : 'Read aloud is unavailable in this browser.';
    update();
  }
  function normalize(text, lang) {
    if (/^es/i.test(lang)) return text.trim();
    return text.replace(/m\/s²/g,' meters per second squared ').replace(/m\/s\b/g,' meters per second ')
      .replace(/\bkg\b/g,' kilograms ').replace(/(\d)\s*N\b/g,'$1 newtons')
      .replace(/×/g,' times ').replace(/÷/g,' divided by ').replace(/−/g,' minus ')
      .replace(/=/g,' equals ').replace(/²/g,' squared ').replace(/³/g,' cubed ')
      .replace(/¼/g,' one quarter ').replace(/⅖/g,' two fifths ').replace(/\s+/g,' ').trim();
  }
  function split(text) {
    const parts = text.match(/\S+(?:\s+|$)/g) || [];
    const result = []; let part = '';
    for (const word of parts) {
      if (part && part.length + word.length > 150) { result.push(part.trim()); part = ''; }
      part += word;
    }
    if (part.trim()) result.push(part.trim());
    return result;
  }
  function next(token) {
    if (token !== generation || state !== 'playing') return;
    if (chunkIndex >= chunks.length) { active = null; state = 'idle'; status = 'Reading finished.'; update(); return; }
    const u = new window.SpeechSynthesisUtterance(chunks[chunkIndex]);
    u.lang = last.lang; u.rate = prefs.rate; u.pitch = 1;
    if (currentVoice) u.voice = currentVoice;
    active = u;
    u.onend = () => { if (token !== generation || active !== u) return; active = null; chunkIndex++; next(token); };
    u.onerror = () => { if (token !== generation || active !== u) return; active = null; state = 'idle'; status = 'Audio could not play. Check your device voice settings and try again.'; update(); };
    try { synth.speak(u); } catch { u.onerror(); }
  }
  function speak(text, lang = 'en-US') {
    if (!available) { stop(); return; }
    const clean = normalize(String(text || ''), lang);
    if (!clean) return;
    stop('Preparing audio…');
    last = { text: clean, lang }; currentVoice = chooseVoice(lang);
    if (!/^es/i.test(lang) && currentVoice && !prefs.voice) { prefs.voice = voiceId(currentVoice); save(); }
    chunks = split(clean); chunkIndex = 0;
    // Some browsers remain paused after cancellation.
    if (synth.paused) synth.resume();
    state = 'playing'; status = 'Reading aloud.'; update(); next(generation);
  }
  function restart() { if (last) speak(last.text, last.lang); }
  function togglePause() {
    if (!available) return;
    if (state === 'playing') { state = 'paused'; synth.pause(); status = 'Paused.'; }
    else if (state === 'paused') { state = 'playing'; status = 'Reading aloud.'; synth.resume(); if (!active) next(generation); }
    update();
  }
  function controlsHTML() {
    return '<div class="audio-settings narration-controls" data-narration-controls>'
      + '<label>Reading voice <select data-narration-voice></select></label>'
      + '<label>Speed <input data-narration-rate type="range" min="0.5" max="1.5" step="0.1" value="0.9"> <output data-narration-speed-label>0.9×</output></label>'
      + '<div class="narration-actions"><button type="button" class="listen" data-narration-pause disabled>Pause</button>'
      + '<button type="button" class="listen" data-narration-restart disabled>Restart</button>'
      + '<button type="button" class="listen" data-narration-stop disabled>Stop</button></div>'
      + '<span class="narration-status" data-narration-status role="status" aria-live="polite"></span></div>';
  }
  function mount() {
    document.querySelectorAll('[data-narration-mount]').forEach(el => {
      if (!el.querySelector('[data-narration-controls]')) el.innerHTML = controlsHTML();
    });
    update();
  }
  document.addEventListener('change', e => {
    if (e.target.matches('[data-narration-voice]')) { prefs.voice = e.target.value; save(); if (state !== 'idle') restart(); update(); }
    if (e.target.matches('[data-narration-rate]')) { prefs.rate = Number(e.target.value); save(); if (state !== 'idle') restart(); update(); }
  });
  document.addEventListener('input', e => {
    if (e.target.matches('[data-narration-rate]')) e.target.closest('[data-narration-controls]').querySelector('[data-narration-speed-label]').textContent = Number(e.target.value).toFixed(1) + '×';
  });
  document.addEventListener('click', e => {
    const target = e.target.closest('button'); if (!target) return;
    if (target.matches('[data-narration-pause]')) togglePause();
    if (target.matches('[data-narration-stop]')) stop();
    if (target.matches('[data-narration-restart]')) restart();
  });
  if (available) synth.addEventListener?.('voiceschanged', update);
  window.addEventListener('pagehide', () => stop('Audio stopped.', true));
  window.addEventListener('hashchange', () => stop('Choose a Read aloud button.', true));
  window.LearningNarrator = Object.freeze({ speak, stop, controlsHTML, mount, restart, togglePause });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
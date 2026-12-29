/* GETAWAY FORM TEMPLATE. Shared by every getaway form. Do not edit this for one trip.
   Each trip's page holds its own words, photos, questions and Formspree form ID in window.GETAWAY_FORM.
   Step 1 (referral first, then the traveler) lives here, so every form asks it the same way. */
(() => {
  const C = window.GETAWAY_FORM, main = document.getElementById('getaway');
  const esc = v => String(v ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  // *word* becomes the one gold italic keyword in a headline
  const head = v => esc(v).replace(/\*(.+?)\*/, '<em class="key">$1</em>');
  const star = '&nbsp;<span class="req">*</span>';
  const paras = (list, cls) => (list || []).map(p => `<p${cls ? ` class="${cls}"` : ''}>${esc(p)}</p>`).join('');

  /* ---------- QUESTIONS EVERY FORM SHARES ---------- */
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const stepOne = `
    <div class="field referral-box">
      <label class="q" for="referredBy">Did someone share this with you?</label>
      <span class="hint">Referrals mean the world to me. 💛 Add their name so I can thank them.</span>
      <input type="text" id="referredBy" name="Referred By" autocomplete="off" data-lpignore="true" data-1p-ignore>
      <div id="refContactWrap" hidden>
        <label class="q" for="referrerContact" style="margin-top:14px">Their phone or email</label>
        <span class="hint">Optional. So I can reach out and thank them personally.</span>
        <input type="text" id="referrerContact" name="Referrer Contact" autocomplete="off" data-lpignore="true" data-1p-ignore>
      </div>
    </div>
    <div class="divider" role="presentation"><span>Now, about you</span></div>
    <div class="row">
      ${input('First Name', 'First name', 'firstName', 'text', 'given-name', 'Please add your first name.')}
      ${input('Last Name', 'Last name', 'lastName', 'text', 'family-name', 'Please add your last name.')}
    </div>
    ${C.nameHint ? `<p class="hint" style="margin-top:-12px;margin-bottom:22px">${esc(C.nameHint)}</p>` : ''}
    ${input('Email', 'Best email', 'email', 'email', 'email', 'Please add a valid email.')}
    ${C.phoneOptional ? input('Phone', 'Best phone number', 'phone', 'tel', 'tel', 'Please add a phone number, or choose Email me below.', 'Optional, unless you’d like a text or call.') : input('Phone', 'Best phone number', 'phone', 'tel', 'tel', 'Please add your phone number.')}
    ${question({ name: 'Follow-Up Method', ask: 'How should I follow up?', required: true, pick: 'one', options: [['Text', 'Text me'], ['Call', 'Call me'], ['Email', 'Email me']] })}
    <div class="field"><span class="q">Your birthday</span>
      <span class="hint">Optional. Month and day only… I just like to celebrate my travelers. 🎂</span>
      <div class="row">
        <select name="birthday_month" aria-label="Birthday month"><option value="">Month</option>${months.map(m => `<option>${m}</option>`).join('')}</select>
        <select name="birthday_day" aria-label="Birthday day"><option value="">Day</option>${Array.from({ length: 31 }, (_, i) => `<option>${i + 1}</option>`).join('')}</select>
      </div>
    </div>
    ${question({ name: 'Age Range', ask: 'Age range', hint: 'Optional. Helps me plan the right kind of experience.', pick: 'list', options: ['Under 50', '50 to 59', '60 to 69', '70 and up', 'Prefer not to say'] })}`;

  function input(name, ask, id, type, auto, err, optional) {
    return `<div class="field" data-required="${!optional}"${type === 'email' ? ' data-type="email"' : ''}><label class="q" for="${id}">${ask}${optional ? '' : star}</label>${optional ? `<span class="hint">${optional}</span>` : ''}<input type="${type}" id="${id}" name="${name}" autocomplete="${auto}"><span class="err">${err}</span></div>`;
  }

  /* One question. pick: 'one' (choose one), 'many' (choose all), 'list' (dropdown), 'text' (one line), 'box' (paragraph).
     showIf: ['Question name', 'Answer', ...] shows it only after one of those answers. */
  function question(q, i) {
    const id = 'q-' + q.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + (i ?? '');
    const opts = (q.options || []).map(o => Array.isArray(o) ? o : [o, o]);
    const need = q.required ? star : '', hint = q.hint ? `<span class="hint">${esc(q.hint)}</span>` : '';
    const err = `<span class="err">${esc(q.error || (q.pick === 'many' ? 'Please choose at least one.' : 'Please choose one.'))}</span>`;
    const attrs = `class="field${q.showIf ? ' hidden' : ''}" data-q="${esc(q.name)}"${q.required ? ' data-required="true"' : ''}${q.showIf ? ` data-show="${esc(JSON.stringify(q.showIf))}"` : ''}`;
    if (q.pick === 'one' || q.pick === 'many') {
      const type = q.pick === 'one' ? 'radio' : 'checkbox';
      return `<div ${attrs} data-group role="group" aria-labelledby="${id}"><span class="q" id="${id}">${esc(q.ask)}${need}</span>${hint}<div class="choices">${opts.map(([v, l]) => `<label class="choice"><input type="${type}" name="${esc(q.name)}" value="${esc(v)}">${esc(l)}</label>`).join('')}</div>${q.after ? `<p class="disclaimer">${esc(q.after)}</p>` : ''}${q.other ? `<label class="q" for="${id}-other" style="margin-top:16px">${esc(q.other.ask)}</label><span class="hint">${esc(q.other.hint)}</span><input type="text" id="${id}-other" name="${esc(q.other.name)}" data-other>` : ''}${err}</div>`;
    }
    const field = q.pick === 'list' ? `<select id="${id}" name="${esc(q.name)}"><option value="">Choose one</option>${opts.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join('')}</select>`
      : q.pick === 'box' ? `<textarea id="${id}" name="${esc(q.name)}"></textarea>` : `<input type="text" id="${id}" name="${esc(q.name)}">`;
    return `<div ${attrs}><label class="q" for="${id}">${esc(q.ask)}${need}</label>${hint}${field}${err}</div>`;
  }

  /* Permission to contact is its own checkbox, never pre-checked, and says exactly what they'll get. */
  const contact = `<div class="field" data-required="${!!C.contact.required}" data-group><span class="q" style="margin-top:8px">${esc(C.contact.ask)}</span><label class="choice consent"><input type="checkbox" name="Contact Consent" value="Yes"><span>${esc(C.contact.text)}${C.contact.required ? star : ''}</span></label><span class="hint" style="margin:10px 0 0">${esc(C.contact.note)}</span><span class="err">Please check this box so I can send you updates.</span></div>`;

  /* ---------- THE PAGE ---------- */
  const step = (n, title, body, last) => `<div class="step${n === 1 ? ' active' : ''}" data-step="${n}"><span class="step-label">Step ${n} of 3</span>${title ? `<h3 class="step-title">${esc(title)}</h3>` : ''}${body}<div class="nav">${n > 1 ? '<button type="button" class="btn btn-ghost prev">Back</button>' : ''}${last ? `<button type="submit" class="btn">${esc(C.button)}</button>` : '<button type="button" class="btn next">Continue</button>'}</div></div>`;
  main.innerHTML = `
  <section class="hero" style="padding-bottom:72px">
    <div class="slides">${C.photos.map(([src, alt, pos], i) => `<div class="slide${i ? '' : ' on'}" role="img" aria-label="${esc(alt)}" style="background-image:url(${esc(src)})${pos ? `;background-position:${esc(pos)}` : ''}"></div>`).join('')}</div>
    <div class="shade"></div>
    <div class="wrap">
      <h1>${head(C.title)}</h1>
      <p class="brandline">Hosted by Elite Tripps®</p>
      <p class="tagline">${esc(C.tagline)}</p>
      ${paras([].concat(C.lede), 'lede')}
      ${C.facts ? `<dl class="facts">${C.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
      <a class="btn" href="#interest-form">${esc(C.heroButton)}</a>
    </div>
  </section>
  ${C.why ? `<section class="why"><div class="wrap"><h2>${head(C.why.title)}</h2>${paras(C.why.text)}<p class="sig">Sabrina 💛</p></div></section>` : ''}
  <section class="form-section" id="interest-form"><div class="wrap">
    <h2>${head(C.formTitle)}</h2><p class="intro">${esc(C.formIntro)}</p>
    <div class="form-card">
      <form id="getawayForm" novalidate>
        <input type="text" name="_gotcha" style="display:none" tabindex="-1" autocomplete="off">
        <div class="progress" aria-hidden="true"><div class="seg active"></div><div class="seg"></div><div class="seg"></div></div>
        ${step(1, '', stepOne)}
        ${step(2, C.stepTwoTitle, C.stepTwo.map(question).join(''))}
        ${step(3, 'Almost done', C.stepThree.map(question).join('') + `<div class="field" data-required="true" data-group><label class="choice consent"><input type="checkbox" name="Consent" value="Yes"><span>${esc(C.consent)}${star}</span></label><span class="err">Please check this box to continue.</span></div>${contact}${C.finePrint ? `<p class="air-note">${esc(C.finePrint)}</p>` : ''}<p class="fail" role="alert" hidden>That didn’t send. Your answers are still here, so please try again. Or email me at SabrinaNicholsJohnson@gmail.com.</p>`, true)}
      </form>
      <div class="thanks" id="thanks" role="status" tabindex="-1"><h3>${head(C.thanks.title)}</h3>${paras(C.thanks.text)}${(C.thanks.ifPicked || []).map(([q, picks, text]) => `<p data-q="${esc(q)}" data-picks="${esc(JSON.stringify(picks))}" hidden>${esc(text)}</p>`).join('')}<p>Sabrina 💛</p>
        <div class="share-inline"><p class="share-ask">${esc(C.share.ask)}</p><div class="share-btns"></div><p class="copied" role="status"></p></div></div>
    </div></div></section>
  <section class="refer"><div class="wrap"><h2>${head(C.share.title)}</h2>${paras(C.share.text, 'intro')}<div class="share-btns"></div><p class="copied" role="status"></p></div></section>`;

  /* ---------- HOW IT WORKS ---------- */
  const form = document.getElementById('getawayForm'), $ = id => document.getElementById(id);
  const steps = [...form.querySelectorAll('.step')], segs = [...form.querySelectorAll('.seg')];
  let current = 1, busy = false;
  const picked = name => [...form.elements].filter(i => i.name === name && (i.type === 'radio' || i.type === 'checkbox' ? i.checked : i.value)).map(i => i.value);

  $('referredBy').addEventListener('input', () => { const has = !!$('referredBy').value.trim(); $('refContactWrap').hidden = !has; if (!has) $('referrerContact').value = ''; });

  function reveal() {
    form.querySelectorAll('[data-show]').forEach(f => {
      const [name, ...answers] = JSON.parse(f.dataset.show), on = picked(name).some(v => answers.includes(v));
      f.classList.toggle('hidden', !on);
      if (!on) { f.classList.remove('invalid'); f.querySelectorAll('input,select,textarea').forEach(i => { if (i.type === 'radio' || i.type === 'checkbox') i.checked = false; else i.value = ''; }); }
    });
  }
  const wantsPhone = () => picked('Follow-Up Method').some(v => v !== 'Email');
  function valid(f) {
    if (C.phoneOptional && f.contains($('phone'))) return !!$('phone').value.trim() || !wantsPhone();
    if (f.classList.contains('hidden') || f.dataset.required !== 'true') return true;
    if ('group' in f.dataset) { const o = f.querySelector('[data-other]'); return !!f.querySelector('input:checked') || !!(o && o.value.trim()); }
    const v = f.querySelector('input,select,textarea').value.trim();
    return !!v && (f.dataset.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
  }
  function check(n) {
    const bad = [...steps[n - 1].querySelectorAll('.field')].filter(f => { const ok = valid(f); f.classList.toggle('invalid', !ok); return !ok; });
    if (bad[0]) { bad[0].scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => bad[0].querySelector('input,select,textarea').focus({ preventScroll: true }), 300); }
    return !bad.length;
  }
  const fix = e => { const f = e.target.closest('.field'); if (f && f.classList.contains('invalid') && valid(f)) f.classList.remove('invalid'); };
  form.addEventListener('input', fix);
  form.addEventListener('change', e => { reveal(); if (e.target.name === 'Follow-Up Method') { const p = $('phone').closest('.field'); if (valid(p)) p.classList.remove('invalid'); } if (e.target.name === 'Traveling With' && e.target.value === 'Solo') { const p = form.elements['Party Size']; if (p && !p.value) p.value = '1'; } fix(e); });
  function show(n) { current = n; steps.forEach((s, i) => s.classList.toggle('active', i === n - 1)); segs.forEach((s, i) => s.classList.toggle('active', i < n)); $('interest-form').scrollIntoView({ behavior: 'smooth' }); }
  form.addEventListener('click', e => { if (e.target.matches('.next') && check(current)) show(current + 1); if (e.target.matches('.prev')) show(current - 1); });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (busy) return;
    if (current < 3) { if (check(current)) show(current + 1); return; }
    if (!check(3)) return;
    const btn = form.querySelector('[type=submit]'), fail = form.querySelector('.fail');
    busy = true; btn.disabled = true; btn.textContent = 'Sending...'; fail.hidden = true;
    // Clear a referral that is really the traveler's own details (autofill does this)
    const norm = v => v.toLowerCase().replace(/\s+/g, ' ').trim(), digits = v => v.replace(/\D/g, '').slice(-10), val = id => $(id).value;
    const self = norm(val('referredBy')) === norm(val('firstName') + ' ' + val('lastName'));
    const rc = val('referrerContact'), sameContact = rc && (norm(rc) === norm(val('email')) || (digits(rc).length >= 7 && digits(rc) === digits(val('phone'))));
    // One line per question, using the question's name. Each name matches a column in Airtable.
    const raw = new FormData(form), data = new FormData();
    data.set('Getaway', C.getaway);
    // Where they came from. Add ?source=Facebook to a shared link and it's recorded; plain links say Website.
    data.set('Source', (new URLSearchParams(location.search).get('source') || 'Website').replace(/[^\w .&'-]/g, '').trim().slice(0, 40) || 'Website');
    for (const k of new Set(raw.keys())) { const v = raw.getAll(k).map(x => x.trim()).filter(Boolean).join(', '); if (v || k === '_gotcha') data.set(k, v); }
    if (self) data.delete('Referred By');
    if (self || sameContact) data.delete('Referrer Contact');
    const bday = [raw.get('birthday_month'), raw.get('birthday_day')].filter(Boolean).join(' ');
    data.delete('birthday_month'); data.delete('birthday_day'); if (bday) data.set('Birthday', bday);
    data.set('_subject', C.emailSubject); data.set('_replyto', val('email').trim());
    try {
      if (!C.formId && !window.PREVIEW) throw new Error('This form is not connected yet');
      const r = await fetch('https://formspree.io/f/' + C.formId, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error('Not sent');
      document.querySelectorAll('#thanks [data-picks]').forEach(p => { p.hidden = !picked(p.dataset.q).some(v => JSON.parse(p.dataset.picks).includes(v)); });
      form.style.display = 'none'; $('thanks').classList.add('active'); document.querySelector('.refer').style.display = 'none';
      $('interest-form').scrollIntoView({ behavior: 'smooth' }); $('thanks').focus({ preventScroll: true });
    } catch (err) { fail.hidden = false; }
    busy = false; btn.disabled = false; btn.textContent = C.button;
  });

  const slides = [...document.querySelectorAll('.slide')];
  if (slides.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) { let i = 0; setInterval(() => { slides[i].classList.remove('on'); i = (i + 1) % slides.length; slides[i].classList.add('on'); }, 6000); }

  const url = location.href.split(/[?#]/)[0] + '?source=Shared%20by%20a%20traveler', msg = C.share.message;
  document.querySelectorAll('.share-btns').forEach(box => {
    const add = (label, fn, ghost) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn' + (ghost ? ' btn-ghost' : ''); b.textContent = label; b.onclick = fn; box.append(b); };
    const note = t => { box.parentElement.querySelector('.copied').textContent = t; };
    if (navigator.share) add('Share this page', () => navigator.share({ title: document.title, text: msg, url }).catch(() => {}));
    add('Copy the link', () => navigator.clipboard.writeText(url).then(() => note('Link copied. Now send it to your people. 💛')).catch(() => note('Copy this link: ' + url)), !!navigator.share);
    add('Text it', () => { location.href = 'sms:?&body=' + encodeURIComponent(msg + ' ' + url); }, true);
    add('Email it', () => { location.href = 'mailto:?subject=' + encodeURIComponent(C.share.emailSubject) + '&body=' + encodeURIComponent(msg + '\n\n' + url); }, true);
  });
})();

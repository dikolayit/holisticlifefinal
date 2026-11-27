// Окна (dialog), демо-формы и спокойное появление блоков. Без перехвата прокрутки.
document.querySelectorAll('[data-dialog]').forEach(b => b.addEventListener('click', () => document.getElementById(b.dataset.dialog)?.showModal()));
document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));
const sessionForm = document.querySelector('[data-preview-form="session"]');
if (sessionForm) {
  const { day, time } = sessionForm.elements;
  const demoTimes = { Tuesday: ['10:00', '14:00'], Thursday: ['11:30', '16:00'] };
  day.addEventListener('change', () => {
    const o = demoTimes[day.value] || [];
    time.replaceChildren(new Option(o.length ? 'Select a time' : 'Select a day first', ''));
    o.forEach(t => time.add(new Option(t)));
    time.disabled = o.length === 0;
  });
}
document.querySelectorAll('[data-preview-form]').forEach(form => {
  const result = form.querySelector('[role="status"]');
  form.addEventListener('input', () => { result.hidden = true; });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(form);
    result.textContent = form === sessionForm
      ? `Hello Olya, I’d like to enquire about ${f.get('service')} on ${f.get('day')} at ${f.get('time')} UK time. Is that available?`
      : 'Demo only. No message was sent.';
    result.hidden = false;
  });
});
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    io.unobserve(en.target); en.target.classList.remove('motion-pending'); en.target.classList.add('motion-revealed');
  }), { rootMargin: '0px 0px -28px 0px' });
  document.querySelectorAll('.intro, .card, .split > *, .event-card, .event-interest, .feedback-grid > *, .contact-grid > *, .details').forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('motion-pending'); io.observe(el);
  });
})();

// Session request: configurable calendar and time slots, followed by WhatsApp.
const booking = document.getElementById('booking-form');
if (booking) {
  const svc = booking.elements.service;
  const message = booking.elements.message;
  const date = booking.elements.date;
  const mind = document.getElementById('mindful-fields');
  const calendar = document.getElementById('booking-calendar');
  const slotsBox = booking.querySelector('[data-time-slots]');
  const note = booking.querySelector('[data-availability-note]');
  const submit = booking.querySelector('[type="submit"]');
  const result = booking.querySelector('[role="status"]');
  const schedule = JSON.parse(booking.dataset.availability);
  const engine = window.HolisticAvailability;
  const isQuestion = () => svc.selectedOptions[0]?.hasAttribute('data-question');
  date.min = engine.ukNow().date;
  function renderTimes() {
    const slots = engine.slots(schedule,date.value);
    slotsBox.replaceChildren();
    slots.forEach(slot => {
      const label = document.createElement('label');
      label.className = 'time-option';
      const input = document.createElement('input');
      input.type = 'radio'; input.name = 'time'; input.value = slot.time;
      input.disabled = !slot.available; input.required = slot.available;
      const text = document.createElement('span'); text.textContent = slot.time;
      label.append(input,text); slotsBox.append(label);
    });
    const any = slots.some(s => s.available);
    submit.disabled = !isQuestion() && !any;
    note.textContent = !date.value ? 'Select a date to see available times.' :
      any ? 'Choose a preferred time. Your appointment still needs our confirmation.' :
      'No available times on this date. Choose another day or select “Not sure yet — I have a question”.';
  }
  function syncBooking() {
    const question = isQuestion();
    mind.hidden = !svc.selectedOptions[0]?.hasAttribute('data-mindful');
    calendar.hidden = question;
    date.required = !question;
    message.required = question;
    renderTimes();
    if (question) { submit.disabled = false; slotsBox.querySelectorAll('input').forEach(i => i.disabled = true); }
  }
  date.addEventListener('change',renderTimes);
  svc.addEventListener('change',syncBooking);
  document.querySelectorAll('[data-dialog="booking"]').forEach(button => button.addEventListener('click',() => {
    if (button.dataset.service) svc.value = button.dataset.service;
    date.min = engine.ukNow().date;
    syncBooking();
  }));
  booking.addEventListener('input',() => { result.hidden = true; });
  booking.addEventListener('submit',e => {
    e.preventDefault();
    const f = new FormData(booking), opt = svc.selectedOptions[0];
    let text;
    if (isQuestion()) {
      text = 'Hello Holistic Life, I am not sure which session to choose. '+String(f.get('message') || '').trim();
    } else {
      const chosen = engine.slots(schedule,date.value).find(s => s.time === f.get('time') && s.available);
      if (!chosen) { renderTimes(); result.textContent = 'Please choose an available date and time.'; result.hidden = false; return; }
      const mindful = opt.hasAttribute('data-mindful');
      const duration = mindful ? f.get('duration') : opt.dataset.duration;
      text = 'Hello Holistic Life, I would like to request '+f.get('service')+' ('+duration+'). Preferred date: '+date.value+' at '+f.get('time')+' UK time.';
      if (mindful) {
        text += ' Format: '+f.get('format')+'.';
        const interests = f.getAll('interest'); if (interests.length) text += ' Interests: '+interests.join(', ')+'.';
      }
      if (f.get('message')) text += ' '+f.get('message');
      text += ' I understand that this is a request and the appointment needs confirmation.';
    }
    const url = 'https://wa.me/'+booking.dataset.wa+'?text='+encodeURIComponent(text);
    const again = Object.assign(document.createElement('a'),{href:url,target:'_blank',rel:'noopener',textContent:'Open WhatsApp'});
    result.replaceChildren('Your message is ready. Press Send in WhatsApp to send it. ',again);
    result.hidden = false; window.open(url,'_blank','noopener');
  });
  syncBooking();
}

// Silent decorative background: no player or visible playback controls.
const homeSea = document.getElementById('home-sea');
if (homeSea) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const sync = () => {
    homeSea.autoplay = !reduce.matches && !document.hidden;
    if (homeSea.autoplay) homeSea.play().catch(() => {}); else homeSea.pause();
  };
  reduce.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
  sync();
}

// Continuous horizontal drift, swipe support, soft edge fade; no visible controls.
document.querySelectorAll('[data-media-carousel]').forEach(carousel => {
  const track = carousel.querySelector('[data-media-track]');
  const originals = [...track.children];
  if (originals.length < 2) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0, last = 0, position = 0, cycle = 0;
  let focus = false, visible = false;
  const clones = [];
  const addSet = () => originals.forEach(card => {
    const copy = card.cloneNode(true);
    copy.setAttribute('aria-hidden','true'); copy.setAttribute('inert','');
    copy.querySelectorAll('a,button,input,[tabindex]').forEach(el => el.setAttribute('tabindex','-1'));
    track.append(copy); clones.push(copy);
  });
  function layout() {
    clones.splice(0).forEach(c => c.remove());
    if (reduce.matches) { cycle = 0; sync(); return; }
    addSet();
    cycle = clones[0].offsetLeft - originals[0].offsetLeft;
    if (cycle <= 0) return;
    let sets = 1;
    while (track.scrollWidth < track.clientWidth + cycle + 2 && sets++ < 8) addSet();
    position = track.scrollLeft % cycle;
    track.scrollLeft = position; sync();
  }
  const canMove = () => cycle > 0 && !reduce.matches && !document.hidden && visible && !focus;
  const stop = () => { cancelAnimationFrame(frame); frame = 0; last = 0; };
  const tick = now => {
    frame = 0;
    if (!canMove()) { last = 0; return; }
    const dt = last ? Math.min(now-last,50) : 0; last = now;
    position = (position + dt * 0.028) % cycle;
    track.scrollLeft = position;
    frame = requestAnimationFrame(tick);
  };
  function sync() {
    if (canMove()) { if (!frame) { position = cycle ? track.scrollLeft % cycle : 0; frame = requestAnimationFrame(tick); } }
    else stop();
  }
  carousel.addEventListener('focusin',e => { focus = e.target.matches(':focus-visible'); sync(); });
  carousel.addEventListener('focusout',e => { if (!carousel.contains(e.relatedTarget)) { focus = false; sync(); } });
  reduce.addEventListener('change',layout);
  document.addEventListener('visibilitychange',sync);
  new ResizeObserver(layout).observe(track);
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync(); }).observe(carousel);
  layout();
});

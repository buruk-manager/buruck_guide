/* 화면 렌더링 및 동작. 운영 정보는 data.js에서 수정하세요. */
(() => {
  'use strict';
  const data = window.SITE_DATA;
  if (!data) return;
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const escape = (value) => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const money = (amount) => Number(amount).toLocaleString('ko-KR', {maximumFractionDigits: 6});
  const tel = data.contact.phone.replace(/[^\d+]/g, '');
  const button = (label, href) => `<a class="btn outline" href="${escape(href)}">${escape(label)}</a>`;
  const price = ({period, amount}) => `
    <div class="price">
      <div class="period">${escape(period)}</div>
      <div class="amount">${money(amount)}<small>만원</small></div>
      <div class="vat">VAT ${escape(data.vatRate)}% 별도</div>
      <div class="total">VAT 포함 ${money(amount * (100 + Number(data.vatRate)) / 100)}만원</div>
    </div>`;
  $('#vip-courses').innerHTML = data.vip.map(item => `
    <article class="card vip">
      <div class="label">${escape(item.label)}</div><h3>${escape(item.name)}</h3>
      <p>${escape(item.description)}</p>${item.prices.map(price).join('')}
      <div class="note">${item.conditionLines.map(escape).join('<br>')}</div>
      ${button(item.button,item.joinLink)}
    </article>`).join('');
  $('#youtube-courses').innerHTML = data.youtube.map(item => `
    <article class="card"><div class="label">${escape(item.label)}</div>
      <h3>${escape(item.name)}</h3><p>${escape(item.description)}</p>
      <p class="condition">${escape(item.monthlyFee || data.youtubeMonthlyFee)}</p>
      ${button(item.button,item.joinLink)}
    </article>`).join('');
  $$('[data-vip-condition]').forEach(el => {
    const item = data.vip.find(item => item.id === el.dataset.vipCondition);
    if (item) el.textContent = item.conditionLines[0] || '';
  });
  $$('[data-education-link]').forEach(el => el.href = data.educationUrl);
  $('#broadcast-schedule').innerHTML = data.schedule.map(item => `
    <article class="card"><div class="label">${escape(item.label)}</div>
      <div class="schedule"><div class="day">${item.days.map(escape).join('<br>')}</div>
        <div><h3>${escape(item.title)}</h3><div class="time">${escape(item.time)}</div><p>${escape(item.description)}</p></div>
      </div>${item.note ? `<div class="note">${escape(item.note)}</div>` : ''}
    </article>`).join('');
  $$('[data-phone-link]').forEach(el => el.href = 'tel:' + tel);
  $$('[data-phone-text]').forEach(el => el.textContent = data.contact.phone);
  $$('[data-contact-hours]').forEach(el => el.textContent = data.contact.hours);
  const tokens = {phone: data.contact.phone, tel, hours: data.contact.hours};
  // FAQ HTML is supplied by the site owner in data.js; no visitor input is inserted as HTML.
  $('#questions').innerHTML = data.faq.map(item => `
    <details data-cat="${escape(item.category)}" data-keywords="${escape(item.keywords || '')}">
      <summary>${escape(item.question)}</summary>
      <div class="answer">${item.answerHtml.replace(/\{\{(phone|tel|hours)\}\}/g, (_, key) => escape(tokens[key]))}</div>
    </details>`).join('');
  const purpose = $('#purpose'), result = $('#result');
  function updateFinder() {
    const item = Object.hasOwn(data.finder, purpose.value) ? data.finder[purpose.value] : null;
    result.hidden = !item;
    if (item) {
      $('#result-title').textContent = item.title;
      $('#result-text').textContent = item.description;
      $('#result-link').href = item.joinLink;
    }
  }
  purpose.addEventListener('change', updateFinder);
  updateFinder();
  const search = $('#search'), filters = $$('[data-filter]'), questions = $$('#questions details');
  let filter = 'all';
  const norm = text => text.toLowerCase().replace(/\s+/g, '');
  function apply() {
    const query = norm(search.value);
    let count = 0;
    questions.forEach(el => {
      const show = (filter === 'all' || filter === el.dataset.cat) && norm(el.textContent + ' ' + (el.dataset.keywords || '')).includes(query);
      el.hidden = !show;
      if (show) count++;
    });
    $('#empty').hidden = count !== 0;
  }
  search.addEventListener('input', apply);
  filters.forEach(button => button.addEventListener('click', () => {
    filter = button.dataset.filter;
    filters.forEach(el => el.setAttribute('aria-pressed', String(el === button)));
    apply();
  }));
  apply();
  const nav = $$('.nav a');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) nav.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
      });
    }, {rootMargin:'-15% 0px -65% 0px'});
    nav.forEach(a => { const el = $(a.getAttribute('href')); if (el) observer.observe(el); });
  }
})();

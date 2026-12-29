{
const $ = i => document.getElementById(i), WA = 'https://wa.me/917827926305';
let plan = new URLSearchParams(location.search).get('plan') || '';
const up = () => {
  if (!$('send')) return;
  if (plan) $('plan').value = plan;
  plan = '';
  const race = $('race').value.trim(), p = $('plan').value;
  const lines = ['Hi Biplab, I’d like to book a free 30-minute call.', 'Goal: ' + $('goal').value, race && 'Race or date: ' + race, 'Running now: ' + $('now').value, p !== 'Not sure yet' && 'Plan: ' + p].filter(Boolean);
  $('send').href = WA + '?text=' + encodeURIComponent(lines.join('\n'));
};
window.pickPlan = p => { plan = p; up(); };
if ($('f')) {
  $('f').addEventListener('input', up); $('f').addEventListener('change', up);
  $('f').addEventListener('submit', e => { e.preventDefault(); $('send').click(); }); up();
}
document.querySelectorAll('.menu a').forEach(a => a.addEventListener('click', () => a.closest('details').open = false));
}

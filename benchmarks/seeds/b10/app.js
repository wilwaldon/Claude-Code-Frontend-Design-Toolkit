// Day picker
const dayButton = document.getElementById('day-button');
const dayList = document.getElementById('day-list');

function setPicker(open) {
  dayButton.setAttribute('aria-expanded', String(open));
  dayList.hidden = !open;
}
dayButton.addEventListener('click', () => setPicker(dayList.hidden));
dayList.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li) return;
  dayList.querySelectorAll('li').forEach((el) => { el.classList.remove('is-selected'); el.removeAttribute('aria-selected'); });
  li.classList.add('is-selected');
  li.setAttribute('aria-selected', 'true');
  dayButton.textContent = `Collect: ${li.textContent}`;
  setPicker(false);
});

// Basket dialog
const basket = document.getElementById('basket');
const openButton = document.getElementById('basket-open');
const closeButton = document.getElementById('basket-close');

openButton.addEventListener('click', () => { basket.hidden = false; closeButton.focus(); });
closeButton.addEventListener('click', () => { basket.hidden = true; openButton.focus(); });
basket.addEventListener('click', (e) => { if (e.target === basket) { basket.hidden = true; openButton.focus(); } });

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (!basket.hidden) { basket.hidden = true; openButton.focus(); }
  else if (!dayList.hidden) { setPicker(false); dayButton.focus(); }
});

// Add buttons
document.querySelectorAll('.add').forEach((b) => b.addEventListener('click', () => {
  const count = document.getElementById('basket-count');
  count.textContent = String(Number(count.textContent) + 1);
}));

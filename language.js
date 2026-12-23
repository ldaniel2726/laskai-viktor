const requested = new URLSearchParams(location.search).get('lang');
let locale = requested === 'en' || requested === 'hu' ? requested : null;
try {
  if (locale) localStorage.setItem('viktor.language', locale);
  else locale = localStorage.getItem('viktor.language');
} catch { /* The query parameter also works with storage disabled. */ }

const english = locale === 'en';
document.documentElement.lang = english ? 'en' : 'hu';

document.addEventListener('DOMContentLoaded', () => {
  const find = selector => document.querySelector(selector);
  const language = find('#language');
  const other = english ? 'hu' : 'en';
  language.lang = other;
  language.textContent = other.toUpperCase();
  language.setAttribute('aria-label', english ? 'Magyar' : 'English');
  function updateLink() {
    const url = new URL(location.href);
    url.searchParams.set('lang', other);
    language.href = url.href;
  }
  updateLink();
  window.addEventListener('hashchange', updateLink);

  const titles = english ? ['Videos', 'Photos', 'Biography', 'Contact']
    : ['Videók', 'Képek', 'Biográfia', 'Kapcsolat'];
  document.querySelectorAll('#menu a').forEach((link, index) => {
    link.textContent = titles[index];
    find(link.hash + ' h2').textContent = titles[index];
  });
  const videos = english ? ['Live set', 'Music videos', 'Vlogs'] : ['Élő szett', 'Videóklipek', 'Vlogok'];
  document.querySelectorAll('#videos .video').forEach((link, index) => {
    link.previousElementSibling.textContent = videos[index];
    if (english) link.textContent = '▶ Play on YouTube';
  });
  if (!english) return;

  document.title = 'Viktor Laskai · DJ and producer';
  find('meta[name=description]').content = 'Watch live sets and music videos, browse photos and contact Hungarian DJ and producer Viktor Laskai for bookings.';
  find('meta[property="og:title"]').content = document.title;
  find('meta[property="og:description"]').content = find('meta[name=description]').content;
  find('meta[property="og:locale"]').content = 'en_GB';
  find('h1').textContent = document.title;
  find('#toggle').textContent = '☰ Menu';
  for (const [selector, label] of Object.entries({
    '#menu': 'Main navigation', '#viewer': 'Photos', '[data-prev]': 'Previous',
    '[data-next]': 'Next', '[data-close]': 'Close'
  })) find(selector).setAttribute('aria-label', label);
  find('#contact > div:last-child').textContent = 'Website by Dániel Lénárt';
  find('#bio p').textContent = [
    'Viktor Laskai is a Hungarian electronic pop producer, composer and DJ. Magneoton has released more than twenty of his songs with music videos.',
    'His hit “Bent a neved” has passed 24 million views and still gets radio airplay.',
    'The music he releases under his own name takes a more personal, fully electronic direction.',
    'He plays festivals, clubs and city events across Hungary and has performed in clubs abroad. In 2018 he opened for INNA at the Audi Arena in Győr. He also appeared as a guest at a sold-out Necc Party at Budapest Park.',
    'His collaborators include Bori Péterfy, Heni Dér, Zsuzsi Kollányi, Gabi Völgyesi (Unique), Dé, Tibi Csordás (Fiesta), Meszka (Punnany Massif), Benji, Krisztián Szűcs (HS7) and KRSA (P.A.S.O.).',
    'His DJ sets blend contemporary electronic pop with hits from earlier decades, spanning styles, tempos and generations.'
  ].join(' ');
});

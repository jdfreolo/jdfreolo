// Smooth scroll and active nav state
document.querySelectorAll('a.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Update active nav on scroll
const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.nav-link')];

function setActiveNav() {
  let currentId = 'home';
  const scrollPos = window.scrollY + 120; // offset for sticky header

  sections.forEach(sec => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    if (scrollPos >= top && scrollPos < top + height) {
      currentId = sec.id;
    }
  });

  navLinks.forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === `#${currentId}`);
  });
}
window.addEventListener('scroll', setActiveNav);
window.addEventListener('load', setActiveNav);

// Generic carousel behavior
document.querySelectorAll('.carousel').forEach(carousel => {
  const track = carousel.querySelector('.track');
  const leftBtn = carousel.querySelector('.arrow.left');
  const rightBtn = carousel.querySelector('.arrow.right');
  const viewport = carousel.querySelector('.viewport');
  const firstItem = carousel.querySelector('.item');
  if (!firstItem) return;

  let itemWidth = firstItem.offsetWidth + parseInt(getComputedStyle(track).gap || 28, 10);
  let index = 0;

  function update() {
    const items = carousel.querySelectorAll('.item');
    if (!items.length) return;

    // Recalculate width on each update
    itemWidth = firstItem.offsetWidth + parseInt(getComputedStyle(track).gap || 28, 10);

    const itemsVisible = Math.max(1, Math.floor(viewport.offsetWidth / itemWidth));
    const maxIndex = Math.max(0, items.length - itemsVisible);
    index = Math.max(0, Math.min(index, maxIndex));

    track.style.transform = `translateX(${-index * itemWidth}px)`;

    // Toggle left button
    if (index <= 0) {
      leftBtn.classList.add('disabled');
      leftBtn.classList.remove('enabled');
      leftBtn.setAttribute('aria-disabled', 'true');
    } else {
      leftBtn.classList.remove('disabled');
      leftBtn.classList.add('enabled');
      leftBtn.setAttribute('aria-disabled', 'false');
    }

    // Toggle right button
    if (index >= maxIndex) {
      rightBtn.classList.add('disabled');
      rightBtn.classList.remove('enabled');
      rightBtn.setAttribute('aria-disabled', 'true');
    } else {
      rightBtn.classList.remove('disabled');
      rightBtn.classList.add('enabled');
      rightBtn.setAttribute('aria-disabled', 'false');
    }
  }

  leftBtn.addEventListener('click', () => {
    if (leftBtn.classList.contains('disabled')) return;
    index = Math.max(0, index - 1);
    update();
  });

  rightBtn.addEventListener('click', () => {
    if (rightBtn.classList.contains('disabled')) return;
    index += 1;
    update();
  });

  // Clickable certifications
  carousel.querySelectorAll('.item.cert').forEach(item => {
    item.addEventListener('click', () => {
      const url = item.dataset.url;
      if (url) window.open(url, '_blank');
    });
    item.addEventListener('keypress', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        item.click();
      }
    });
  });

    // Recalc on resize
  window.addEventListener('resize', () => {
    clearTimeout(carousel._resizeTimer);
});
})


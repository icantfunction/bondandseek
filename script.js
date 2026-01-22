document.documentElement.classList.add('js');

const revealItems = document.querySelectorAll('[data-reveal]');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const supportsFinePointer = window.matchMedia('(pointer: fine)').matches;

if (supportsFinePointer) {
  const cursor = document.createElement('div');
  cursor.className = 'cursor';
  document.body.appendChild(cursor);
  document.body.classList.add('has-cursor');

  let rafPending = false;
  let latestX = 0;
  let latestY = 0;

  const updateCursor = () => {
    cursor.style.left = `${latestX}px`;
    cursor.style.top = `${latestY}px`;
    rafPending = false;
  };

  document.addEventListener('mousemove', (event) => {
    latestX = event.clientX;
    latestY = event.clientY;
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(updateCursor);
    }
  });

  const hoverSelectors = 'a, button, input, textarea, select, [role=\"button\"]';
  const mediaSelectors = '.btn-slide, img';

  document.addEventListener('mouseover', (event) => {
    if (event.target.closest(hoverSelectors)) {
      cursor.classList.add('cursor--active');
    }
    if (event.target.closest(mediaSelectors)) {
      cursor.classList.add('cursor--media');
    }
  });

  document.addEventListener('mouseout', (event) => {
    if (event.target.closest(hoverSelectors)) {
      cursor.classList.remove('cursor--active');
    }
    if (event.target.closest(mediaSelectors)) {
      cursor.classList.remove('cursor--media');
    }
  });

  document.addEventListener('mousedown', () => {
    cursor.classList.add('cursor--active');
  });

  document.addEventListener('mouseup', () => {
    cursor.classList.remove('cursor--active');
  });
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const parallaxItems = Array.from(document.querySelectorAll('[data-parallax]')).map((item) => ({
  element: item,
  speed: Number.parseFloat(item.dataset.parallax) || 0,
}));

if (parallaxItems.length && !reduceMotion) {
  const baseScroll = window.scrollY;
  let ticking = false;

  const updateParallax = () => {
    parallaxItems.forEach(({ element, speed }) => {
      const offset = (window.scrollY - baseScroll) * speed;
      element.style.setProperty('--parallax-y', `${offset}px`);
    });
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateParallax);
    }
  });

  updateParallax();
}

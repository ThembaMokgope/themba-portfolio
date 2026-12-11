const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#site-nav');

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const filterButtons = document.querySelectorAll('[data-filter]');
const credentials = document.querySelectorAll('[data-category]');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selectedCategory = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');

    credentials.forEach((credential) => {
      credential.hidden = selectedCategory !== 'all' && credential.dataset.category !== selectedCategory;
    });
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

// Profile image lightbox. The thumbnails stay compact, while the original files
// open at a useful size without navigating away from the portfolio.
const lightbox = document.querySelector('#imageLightbox');
const lightboxImage = document.querySelector('#lightboxImage');
const closeLightboxButton = document.querySelector('.lightbox-close');
let lastFocusedThumbnail = null;

function closeLightbox() {
  lightbox.hidden = true;
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
  document.body.style.overflow = '';
  lastFocusedThumbnail?.focus();
}

document.querySelectorAll('[data-lightbox-src]').forEach((thumbnail) => {
  thumbnail.addEventListener('click', () => {
    lastFocusedThumbnail = thumbnail;
    lightboxImage.src = thumbnail.dataset.lightboxSrc;
    lightboxImage.alt = thumbnail.dataset.lightboxAlt;
    lightbox.hidden = false;
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeLightboxButton.focus();
  });
});

closeLightboxButton.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !lightbox.hidden) closeLightbox();
});

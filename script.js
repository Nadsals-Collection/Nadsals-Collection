// Mobile navigation: show and hide the links on smaller screens.
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    menuButton.textContent = isOpen ? '×' : '☰';
  });
}

// Shop filter: show only the products in the selected category.
const categoryFilter = document.querySelector('#categoryFilter');
if (categoryFilter) {
  categoryFilter.addEventListener('change', () => {
    const selectedCategory = categoryFilter.value;
    document.querySelectorAll('.product-card').forEach((card) => {
      const shouldShow = selectedCategory === 'all' || card.dataset.category === selectedCategory;
      card.hidden = !shouldShow;
    });
  });
}

// Contact form: check the details and show a friendly demo confirmation.
// This front-end demonstration does not send or store messages.
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const feedback = document.querySelector('#formFeedback');
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }
    feedback.textContent = 'Thank you! Your message is ready. Please contact the boutique by email to send it.';
    contactForm.reset();
  });
}

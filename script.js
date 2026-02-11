// script.js – all interactivity for Gardens

document.addEventListener('DOMContentLoaded', function() {
  "use strict";

  // ---------- PLANT DIARY CHECKLIST (activities page) ----------
  const diaryContainer = document.getElementById('plant-diary-checklist');
  const diaryPercent = document.getElementById('diary-percent');
  const diaryProgress = document.getElementById('diary-progress');

  if (diaryContainer) {
    const tasks = [
      'Prune apple trees',
      'Start leeks indoors',
      'Clean out greenhouse',
      'Mulch rhubarb',
      'Plant broad beans',
      'Feed hungry birds'
    ];
    tasks.forEach((task, idx) => {
      const div = document.createElement('div');
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.id = `diary-${idx}`;
      cb.setAttribute('aria-label', task);
      const label = document.createElement('label');
      label.htmlFor = `diary-${idx}`;
      label.textContent = task;
      div.appendChild(cb);
      div.appendChild(label);
      diaryContainer.appendChild(div);

      cb.addEventListener('change', updateDiaryProgress);
    });

    function updateDiaryProgress() {
      const checkboxes = diaryContainer.querySelectorAll('input[type="checkbox"]');
      const total = checkboxes.length;
      const checked = Array.from(checkboxes).filter(c => c.checked).length;
      const percent = total ? Math.round((checked / total) * 100) : 0;
      if (diaryPercent) diaryPercent.textContent = `${percent}%`;
      if (diaryProgress) diaryProgress.value = percent;
    }
    updateDiaryProgress();
  }

  // ---------- PHOTO CAROUSEL (activities page) ----------
  const carouselImg = document.getElementById('carousel-img');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const counter = document.getElementById('carousel-counter');

  if (carouselImg && prevBtn && nextBtn) {
    const images = [
      'https://picsum.photos/id/104/400/250',
      'https://picsum.photos/id/306/400/250',
      'https://picsum.photos/id/42/400/250',
      'https://picsum.photos/id/108/400/250',
      'https://picsum.photos/id/121/400/250'
    ];
    let current = 0;

    function updateCarousel(index) {
      if (index < 0) index = images.length - 1;
      if (index >= images.length) index = 0;
      carouselImg.src = images[index];
      carouselImg.alt = `Garden competition entry ${index+1}`;
      if (counter) counter.textContent = `${index+1}/${images.length}`;
      current = index;
    }
    prevBtn.addEventListener('click', () => updateCarousel(current - 1));
    nextBtn.addEventListener('click', () => updateCarousel(current + 1));
    updateCarousel(0);
  }

  // ---------- SEASONAL SURVEY (activities page) ----------
  const surveyForm = document.getElementById('survey-form');
  const surveyMsg = document.getElementById('survey-message');

  if (surveyForm && surveyMsg) {
    surveyForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const selected = surveyForm.querySelector('input[name="season"]:checked');
      if (selected) {
        surveyMsg.innerHTML = `🌿 You voted for ${selected.value}. Thank you!`;
        surveyForm.reset();
      } else {
        surveyMsg.innerHTML = '🌸 Please select a season.';
      }
    });
  }

  // ---------- CONTACT FORM (contact page) ----------
  const contactForm = document.getElementById('contact-page-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('✨ Message sent! We’ll get back to you within 24 hours.');
      contactForm.reset();
    });
  }

  // ---------- NEWSLETTER FORMS (all pages) ----------
  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const emailInput = this.querySelector('input[type="email"]');
      if (emailInput && emailInput.value.includes('@')) {
        alert('🌱 You’re subscribed to seasonal garden notes.');
        emailInput.value = '';
      } else {
        alert('Please enter a valid email address.');
      }
    });
  });

  // ---------- CUSTOM BOX HOVER (just for charm) ----------
  const customSection = document.querySelector('.custom-section');
  if (customSection) {
    customSection.addEventListener('mouseenter', () => {
      customSection.style.transform = 'scale(1.01)';
    });
    customSection.addEventListener('mouseleave', () => {
      customSection.style.transform = 'scale(1)';
    });
  }
});
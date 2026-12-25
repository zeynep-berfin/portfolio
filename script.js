// 1. Greeting that depends on the time of day
function getGreeting(hour) {
  if (hour < 12) {
    return 'Good morning,';
  } else if (hour < 18) {
    return 'Good afternoon,';
  }
  return 'Good evening,';
}
document.querySelector('#greeting').textContent = getGreeting(new Date().getHours());

// 2. Light / dark theme, remembered with localStorage
const themeButton = document.querySelector('#theme-button');

function setTheme(theme) {
  const isLight = theme === 'light';
  document.body.classList.toggle('light', isLight);
  themeButton.textContent = isLight ? 'Dark theme' : 'Light theme';
  localStorage.setItem('theme', theme);
}

themeButton.addEventListener('click', function () {
  const isLight = document.body.classList.contains('light');
  setTheme(isLight ? 'dark' : 'light');
});

setTheme(localStorage.getItem('theme') || 'dark');

// 3. Show or hide certificates
const moreButton = document.querySelector('#more-button');
const moreInfo = document.querySelector('#more-info');

moreButton.addEventListener('click', function () {
  const isHidden = moreInfo.classList.toggle('hidden');
  moreButton.textContent = isHidden ? 'Show certificates' : 'Hide certificates';
  moreButton.setAttribute('aria-expanded', String(!isHidden));
});

// 4. Filter the projects
const filterButtons = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.card');
const projectCount = document.querySelector('#project-count');

function filterProjects(category) {
  let visible = 0;
  for (const card of cards) {
    const matches = category === 'all' || card.dataset.category === category;
    card.classList.toggle('hidden', !matches);
    if (matches) {
      visible = visible + 1;
    }
  }
  projectCount.textContent = `Projects shown: ${visible}`;
}

for (const button of filterButtons) {
  button.addEventListener('click', function () {
    for (const other of filterButtons) {
      other.classList.remove('is-active');
    }
    button.classList.add('is-active');
    filterProjects(button.dataset.filter);
  });
}
filterProjects('all');

// 5. Check the contact form
const form = document.querySelector('#contact-form');
const feedback = document.querySelector('#form-feedback');

form.addEventListener('submit', function (event) {
  event.preventDefault(); // stop the page from reloading

  const name = document.querySelector('#name').value.trim();
  const email = document.querySelector('#email').value.trim();
  const message = document.querySelector('#message').value.trim();

  if (name === '' || email === '' || message === '') {
    feedback.textContent = 'Please fill in all three fields.';
  } else if (!email.includes('@') || !email.includes('.')) {
    feedback.textContent = 'Please enter a valid email, like name@example.com.';
  } else {
    feedback.textContent = `Thanks, ${name}. Your message passed the check. This demo does not send it.`;
  }
});

// grab the elements I need
const signupCard = document.getElementById('signup-card');
const successCard = document.getElementById('success-card');
const form = document.getElementById('signup-form');
const emailInput = document.getElementById('email');
const errorMsg = document.getElementById('error-msg');
const userEmailDisplay = document.getElementById('user-email');
const dismissBtn = document.getElementById('dismiss-btn');

// simple check if the email looks valid
function isValidEmail(email) {
  return email.includes('@') && email.includes('.');
}

// when they submit the form
form.addEventListener('submit', function (e) {
  e.preventDefault();

  const emailValue = emailInput.value.trim();

  // if email is empty or not valid, show the error
  if (!emailValue || !isValidEmail(emailValue)) {
    emailInput.classList.add('error');
    errorMsg.style.display = 'block';
    return;
  }

  // email is good — clear any error and show success
  emailInput.classList.remove('error');
  errorMsg.style.display = 'none';

  userEmailDisplay.textContent = emailValue;

  signupCard.style.display = 'none';
  successCard.classList.add('visible');
});

// clear error styling when user starts typing again
emailInput.addEventListener('input', function () {
  if (emailInput.classList.contains('error')) {
    emailInput.classList.remove('error');
    errorMsg.style.display = 'none';
  }
});

// dismiss button goes back to the sign-up form
dismissBtn.addEventListener('click', function () {
  successCard.classList.remove('visible');
  signupCard.style.display = 'flex';
  emailInput.value = '';
});

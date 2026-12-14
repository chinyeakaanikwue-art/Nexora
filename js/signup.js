const form = document.getElementById('signup-form');
const messageBox = document.getElementById('form-message');
const submitButton = document.getElementById('submit-button');

function showMessage(text, type) {
  messageBox.textContent = text;
  messageBox.className = 'form-message ' + type;
}

form.addEventListener('submit', async function (event) {
  event.preventDefault();

  const fullName = document.getElementById('full-name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirm-password').value;

  if (fullName.length < 2) {
    showMessage('Please enter your full name.', 'error');
    return;
  }
  if (email === '') {
    showMessage('Please enter your email address.', 'error');
    return;
  }
  if (password.length < 8) {
    showMessage('Your password must be at least 8 characters.', 'error');
    return;
  }
  if (password !== confirmPassword) {
    showMessage('The two passwords do not match.', 'error');
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = 'Creating account...';
  showMessage('', '');

  try {
    const result = await sb.auth.signUp({
      email: email,
      password: password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: new URL('index.html', window.location.href).href
      }
    });

    if (result.error) {
      showMessage(result.error.message, 'error');
      return;
    }

    const user = result.data.user;
    if (user && user.identities && user.identities.length === 0) {
      showMessage('This email is already registered.', 'error');
      return;
    }

    form.reset();

    if (result.data.session) {
      showMessage('Account created successfully.', 'success');
    } else {
      showMessage('Account created. Check your email and tap the confirmation link.', 'success');
    }
  } catch (error) {
    showMessage('Something went wrong. Check your internet and try again.', 'error');
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Create account';
  }
});

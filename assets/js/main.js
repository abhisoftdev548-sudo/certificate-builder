const ID_PATTERN = /^[A-Z0-9]{2,10}-\d{4}-\d{4,6}-[A-HJ-NP-Z2-9]{6}$/;

(function () {
  const form = document.getElementById('verify-form');
  if (!form) return;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const id = document.getElementById('cert-id').value.trim().toUpperCase();
    const error = document.getElementById('form-error');
    if (!ID_PATTERN.test(id)) {
      error.textContent = 'Enter the full Certificate ID, like CERT-2026-0001-XXXXXX.';
      return;
    }
    error.textContent = '';
    window.location.href = 'verify.html?id=' + encodeURIComponent(id);
  });
})();

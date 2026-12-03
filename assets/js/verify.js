(function () {
  const box = document.getElementById('result');
  const retry = document.getElementById('retry');
  const details = document.getElementById('result-details');
  const raw = new URLSearchParams(window.location.search).get('id');
  if (raw === null) return; // no ID: just show the form
  const id = raw.trim().toUpperCase();
  document.getElementById('cert-id').value = id.slice(0, 40);

  // Only textContent is used, so sheet data can never run as HTML.
  function show(state, title, message) {
    box.hidden = false;
    Share.hide();
    box.className = 'result ' + state;
    document.getElementById('result-title').textContent = title;
    document.getElementById('result-message').textContent = message;
    details.textContent = '';
    retry.hidden = state !== 'error';
  }

  function addDetail(label, value) {
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = label;
    dd.textContent = value;
    details.append(dt, dd);
  }

  function formatDate(iso) {
    const date = new Date(iso + 'T00:00:00Z');
    if (isNaN(date.getTime())) return iso;
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  }

  function render(data) {
    if (!data || data.ok !== true) throw new Error('bad response');
    if (data.status === 'NOT_FOUND') {
      show('not-found', 'Not found', 'No issued certificate matches this ID. Check it and try again.');
      return;
    }
    if ((data.status !== 'VALID' && data.status !== 'REVOKED') || !data.certificate) {
      throw new Error('bad response');
    }
    if (data.status === 'VALID') {
      show('valid', '✔ Valid certificate', 'Compare these details with the certificate you were given.');
    } else {
      show('revoked', '✖ Revoked certificate', 'This certificate was issued earlier but is no longer valid.');
    }
    const c = data.certificate;
    addDetail('Student name', c.studentName);
    addDetail('Course', c.courseName);
    addDetail('Certificate type', c.certificateType);
    addDetail('Issue date', formatDate(c.issueDate));
    addDetail('Issued by', c.organizationName);
    addDetail('Certificate ID', data.certificateId);
    if (data.status === 'VALID') Share.show(data);
  }

  function check() {
    if (!ID_PATTERN.test(id)) {
      show('not-found', 'Invalid ID', 'This is not a correctly formed Certificate ID.');
      return;
    }
    show('loading', 'Checking...', 'This can take a few seconds.');
    lookupCertificate(id).then(render).catch(function () {
      show('error', 'Could not verify', 'The service did not answer correctly. This does not mean the certificate is fake.');
    });
  }

  retry.addEventListener('click', check);
  check();
})();

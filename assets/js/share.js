// Optional sharing tools, shown only for VALID certificates.
const Share = (function () {
  const section = document.getElementById('share');
  const status = document.getElementById('share-status');
  const field = document.getElementById('share-url');
  const copyButton = document.getElementById('copy-link');
  let url = '';

  // Built from this page's own address and the ID, so extra URL parameters are dropped.
  function verificationUrl(id) {
    return window.location.origin + window.location.pathname + '?id=' + encodeURIComponent(id);
  }

  // Parameters as listed on https://addtoprofile.linkedin.com/
  function linkedInUrl(data) {
    const c = data.certificate;
    const date = /^(\d{4})-(\d{2})-\d{2}$/.exec(c.issueDate);
    const params = [
      ['startTask', 'CERTIFICATION_NAME'],
      ['name', 'Certificate of ' + c.certificateType + ' - ' + c.courseName],
      ['organizationName', c.organizationName], // no company page, so no organizationId
      ['issueYear', date ? date[1] : ''],
      ['issueMonth', date ? String(Number(date[2])) : ''],
      ['certId', data.certificateId],
      ['certUrl', verificationUrl(data.certificateId)]
    ];
    return 'https://www.linkedin.com/profile/add?' + params
      .filter(function (p) { return p[1]; })
      .map(function (p) { return p[0] + '=' + encodeURIComponent(p[1]); })
      .join('&');
  }

  // If the browser blocks copying, show the link so it can be copied by hand.
  function fallback() {
    field.hidden = false;
    field.value = url;
    field.select();
    status.textContent = 'Could not copy automatically. Copy the link below.';
  }

  copyButton.addEventListener('click', function () {
    if (!navigator.clipboard) return fallback();
    navigator.clipboard.writeText(url).then(function () {
      status.textContent = 'Link copied.';
    }, fallback);
  });

  return {
    show: function (data) {
      url = verificationUrl(data.certificateId);
      document.getElementById('linkedin-link').href = linkedInUrl(data);
      status.textContent = '';
      field.hidden = true;
      Caption.set(data, url);
      section.hidden = false;
    },
    hide: function () { section.hidden = true; }
  };
})();

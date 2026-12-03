// Builds a caption the visitor can edit. Nothing typed here is sent or stored.
const Caption = (function () {
  const box = document.getElementById('caption');
  const status = document.getElementById('caption-status');
  let original = '';

  // The wording follows the certificate type, so it does not overstate it.
  const OPENINGS = {
    Completion: "I'm excited to share that I've successfully completed ",
    Participation: "I'm happy to share that I participated in ",
    Achievement: "I'm excited to share that I've received a Certificate of Achievement for "
  };

  function build(data, url) {
    const c = data.certificate;
    const opening = OPENINGS[c.certificateType] || "I'm happy to share my certificate for ";
    return opening + c.courseName + ' from ' + c.organizationName + '.\n\n' +
      'Certificate ID: ' + data.certificateId + '\n' +
      'Verify my certificate: ' + url + '\n\n' +
      '#Achievement #Learning #Certification';
  }

  document.getElementById('copy-caption').addEventListener('click', function () {
    function manual() {
      box.focus();
      box.select();
      status.textContent = 'Could not copy automatically. The caption is selected, copy it by hand.';
    }
    if (!navigator.clipboard) return manual();
    navigator.clipboard.writeText(box.value).then(function () {
      status.textContent = 'Caption copied.';
    }, manual);
  });

  document.getElementById('reset-caption').addEventListener('click', function () {
    box.value = original;
    status.textContent = 'Caption reset.';
  });

  return {
    set: function (data, url) {
      original = build(data, url);
      box.value = original;
      status.textContent = '';
    }
  };
})();

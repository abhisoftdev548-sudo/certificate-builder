// Talks to the Apps Script web app using JSONP. This URL is public by design.
const API_URL = 'https://script.google.com/macros/s/AKfycbyR4sMwx5VQw8C699xBQQcy4V_pc31HDmT1scUSPhIj26BHJxb7_0hWFhxtHfPoIDgn/exec';

function lookupCertificate(id) {
  return new Promise(function (resolve, reject) {
    const name = 'pdsct_cb_' + Date.now() + '_' + Math.floor(Math.random() * 1e6);
    const script = document.createElement('script');
    const timer = setTimeout(function () { finish(); reject(new Error('timeout')); }, 20000);

    function finish() {
      clearTimeout(timer);
      script.remove();
      // Keep a harmless function in case a late reply still arrives.
      window[name] = function () {};
    }

    window[name] = function (data) { finish(); resolve(data); };
    script.onerror = function () { finish(); reject(new Error('network')); };
    // The time value stops the browser reusing an old answer after a revocation.
    script.src = API_URL + '?id=' + encodeURIComponent(id) + '&callback=' + name + '&t=' + Date.now();
    document.head.appendChild(script);
  });
}

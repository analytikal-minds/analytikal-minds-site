// Google Analytics loads only after the visitor accepts.
(function () {
  var ID = 'G-LFKBQ3NTCG';
  var KEY = 'analytics-consent';
  var LIVE = /(^|\.)analytikal-minds\.com$/; // no tracking on previews or test addresses
  var banner = document.getElementById('consent');

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function load() {
    if (!LIVE.test(location.hostname) || document.getElementById('ga')) return;
    var s = document.createElement('script');
    s.id = 'ga';
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', ID);
  }

  function clearCookies() {
    var domains = ['', '; domain=' + location.hostname, '; domain=.analytikal-minds.com'];
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name.indexOf('_ga') !== 0) return;
      domains.forEach(function (d) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
      });
    });
  }

  document.getElementById('consent-yes').onclick = function () {
    save('yes'); banner.hidden = true; window['ga-disable-' + ID] = false; load();
  };
  document.getElementById('consent-no').onclick = function () {
    var wasLoaded = !!document.getElementById('ga');
    save('no'); banner.hidden = true; window['ga-disable-' + ID] = true; clearCookies();
    if (wasLoaded) location.reload();
  };
  document.getElementById('consent-open').onclick = function () { banner.hidden = false; };

  if (read() === 'yes') load();
  else if (read() !== 'no') banner.hidden = false;
})();

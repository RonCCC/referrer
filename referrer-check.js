(function () {
  var ref = document.referrer || '';
  var isOtherSite = false;
  if (ref) {
    try {
      var refURL = new URL(ref);
      isOtherSite = refURL.hostname !== window.location.hostname;
    } catch (e) {
      isOtherSite = true;
    }
  }
  if (isOtherSite) {
    window.location.replace('https://789.com');
  }
})();

// Hide ad slots that did not fill, so no permanent blank gap remains.
window.addEventListener('load', function () {
  setTimeout(function () {
    document.querySelectorAll('.ad-slot').forEach(function (slot) {
      var f = slot.querySelector('iframe');
      if (!f || f.offsetHeight === 0 || (f.src && f.src.indexOf('about:blank') === 0)) {
        slot.style.display = 'none';
      }
    });
  }, 8000);
});

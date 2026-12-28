/* Click-to-load YouTube facade: keeps the player off the page until asked for. */
(function () {
  function load(box) {
    if (box.dataset.loaded) return;
    box.dataset.loaded = '1';
    var id = box.getAttribute('data-video-id');
    var title = box.getAttribute('data-video-title') || 'YouTube video';
    var iframe = document.createElement('iframe');
    iframe.className = 'video__frame';
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&mute=0&controls=1&playsinline=1&rel=1';
    iframe.title = title;
    iframe.loading = 'lazy';
    iframe.allow = 'fullscreen; accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.setAttribute('allowfullscreen', '');
    box.innerHTML = '';
    box.appendChild(iframe);
  }

  function init() {
    var boxes = document.querySelectorAll('.video-facade');
    Array.prototype.forEach.call(boxes, function (box) {
      var btn = box.querySelector('.video-facade__button');
      if (!btn) return;
      btn.addEventListener('click', function () { load(box); });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

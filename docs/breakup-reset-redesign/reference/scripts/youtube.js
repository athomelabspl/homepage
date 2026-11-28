// YouTube click-to-load: nothing loads from YouTube until the visitor presses play.
// Use as the body of an Astro <script> in YouTubeEmbed.astro.
// Markup: the .yt block in reference/pages/article.html, with data-yt-id="{video id}" and data-yt-title="{title}" on the .yt
// element, and WITHOUT the <p class="loaded"> placeholder (that line only exists in the spec).
document.querySelectorAll('.yt[data-yt-id] .play').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var box = btn.closest('.yt');
    var frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(box.getAttribute('data-yt-id')) + '?autoplay=1&rel=0&modestbranding=1';
    frame.title = box.getAttribute('data-yt-title') || 'YouTube video';
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    frame.className = 'yt-frame';
    box.appendChild(frame);
    box.classList.add('is-loaded');
    frame.focus();
  });
});

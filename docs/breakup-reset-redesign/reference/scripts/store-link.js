// Get the app: on a phone, send the header button straight to the right store; elsewhere it jumps to the download section.
// Use as the body of an Astro <script> in BreakupHeader.astro.
// Markup: <a href="#download" data-store-link data-ios="{tracked iOS URL}" data-android="{tracked Play URL}">
// Build both URLs on the server with getBreakupDownloadUrl(storePlacements.homeHeaderIos) and
// getBreakupPlayStoreUrl(storePlacements.homeHeaderDownload) from src/utils/storeLinks.ts, so the tracking stays.
// On pages without a #download section, set href to the tracked iOS URL instead of "#download".
var ua = navigator.userAgent;
var os = /iPhone|iPad|iPod/.test(ua) ? 'ios' : /Android/.test(ua) ? 'android' : '';
if (os) {
  document.querySelectorAll('[data-store-link]').forEach(function (a) {
    var url = a.getAttribute(os === 'ios' ? 'data-ios' : 'data-android');
    if (url) { a.setAttribute('href', url); a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener'); }
  });
}

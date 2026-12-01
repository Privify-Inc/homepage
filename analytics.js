/* Privify shared analytics loader — Google Tag Manager.
 *
 * Every page includes this one file in <head>:
 *     <script src="/analytics.js"></script>
 * so tags are managed in GTM (or here), never page by page.
 *
 * This is Google's standard GTM loader: it records the 'gtm.js' start event,
 * which the container's Page View / "All Pages" triggers fire on, then loads
 * the container. gtag() is defined for scripts that call it directly.
 *
 * Content-Security-Policy: each page's CSP <meta> already allows
 * https://www.googletagmanager.com (script-src, connect-src) and Google
 * Analytics endpoints (connect-src). A tag added in GTM that loads from any
 * other domain (an ad pixel, a chat widget) is blocked until that domain is
 * added to the CSP on every page.
 */
(function (w, d, id) {
  w.dataLayer = w.dataLayer || [];
  w.gtag = w.gtag || function () { w.dataLayer.push(arguments); };
  w.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });

  var s = d.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=' + id;
  var first = d.getElementsByTagName('script')[0];
  if (first && first.parentNode) {
    first.parentNode.insertBefore(s, first);
  } else {
    d.head.appendChild(s);
  }
})(window, document, 'GTM-KM2VFB33');

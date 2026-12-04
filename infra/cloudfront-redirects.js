// CloudFront Function (viewer-request), runtime cloudfront-js-2.0.
// Distribution E3KB8JOG7W9DQD, Default (*) behaviour, Viewer request.
//
// Deployed by .github/workflows/deploy.yml via scripts/deploy-redirects.sh on
// every push to main (after the S3 sync). If that step fails, check the
// Actions log: it usually means the deploy IAM user lacks CloudFront function
// permissions. See CHANGED_URLS.md.
//
// 1. Any non-www or http request -> https://www.bannistercommunications.com (301)
// 2. Moved / legacy paths -> their new page (301)

var CANONICAL_HOST = 'www.bannistercommunications.com';

var MOVED = {
  // Starlink is no longer offered; the page became the wireless link page.
  '/starlink-wireless.html': '/point-to-point-wireless.html',

  // CMS posts published with mangled slugs. The build serves them at the
  // clean URL (see BLOG_SLUG_FIXES in scripts/build-site.js).
  '/blog/untitlcctv-camera-placement-where-should-security-cameras-be-installeded-post/': '/blog/where-to-place-security-cameras/',
  '/blog/untitlcctv-camera-placement-where-should-security-cameras-be-installeded-post': '/blog/where-to-place-security-cameras/',
  '/blog/untitlcctv-camera-placement-where-should-security-cameras-be-installeded-post.html': '/blog/where-to-place-security-cameras/',
  '/blog/untitled-pos/': '/blog/cctv-installation-cost/',
  '/blog/untitled-pos': '/blog/cctv-installation-cost/',
  '/blog/untitled-pos.html': '/blog/cctv-installation-cost/',

  // Legacy WordPress URLs
  '/home/': '/',
  '/home': '/',
  '/our-services/': '/services.html',
  '/our-services': '/services.html',
  '/contact-us/': '/contact.html',
  '/contact-us': '/contact.html',
  '/service-area/': '/maryborough.html',
  '/service-area': '/maryborough.html',
  '/cctv-security-cameras/': '/cctv-installation.html',
  '/cctv-security-cameras': '/cctv-installation.html',
  '/about-bannister-communications/': '/about.html',
  '/about-bannister-communications': '/about.html',
  '/remote-support-booking/': '/contact.html',
  '/remote-support-booking': '/contact.html',
  '/computer-maintenance/': '/services.html',
  '/computer-maintenance': '/services.html',
  '/software-purchase-remote-installs/': '/services.html',
  '/software-purchase-remote-installs': '/services.html'
};

function redirect(location) {
  return {
    statusCode: 301,
    statusDescription: 'Moved Permanently',
    headers: { location: { value: location } }
  };
}

function handler(event) {
  var request = event.request;
  var host = (request.headers.host && request.headers.host.value || '').toLowerCase();
  var uri = request.uri;
  var target = MOVED[uri];
  if (!target && uri === '/blog.html') {
    target = '/blog/';
  } else if (!target && uri.indexOf('/blog/') === 0 && uri.slice(-5) === '.html') {
    target = uri.slice(0, -5) + '/';
  }

  var qs = Object.keys(request.querystring).length
    ? '?' + Object.keys(request.querystring)
        .map(function (k) { return k + '=' + request.querystring[k].value; })
        .join('&')
    : '';

  if (host !== CANONICAL_HOST) {
    return redirect('https://' + CANONICAL_HOST + (target || uri) + (target ? '' : qs));
  }
  if (target) {
    return redirect('https://' + CANONICAL_HOST + target);
  }
  return request;
}

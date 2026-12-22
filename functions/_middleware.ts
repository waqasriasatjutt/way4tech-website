// One canonical host. Two other hostnames serve the same build:
//   www.way4tech.com            - splits ranking signals between two hosts.
//   way4tech-website.pages.dev  - the Pages project's production alias. Google
//                                 still lists it with years-old snippets, and a
//                                 noindex header alone takes months to drop it.
// Both get a 301 to the same path on https://way4tech.com.
//
// Preview deployments (<hash>.way4tech-website.pages.dev, <branch>.way4tech-
// website.pages.dev) are matched by exact hostname and so left alone: deploy
// checks open them, and public/_headers still noindexes the bare alias as a
// fallback should this function ever stop running.
const CANONICAL_HOST = 'way4tech.com';
const REDIRECT_HOSTS = new Set(['www.way4tech.com', 'way4tech-website.pages.dev']);

export const onRequest: PagesFunction = async ({ request, next }) => {
  const url = new URL(request.url);
  if (REDIRECT_HOSTS.has(url.hostname)) {
    url.hostname = CANONICAL_HOST;
    url.protocol = 'https:';
    url.port = '';
    return Response.redirect(url.toString(), 301);
  }
  return next();
};

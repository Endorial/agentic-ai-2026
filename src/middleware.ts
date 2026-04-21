import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Match all pathnames except:
  // - Next internals (_next, /api)
  // - Static files (favicon, robots, sitemap, og)
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};

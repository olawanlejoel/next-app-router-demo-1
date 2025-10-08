import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware({
	...routing,
	localeDetection: false, // Always use 'en' as default, ignore browser settings
});

export const config = {
	matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
};

'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/routing';
import { routing } from '@/i18n/routing';
import { ChangeEvent, useTransition } from 'react';

export default function Navigation() {
	const t = useTranslations('Navigation');
	const router = useRouter();
	const pathname = usePathname();
	const locale = useLocale();
	const [isPending, startTransition] = useTransition();

	function handleLocaleChange(event: ChangeEvent<HTMLSelectElement>) {
		const nextLocale = event.target.value;
		startTransition(() => {
			router.replace(pathname, { locale: nextLocale });
		});
	}

	return (
		<nav style={{ padding: '20px', borderBottom: '1px solid #ccc' }}>
			<h2>{t('title')}</h2>

			<select
				value={locale}
				onChange={handleLocaleChange}
				disabled={isPending}
				style={{ padding: '5px', marginTop: '10px' }}
			>
				{routing.locales.map((loc) => (
					<option key={loc} value={loc}>
						{loc.toUpperCase()}
					</option>
				))}
			</select>
		</nav>
	);
}

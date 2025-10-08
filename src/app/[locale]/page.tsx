import { useTranslations } from 'next-intl';
import PageLayout from '@/components/PageLayout';

export default function IndexPage() {
	const t = useTranslations('IndexPage');

	return (
		<PageLayout>
			<h1>{t('title')}</h1>
			<p>{t('description')}</p>
		</PageLayout>
	);
}

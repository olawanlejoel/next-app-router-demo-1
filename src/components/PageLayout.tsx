import { ReactNode } from 'react';

type Props = {
	children?: ReactNode;
};

export default function PageLayout({ children }: Props) {
	return <main style={{ padding: '40px', maxWidth: '800px' }}>{children}</main>;
}

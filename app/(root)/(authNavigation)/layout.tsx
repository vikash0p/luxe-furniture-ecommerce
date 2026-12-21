import type { ReactNode } from 'react';

const AuthNavigationLayout = ({ children }: Readonly<{ children: ReactNode }>) => (
	<div className='min-h-[65vh] bg-stone-50'>{children}</div>
);

export default AuthNavigationLayout;

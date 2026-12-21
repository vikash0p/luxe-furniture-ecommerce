import type { AnimatedCardProps } from './types';

const SettingAnimatedCard = ({
	children,
	className = '',
}: AnimatedCardProps) => (
	<div className={`rounded-xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}>
		{children}
	</div>
);

export default SettingAnimatedCard;

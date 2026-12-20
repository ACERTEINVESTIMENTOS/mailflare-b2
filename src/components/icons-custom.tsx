type Icon = {
	size?: number;
	className?: string;
};

export function DotsThreeVerticalCustom({ size = 21, className }: Icon) {
	return (
		<svg viewBox="0 0 256 256" height={size} width={size} fill="currentColor" className={className}>
			<path
				d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128ZM128,72a12,12,0,1,0-12-12A12,12,0,0,0,128,72Zm0,112a12,12,0,1,0,12,12A12,12,0,0,0,128,184Z"
				stroke="currentColor"
				strokeWidth="8"
			/>
		</svg>
	);
}

export function DotsNineIconCustom({ size = 21, className }: Icon) {
	return (
		<svg viewBox="0 0 256 256" height={size} width={size} fill="currentColor" className={className}>
			<path
				d="M76,60A16,16,0,1,1,60,44,16,16,0,0,1,76,60Zm52-16a16,16,0,1,0,16,16A16,16,0,0,0,128,44Zm68,32a16,16,0,1,0-16-16A16,16,0,0,0,196,76ZM60,112a16,16,0,1,0,16,16A16,16,0,0,0,60,112Zm68,0a16,16,0,1,0,16,16A16,16,0,0,0,128,112Zm68,0a16,16,0,1,0,16,16A16,16,0,0,0,196,112ZM60,180a16,16,0,1,0,16,16A16,16,0,0,0,60,180Zm68,0a16,16,0,1,0,16,16A16,16,0,0,0,128,180Zm68,0a16,16,0,1,0,16,16A16,16,0,0,0,196,180Z"
				stroke="currentColor"
				strokeWidth="8"
			/>
		</svg>
	);
}

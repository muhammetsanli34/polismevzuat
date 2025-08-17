import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface IconProps {
	color: string;
	size: number;
}

const Share = ({ color, size, ...props }: IconProps) => {
	return (
		<Svg viewBox="0 0 448 448" fill={color} width={size} height={size} {...props}>
			<Path d="M448 160c0 4.25-1.75 8.25-4.75 11.25l-128 128c-3 3-7 4.75-11.25 4.75-8.75 0-16-7.25-16-16v-64h-56c-107.75 0-178.5 20.75-178.5 140 0 10.25.5 20.5 1.25 30.75.25 4 1.25 8.5 1.25 12.5 0 4.75-3 8.75-8 8.75-3.5 0-5.25-1.75-7-4.25-3.75-5.25-6.5-13.25-9.25-19C17.5 360.75 0 315 0 280c0-28 2.75-56.75 13.25-83.25C48 110.5 150 96 232 96h56V32c0-8.75 7.25-16 16-16 4.25 0 8.25 1.75 11.25 4.75l128 128c3 3 4.75 7 4.75 11.25z" />
		</Svg>
	);
};

export default Share;

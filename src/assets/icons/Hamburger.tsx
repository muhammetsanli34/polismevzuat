import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface IconProps {
	color: string;
	size: number;
}

const Hamburger = ({ color, size, ...props }: IconProps) => {
	return (
		<Svg viewBox="0 0 24 24" fill={color} width={size} height={size} {...props}>
			<Path d="M2 5v2h20V5H2zm0 6v2h20v-2H2zm0 6v2h20v-2H2z" />
		</Svg>
	);
};

export default Hamburger;

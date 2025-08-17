import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface IconProps {
	color: string;
	size: number;
}

const AngleDown = ({ color, size, ...props }: IconProps) => {
	return (
		<Svg viewBox="0 0 288 448" fill={color} width={size} height={size} {...props}>
			<Path d="M268.75 184c0 2-1 4.25-2.5 5.75l-116.5 116.5c-1.5 1.5-3.75 2.5-5.75 2.5s-4.25-1-5.75-2.5l-116.5-116.5c-1.5-1.5-2.5-3.75-2.5-5.75s1-4.25 2.5-5.75l12.5-12.5c1.5-1.5 3.5-2.5 5.75-2.5 2 0 4.25 1 5.75 2.5L144 264l98.25-98.25c1.5-1.5 3.75-2.5 5.75-2.5s4.25 1 5.75 2.5l12.5 12.5c1.5 1.5 2.5 3.75 2.5 5.75z" />
		</Svg>
	);
};

export default AngleDown;

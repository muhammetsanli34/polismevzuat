import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface IconProps {
	color: string;
	size: number;
}

const Bookmark = ({ color, size, ...props }: IconProps) => {
	return (
		<Svg viewBox="0 0 320 448" fill={color} width={size} height={size} {...props}>
			<Path d="M291 32c3.75 0 7.5.75 11 2.25 11 4.25 18 14.5 18 25.75v322.25c0 11.25-7 21.5-18 25.75-3.5 1.5-7.25 2-11 2-7.75 0-15-2.75-20.75-8L160 296 49.75 402c-5.75 5.25-13 8.25-20.75 8.25-3.75 0-7.5-.75-11-2.25-11-4.25-18-14.5-18-25.75V60c0-11.25 7-21.5 18-25.75 3.5-1.5 7.25-2.25 11-2.25h262z" />
		</Svg>
	);
};

export default Bookmark;

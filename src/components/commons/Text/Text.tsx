import React from 'react';
import { Text as RNText } from 'react-native';
import { TextProps } from './Types';
import useTheme from '../../../hooks/useTheme';
import R from '../../../resources';

const Text = React.memo((props: TextProps) => {
	const { children, heading = 'h4', bold = false, textColor, style, fonts = 'normal', flex, ...rest } = props;
	const { colors } = useTheme();

	const color: string = textColor !== undefined ? textColor : colors.grays.t_12;
	const localStyle: TextProps['style'] = [
		{
			flex,
			...R.fonts[fonts],
			fontSize: R.fontSize[heading],
			color,
		},
		style,
		bold && { ...R.fonts.bold },
	];

	return (
		<RNText style={localStyle} {...rest}>
			{children}
		</RNText>
	);
});

export default Text;

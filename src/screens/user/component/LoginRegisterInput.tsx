import { StyleSheet, TextInput, TextInputProps } from 'react-native';
import React, { Fragment } from 'react';
import { Spacing } from '../../../components';
import R from '../../../resources';
import { getHeight } from '../../../utils/responsiveUtil';
import { ITheme } from '../../../store/theme/ThemeTypes';

interface IInput extends TextInputProps {
	title: string;
	colors: ITheme;
}

const LoginRegisterInput = React.forwardRef<TextInput, IInput>(({ title, colors, ...props }, ref) => {
	return (
		<Fragment>
			<TextInput
				ref={ref}
				placeholder={title}
				placeholderTextColor={colors.grays.t_8}
				style={[
					styles.input,
					{
						backgroundColor: colors.grays.t_1,
						borderColor: colors.grays.t_2,
						color: colors.grays.t_7,
					},
				]}
				underlineColorAndroid={'transparent'}
				autoCapitalize={'none'}
				returnKeyType={'next'}
				{...props}
			/>
			<Spacing space={R.dimen.l_h + R.dimen.xs_h} />
		</Fragment>
	);
});

export default LoginRegisterInput;

const styles = StyleSheet.create({
	input: {
		width: '100%',
		height: getHeight(48),
		borderRadius: 3,
		backgroundColor: '#F9F9FD',
		borderWidth: 1,
		borderColor: '#E9E9F3',
		paddingHorizontal: R.dimen.l_w,
		marginTop: R.dimen.m_h,
		fontSize: R.fontSize.h5,
		fontWeight: '600',
		color: '#9B9BA3',
	},
});

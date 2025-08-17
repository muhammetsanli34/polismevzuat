import React, { FC } from 'react';
import type { ViewStyle } from 'react-native';
import { Pressable, StyleSheet } from 'react-native';
import R from '../../../resources';
import Icon from '../../../components/commons/icon/Icon';
import useTheme from '../../../hooks/useTheme';

interface HeaderIconProps {
	icon: 'Search' | 'Hamburger' | 'Home' | 'Profile';
	onPress: () => void;
	style?: ViewStyle;
	iconSize?: number;
}

const HeaderIcon: FC<HeaderIconProps> = ({ icon, onPress, style, iconSize }) => {
	const { colors } = useTheme();
	return (
		<Pressable
			hitSlop={{ left: R.dimen.s_w, right: R.dimen.s_w, top: R.dimen.s_h, bottom: R.dimen.s_h }}
			onPress={onPress}
			style={[{ marginHorizontal: R.dimen.m_w }, style]}>
			<Icon name={icon} color={colors.grays.t_10} size={iconSize} />
		</Pressable>
	);
};

export default HeaderIcon;

const styles = StyleSheet.create({
	container: { flex: 1 },
});

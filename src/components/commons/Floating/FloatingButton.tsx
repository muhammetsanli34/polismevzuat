import React, { FC, useCallback, useMemo, useRef } from 'react';
import { Animated, StyleSheet, TouchableWithoutFeedback, View } from 'react-native';
import Text from '../Text';
import Icon from '../icon/Icon';
import R from '../../../resources';
import Spacing from '../Spacing';
import type * as Icons from '../../../assets/icons';

export type FabButtonsListType = {
	title: string;
	icon: keyof typeof Icons;
	iconSize: number;
	backgroundColor: string;
	color: string;
	onPress: () => void;
};
interface FloatingButtonProps {
	position: { bottom: number; left: number };
	fabs: FabButtonsListType[];
	backgroundColor: string;
	iconColor: string;
}

const FloatingButton: FC<FloatingButtonProps> = ({ position, fabs, backgroundColor, iconColor }) => {
	const animation = useRef<Animated.Value>(new Animated.Value(0)).current;
	let open = false;

	const toggleMenu = () => {
		const toValue = open ? 0 : 1;

		Animated.spring(animation, {
			toValue,
			friction: 10,
			useNativeDriver: false,
		}).start();

		open = !open;
	};

	const buttonStyle = useCallback(
		(pos) => ({
			transform: [
				{ scale: animation },
				{
					translateY: animation.interpolate({
						inputRange: [0, 1],
						outputRange: [0, pos],
					}),
				},
			],
			opacity: animation.interpolate({
				inputRange: [0, 0.5, 1],
				outputRange: [0, 0, 1],
			}),
		}),
		[animation],
	);

	const rotation = useMemo(
		() => ({
			transform: [
				{
					rotate: animation.interpolate({
						inputRange: [0, 1],
						outputRange: ['0deg', '90deg'],
					}),
				},
			],
		}),
		[animation],
	);

	return (
		<View style={[styles.container, position]}>
			{fabs.map((item, index) => (
				<TouchableWithoutFeedback
					key={index.toString()}
					onPress={() => {
						toggleMenu();
						item.onPress();
					}}>
					<Animated.View
						style={[
							{
								flexDirection: 'row',
								paddingHorizontal: R.dimen.l_w,
								backgroundColor: item.backgroundColor,
								position: 'absolute',
								height: 40,
								borderRadius: 60 / 2,
								alignItems: 'center',
								justifyContent: 'center',
								elevation: 2,
							},
							buttonStyle(-50 * (index + 1)),
						]}>
						<Icon name={item.icon} color={item.color} size={item.iconSize} />
						<Spacing space={R.dimen.s_w} />
						<Text numberOfLines={1} textColor={item.color} children={item.title} />
					</Animated.View>
				</TouchableWithoutFeedback>
			))}

			<TouchableWithoutFeedback onPress={toggleMenu}>
				<Animated.View style={[styles.button, { backgroundColor }, rotation]}>
					<Text textColor={iconColor} heading={'h2'}>
						+
					</Text>
				</Animated.View>
			</TouchableWithoutFeedback>
		</View>
	);
};

export default FloatingButton;

const styles = StyleSheet.create({
	container: {
		alignItems: 'flex-start',
		position: 'absolute',
	},
	button: {
		position: 'absolute',
		width: 60,
		height: 60,
		borderRadius: 60 / 2,
		alignItems: 'center',
		justifyContent: 'center',
		elevation: 2,
		shadowRadius: 10,
		shadowColor: '#9262a3',
		shadowOpacity: 0.5,
		shadowOffset: { height: 10, width: 4 },
	},
	secondary: {
		width: 48,
		height: 48,
		borderRadius: 48 / 2,
		backgroundColor: '#fff',
	},
});

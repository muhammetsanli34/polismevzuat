import React, { FC, useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { useTimingTransition } from 'react-native-redash/lib/module/v1';
import Animated, { Easing, interpolate } from 'react-native-reanimated';
import { useStyle } from 'react-native-style-utilities';
import useReduxSelector from '../../hooks/useReduxSelector';
import useTheme from '../../hooks/useTheme';
import R from '../../resources';
import { setSearchPage } from '../../store/home/homeAction';
import Icon from '../commons/icon/Icon';
import { getHeight, getWidth } from '../../utils/responsiveUtil';
import NavigationService from '../../services/NavigationService';

const Search: FC = () => {
	const searchActive = useReduxSelector(({ home }) => home.searchActive);

	if (searchActive) {
		return <Deneme />;
	}

	return null;
};

export default Search;

const Deneme = () => {
	const { colors } = useTheme();

	const dispatch_ = useDispatch();
	const [open, setOpen] = useState(false);
	const [value, setValue] = useState<string>('');
	const timinContainerTransition = useTimingTransition(open, { duration: 1000, easing: Easing.in(Easing.ease) });
	const timingChildrenTransition = useTimingTransition(open, { duration: 600, easing: Easing.in(Easing.linear) });

	const animateAction = (callback?: () => void) => {
		if (open) {
			setOpen(false);
			setTimeout(() => {
				callback && callback();
			}, 1000);
		} else {
			setTimeout(() => {
				setOpen(true);
			}, 0);
		}
	};

	useEffect(() => {
		animateAction();
	}, []);

	const containerAnimatedStyle = useStyle(
		() => ({
			opacity: interpolate(timinContainerTransition, {
				inputRange: [0, 1],
				outputRange: [0, 1],
			}) as unknown as number,
			backgroundColor: colors.white,
			...styles.container,
		}),
		[colors.white, timinContainerTransition],
	);

	const subContainerAnimatedStyle = useStyle(
		() => ({
			width: interpolate(timingChildrenTransition, {
				inputRange: [0, 1],
				outputRange: [R.dimen.width, R.dimen.width * 0.9],
			}) as unknown as number,
			alignItems: 'flex-end',
			marginTop: interpolate(timingChildrenTransition, {
				inputRange: [0, 1],
				outputRange: [0, 50],
			}) as unknown as number,
		}),
		[timingChildrenTransition],
	);

	const inputContainerAnimatedStyle = useStyle(() => [
		{
			borderRadius: interpolate(timingChildrenTransition, {
				inputRange: [0, 1],
				outputRange: [0, 40],
			}) as unknown as number,
			backgroundColor: colors.white,
			borderColor: colors.grays.t_4,
		},
		styles.inputContainer,
	]);

	const inputStyle = useStyle(
		() => [
			{
				color: colors.grays.t_8,
			},
			styles.input,
		],
		[colors.grays.t_8],
	);

	return (
		<Animated.View style={containerAnimatedStyle}>
			<Animated.View style={subContainerAnimatedStyle}>
				<Pressable
					style={{
						marginRight: getWidth(14),
					}}
					onPress={() => {
						animateAction(() => dispatch_(setSearchPage()));
					}}>
					<Icon name={'Close'} color={colors.grays.t_8} size={R.dimen.xl_h + R.dimen.xs_h} />
				</Pressable>
				<Animated.View style={inputContainerAnimatedStyle}>
					<TextInput
						style={inputStyle}
						numberOfLines={1}
						underlineColorAndroid={'transparent'}
						selectionColor={colors.grays.t_10}
						placeholder={'Aramak için tıklayın'}
						placeholderTextColor={colors.grays.t_4}
						value={value}
						onChangeText={setValue}
						onSubmitEditing={() => {
							if (value.length >= 3) {
								animateAction(() => dispatch_(setSearchPage()));
								NavigationService.navigate('Search', { searchText: value });
							} else {
								Alert.alert('Uyarı', 'Arama kelimeniz en az 3 karakter olmalı');
							}
						}}
					/>
					<Pressable
						style={{ flex: 2 }}
						onPress={() => {
							if (value.length >= 3) {
								animateAction(() => dispatch_(setSearchPage()));
								NavigationService.navigate('Search', { searchText: value });
							} else {
								Alert.alert('Uyarı', 'Arama kelimeniz en az 3 karakter olmalı');
							}
						}}>
						<View style={styles.iconContainer}>
							<Icon name={'CircleLeft'} color={colors.grays.t_8} size={R.dimen.xl_h + R.dimen.xs_h} />
						</View>
					</Pressable>
				</Animated.View>
			</Animated.View>
		</Animated.View>
	);
};

const styles = StyleSheet.create({
	container: { position: 'absolute', top: 0, left: 0, bottom: 0, right: 0, alignItems: 'center' },
	inputContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		height: getHeight(44),
		marginTop: R.dimen.l_h,
		borderWidth: R.dimen.xxs_h,
	},
	input: { flex: 10, height: getHeight(44), fontSize: R.fontSize.h4, paddingLeft: R.dimen.l_w },
	iconContainer: { height: getHeight(44), ...R.palette.centerView, transform: [{ rotateZ: '180deg' }] },
});

import React, { FC, useState } from 'react';
import { Alert, Linking, StyleSheet, TouchableOpacity, View } from 'react-native';
import R from '../../resources';
import Icon from '../commons/icon/Icon';
import useTheme from '../../hooks/useTheme';
import Animated, { Easing, interpolate } from 'react-native-reanimated';
import { useTimingTransition } from 'react-native-redash/lib/module/v1';
import Text from '../commons/Text';
import type { ITheme } from '../../store/theme/ThemeTypes';
import * as Icons from '../../assets/icons';
import { useStyle } from 'react-native-style-utilities';
import Api from '../../utils/Api';
import { BaseResponse } from '../../utils/ApiRequestTypes';
import Spacing from '../commons/Spacing';

interface NewsShareProps {
	data: BaseResponse;
	commentPress: () => void;
}

const NewsShare: FC<NewsShareProps> = ({ data, commentPress }) => {
	const { colors } = useTheme();
	const [animationState, setAnimationState] = useState<boolean>(false);
	const timingTransition = useTimingTransition(animationState, { duration: 400, easing: Easing.in(Easing.ease) });
	const [likeCount, setLikeCount] = useState(data.likeCount);

	const socialMediaURL = (type): string => {
		switch (type) {
			case 'facebook':
				return `http://www.facebook.com/share.php?u=${data.url}`;
			case 'twitter':
				return `https://twitter.com/intent/tweet/?url=${data.url}`;
			case 'whatsapp':
				return `whatsapp://send?text=${data.url}`;
		}
		return '';
	};

	const urlShare = (type: 'facebook' | 'twitter' | 'whatsapp') => {
		const _url = socialMediaURL(type);
		Linking.canOpenURL(_url).then((supported) => {
			if (supported) {
				Linking.openURL(_url).then(() => {});
			} else {
				Alert.alert('Paylaşılamıyor', 'Üzgünüm bu paylaşım seçeneğini cihazınız desteklemiyor olabilir.', [
					{ text: 'Anladım' },
				]);
			}
		});
	};

	const one = useStyle(
		() => ({
			width: interpolate(timingTransition, {
				inputRange: [0, 1],
				outputRange: [R.dimen.width - R.dimen.xl_w, 0],
			}) as unknown as number,
			opacity: interpolate(timingTransition, {
				inputRange: [0, 1],
				outputRange: [1, 0],
			}) as unknown as number,
			flexDirection: 'row',
			justifyContent: 'space-around',
		}),
		[timingTransition],
	);

	const two = useStyle(
		() => ({
			width: interpolate(timingTransition, {
				inputRange: [0, 1],
				outputRange: [0, R.dimen.width - R.dimen.xl_w],
			}) as unknown as number,
			opacity: interpolate(timingTransition, {
				inputRange: [0, 1],
				outputRange: [0, 1],
			}) as unknown as number,
			flexDirection: 'row',
			justifyContent: 'space-around',
		}),
		[timingTransition],
	);

	const containerStyle = useStyle(() => [styles.container, { borderBottomColor: colors.grays.t_3 }], [colors.grays]);

	return (
		<View style={containerStyle}>
			<Animated.View style={one}>
				<IconButton
					name={'Thumbs'}
					colors={colors}
					text={'Beğen'}
					badge={likeCount}
					onPress={() => {
						Api.postLike(data.id).then((res) => res && setLikeCount((prevState) => prevState + 1));
					}}
				/>
				<IconButton
					name={'Comment'}
					text={'Yorum Yap'}
					colors={colors}
					badge={data.commentCount}
					onPress={commentPress}
				/>
				<IconButton name={'Eye'} text={'Okuma'} colors={colors} badge={parseInt(data?.postView ?? '0', 10)} />
				<IconButton name={'Share'} text={'Paylaş'} colors={colors} onPress={() => setAnimationState(true)} />
			</Animated.View>
			<Animated.View style={two}>
				<IconButton name={'Bookmark'} text={'Favori'} colors={colors} />
				<IconButton name={'Twitter'} text={'Twitter'} colors={colors} onPress={() => urlShare('twitter')} />
				<IconButton name={'Facebook'} text={'Facebook'} colors={colors} onPress={() => urlShare('facebook')} />
				<IconButton name={'Whatsapp'} text={'WhatsApp'} colors={colors} onPress={() => urlShare('whatsapp')} />
				<IconButton name={'Close'} text={'Kapat'} colors={colors} onPress={() => setAnimationState(false)} />
			</Animated.View>
		</View>
	);
};

export default NewsShare;

const styles = StyleSheet.create({
	container: {
		height: R.dimen.xl_h * 2.4,
		flexDirection: 'row',
		alignItems: 'center',
		borderBottomWidth: 0.5,
	},
	iconButtonContainer: { flex: 1, alignItems: 'center' },
	badgeContainer: {
		position: 'absolute',
		top: -R.dimen.s_h,
		left: R.dimen.xl_w,
		borderRadius: 100,
		...R.palette.centerView,
	},
	badgeText: { paddingVertical: R.dimen.xxs_h, paddingHorizontal: R.dimen.xs_w },
});

interface IconButtonProps {
	name: keyof typeof Icons;
	badge?: number;
	onPress?: () => void;
	colors: ITheme;
	text: string;
}

const IconButton: FC<IconButtonProps> = ({ name, colors, onPress, badge, text }) => {
	const badgeStyle = useStyle(() => [styles.badgeContainer, { backgroundColor: colors.error.t_6 }], [colors.error]);
	return (
		<TouchableOpacity style={styles.iconButtonContainer} onPress={onPress}>
			<View style={{ alignItems: 'center' }}>
				<View>
					<Icon name={name} size={R.dimen.xl_h} color={colors.grays.t_8} />
					{badge !== undefined && (
						<View style={badgeStyle}>
							<Text style={styles.badgeText} heading={'h6'} textColor={colors.white} children={badge.toString()} />
						</View>
					)}
				</View>
				<Spacing space={R.dimen.xxs_h} />
				<Text numberOfLines={1} heading={'h6'} children={text} />
			</View>
		</TouchableOpacity>
	);
};

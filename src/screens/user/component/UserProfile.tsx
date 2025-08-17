import React, { FC, useCallback, useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { userLogout } from '../../../store/user/userAction';
import useReduxSelector from '../../../hooks/useReduxSelector';
import { useDispatch } from 'react-redux';
import Text from '../../../components/commons/Text';
import FastImage from 'react-native-fast-image';
import { getHeight, getWidth } from '../../../utils/responsiveUtil';
import { Spacing } from '../../../components';
import R from '../../../resources';
import useTheme from '../../../hooks/useTheme';
import Icon from '../../../components/commons/icon/Icon';
import Api from '../../../utils/Api';
import NavigationService from '../../../services/NavigationService';

interface UserProfileProps {}

const UserProfile: FC<UserProfileProps> = () => {
	const { colors } = useTheme();
	const { userData } = useReduxSelector(({ user }) => user);
	const dispatch = useDispatch();

	const fetchUserData = useCallback(() => {
		Api.userData(userData!.user.id).then(() => {});
	}, [userData]);

	useEffect(() => {
		fetchUserData();
	}, []);

	return (
		<View style={styles.container}>
			<View style={[styles.subContainer, { backgroundColor: colors.white }]}>
				<View style={styles.imageContainer}>
					<FastImage
						style={styles.image}
						source={{
							uri: userData!.user.avatar ? userData!.user.avatar : 'https://polismevzuat.com/api/resimyok.png',
						}}
					/>
					<Spacing space={R.dimen.l_h} />
					<Text bold>
						{`Merhaba ${userData!.user.displayName} `}
						<Text heading={'h2'}>👋</Text>
					</Text>
				</View>
				<Spacing space={R.dimen.m_h} />

				<UserButton
					icon={'Bookmark'}
					title={'Favorilerim'}
					badge={userData?.userInteractionsCount.numberOfFavoritePosts.toString() ?? '0'}
					onPress={() => NavigationService.navigate('Favorites', { user_id: userData?.user.id ?? 0 })}
				/>
				<Spacing space={R.dimen.s_h} />
				<UserButton
					icon={'Comments'}
					title={'Yorumlarım'}
					badge={userData?.userInteractionsCount.numberOfComments.toString() ?? '0'}
					onPress={() => NavigationService.navigate('Comments', { user_id: userData?.user.id ?? 0 })}
				/>
				<View style={styles.logoutButtonContainer}>
					<LogoutButton onPress={() => dispatch(userLogout())} textColor={colors.white} />
				</View>
			</View>
		</View>
	);
};

export default UserProfile;

const styles = StyleSheet.create({
	container: { flex: 1 },
	subContainer: {
		flex: 1,
		marginVertical: getHeight(12),
		marginHorizontal: getWidth(12),
		paddingVertical: getHeight(12),
		paddingHorizontal: getWidth(12),
		elevation: 2,
		shadowRadius: 10,
		shadowColor: '#9262a3',
		shadowOpacity: 0.5,
		shadowOffset: { height: 10, width: 4 },
	},
	imageContainer: {
		alignItems: 'center',
	},
	image: {
		width: getHeight(80),
		height: getHeight(80),
		borderRadius: getHeight(40),
	},
	logoutButtonContainer: {
		flex: 1,
		justifyContent: 'center',
	},
});

type UserButtonType = {
	icon: 'Bookmark' | 'Comments';
	title: string;
	badge: string;
	onPress: () => void;
};

const UserButton: FC<UserButtonType> = ({ icon, title, badge, onPress }) => {
	const { colors } = useTheme();
	return (
		<Pressable onPress={onPress} style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }, userButtonStyles.container]}>
			<View style={userButtonStyles.subContainer}>
				<Icon name={icon} size={R.dimen.l_h} color={colors.grays.t_7} />
				<Text style={[userButtonStyles.text, { color: colors.black }]} bold={true} children={title} />
			</View>
			<Text
				style={[userButtonStyles.badge, { backgroundColor: colors.grays.t_3, color: colors.grays.t_9 }]}
				bold
				children={badge}
			/>
		</Pressable>
	);
};

const userButtonStyles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		paddingHorizontal: R.dimen.l_w,
	},
	subContainer: { flexDirection: 'row', alignItems: 'center' },
	text: {
		marginLeft: R.dimen.m_w,
		lineHeight: getHeight(48),
		fontSize: R.fontSize.h4,
	},
	badge: {
		width: getWidth(40),
		height: getHeight(22),
		lineHeight: getHeight(22),
		borderRadius: getWidth(10),
		textAlign: 'center',
		fontSize: R.fontSize.h6,
	},
});

type LogoutButtonType = {
	onPress: () => void;
	textColor: string;
};

const LogoutButton: FC<LogoutButtonType> = ({ onPress, textColor }) => {
	return (
		<Pressable onPress={onPress} style={({ pressed }) => [logoutStyles.container, { opacity: pressed ? 0.9 : 1 }]}>
			<Text style={[logoutStyles.text, { color: textColor }]} bold={true} children={'Çıkış Yap'} />
		</Pressable>
	);
};

const logoutStyles = StyleSheet.create({
	container: {
		backgroundColor: '#009DF9',
	},
	text: {
		textAlign: 'center',
		lineHeight: getHeight(48),
		fontSize: R.fontSize.h4,
	},
});

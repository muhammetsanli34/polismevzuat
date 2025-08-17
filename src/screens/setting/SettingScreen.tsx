import React, { FC, useCallback, useEffect, useState } from 'react';
import { Alert, StyleSheet, Switch, TouchableOpacity, View } from 'react-native';
import R from '../../resources';
import useTheme from '../../hooks/useTheme';
import { getHeight } from '../../utils/responsiveUtil';
import Divider from '../../components/commons/Divider';

import Text from '../../components/commons/Text';
import useReduxSelector from '../../hooks/useReduxSelector';
import { setTheme } from '../../store/theme/themeAction';
import { useDispatch } from 'react-redux';
import OneSignal from 'react-native-onesignal';

interface SettingScreenProps {}

const SettingScreen: FC<SettingScreenProps> = (props) => {
	const themeName = useReduxSelector(({ theme }) => theme.themeName);

	const [isNotificationOpened, setNotificationOpened] = useState<boolean>(false);
	const { colors } = useTheme();
	const dispatch = useDispatch();

	useEffect(() => {
		OneSignal.getDeviceState().then((res) => setNotificationOpened(res.isSubscribed));
	}, []);

	const handleTheme = useCallback(() => {
		dispatch(setTheme({ themeName: themeName === 'light' ? 'dark' : 'light' }));
	}, [dispatch, themeName]);

	return (
		<View style={{ flex: 1 }}>
			<View style={styles.container}>
				<ThemeContainer
					backgroundColor={colors.white}
					iconColor={colors.primary.t_10}
					title={'Koyu Tema'}
					isCheck={themeName === 'dark'}
					onPress={handleTheme}
				/>
				<Divider />
				<ThemeContainer
					backgroundColor={colors.white}
					iconColor={colors.primary.t_10}
					title={`Bildirim: ${isNotificationOpened ? 'Açık' : 'Kapalı'}`}
					isCheck={isNotificationOpened}
					onPress={async () => {
						OneSignal.disablePush(isNotificationOpened);
						let message = '';
						if (isNotificationOpened) {
							message = 'Artık bildirim almayacaksınız. Bildirimleri tekrar almak isterseniz buradan açabilirsiniz.';
						} else {
							message = 'En güncel haberler hakkında bildirim almaya onay verdiniz';
						}
						Alert.alert('Bildirim Ayarı', message);

						setNotificationOpened(!isNotificationOpened);
					}}
				/>
			</View>
		</View>
	);
};

export default SettingScreen;

const styles = StyleSheet.create({
	container: { paddingHorizontal: R.dimen.m_w, paddingVertical: R.dimen.m_h },
});

interface IThemeContainer {
	backgroundColor: string;
	iconColor: string;
	title: string;
	isCheck: boolean;
	onPress: () => void;
}

const ThemeContainer: FC<IThemeContainer> = ({ backgroundColor, title, isCheck, onPress, iconColor }) => {
	return (
		<TouchableOpacity
			onPress={onPress}
			style={{
				height: getHeight(48),
				backgroundColor: backgroundColor,
				flexShrink: 1,
				flexDirection: 'row',
				justifyContent: 'space-between',
				alignItems: 'center',
				paddingHorizontal: R.dimen.m_w,
			}}>
			<Text textColor={isCheck ? iconColor : undefined}>{title}</Text>
			<Switch
				value={isCheck}
				onValueChange={onPress}
				trackColor={{ false: '#767577', true: '#81b0ff' }}
				thumbColor={isCheck ? '#009DF9' : '#f4f3f4'}
			/>
		</TouchableOpacity>
	);
};

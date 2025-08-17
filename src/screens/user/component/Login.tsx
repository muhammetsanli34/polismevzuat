import React, { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { getHeight } from '../../../utils/responsiveUtil';
import { Spacing } from '../../../components';
import R from '../../../resources';
import useTheme from '../../../hooks/useTheme';
import { useDispatch } from 'react-redux';
import { userLogin } from '../../../store/user/userAction';
import Text from '../../../components/commons/Text';
import NavigationService from '../../../services/NavigationService';
import LoginRegisterInput from './LoginRegisterInput';

const Login = () => {
	const { colors } = useTheme();
	const dispatch = useDispatch();
	const [username, setUsername] = useState('');
	const [password, setPassword] = useState('');

	const handleSubmitLogin = useCallback(() => {
		dispatch(userLogin(username, password));
	}, [dispatch, password, username]);

	return (
		<ScrollView style={[styles.container, { backgroundColor: colors.white }]}>
			<Text heading={'h1'} bold style={{ textAlign: 'center' }}>
				Giriş Yap
			</Text>
			<View style={{ marginTop: getHeight(30) }}>
				<LoginRegisterInput
					title={'E-posta'}
					colors={colors}
					autoCapitalize={'none'}
					value={username}
					onChangeText={setUsername}
				/>

				<LoginRegisterInput
					title={'Şifre'}
					colors={colors}
					textContentType={'password'}
					secureTextEntry={true}
					returnKeyType={'done'}
					value={password}
					onChangeText={setPassword}
					onSubmitEditing={handleSubmitLogin}
				/>

				<Pressable
					style={({ pressed }) => ({
						opacity: pressed ? 0.9 : 1,
						backgroundColor: '#009DF9',
					})}
					onPress={handleSubmitLogin}>
					<Text
						style={[
							styles.signinText,
							{
								color: colors.grays.t_1,
							},
						]}
						bold={true}>
						Giriş Yap
					</Text>
				</Pressable>
				<Spacing space={R.dimen.l_h} />
				<Pressable onPress={() => NavigationService.navigate('Register')}>
					<Text style={styles.registerText} bold>
						Kaydınız yok mu? <Text style={{ textDecorationLine: 'underline' }}>Kayıt olun.</Text>
					</Text>
				</Pressable>
			</View>
		</ScrollView>
	);
};

export default Login;

const styles = StyleSheet.create({
	container: { flex: 1, paddingHorizontal: R.dimen.m_w, paddingVertical: R.dimen.m_h },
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
	button: {
		borderRadius: 3,
		width: '100%',
		height: getHeight(48),
		marginTop: R.dimen.m_h / 2,
		...R.palette.centerView,
	},
	signinText: {
		textAlign: 'center',
		lineHeight: getHeight(48),
		fontSize: R.fontSize.h4,
	},
	registerText: { textAlign: 'center' },
});

import React, { FC, Fragment, useCallback, useRef, useState } from 'react';
import {
	Alert,
	Pressable,
	ScrollView,
	StyleSheet,
	TextInput,
	TextInputProps,
	TouchableOpacity,
	View,
} from 'react-native';
import { getHeight } from '../../../utils/responsiveUtil';
import { Spacing } from '../../../components';
import R from '../../../resources';
import useTheme from '../../../hooks/useTheme';
import { useDispatch } from 'react-redux';
import { userRegister } from '../../../store/user/userAction';
import Text from '../../../components/commons/Text';
import { ITheme } from '../../../store/theme/ThemeTypes';
import NavigationService from '../../../services/NavigationService';
import Icon from '../../../components/commons/icon/Icon';

const emailRegex =
	/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

const RegisterScreen = () => {
	const { colors } = useTheme();
	const dispatch = useDispatch();
	const [name, setName] = useState('');
	const [surname, setSurname] = useState('');
	const [username, setUsername] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [passwordAgain, setPasswordAgain] = useState('');
	const [isChecked, setChecked] = useState(false);

	const refName = useRef<TextInput>(null);
	const refSurname = useRef<TextInput>(null);
	const refUsername = useRef<TextInput>(null);
	const refEmail = useRef<TextInput>(null);
	const refPassword = useRef<TextInput>(null);
	const refPasswordAgain = useRef<TextInput>(null);

	const handleSubmitRegister = useCallback(() => {
		let alert = '';
		if (password.length < 8 || passwordAgain.length < 8) {
			alert = 'Şifreniz en az 8 karakter olmalı';
			refPassword.current?.focus();
		} else if (password !== passwordAgain) {
			alert = 'Şifreleriniz eşleşmiyor';
			refPassword.current?.focus();
		} else if (name.length < 3) {
			alert = 'Adınız 3 karakter veya daha fazla olmalı';
			refName.current?.focus();
		} else if (surname.length < 3) {
			alert = 'Soyadınız 3 karakter veya daha fazla olmalı';
			refSurname.current?.focus();
		} else if (username.length < 6) {
			alert = 'Kullanıcı adınız 6 karakter veya daha fazla olmalı';
			refUsername.current?.focus();
		} else if (email.length < 3 || !new RegExp(emailRegex).test(email)) {
			alert = 'E-posta adresinizi kontrol ediniz';
			refEmail.current?.focus();
		} else if (!isChecked) {
			alert = 'Sözleşmeyi okuyup, onaylayınız';
		}

		if (alert.length > 0) {
			Alert.alert('Uyarı', alert, [{ text: 'Tamam' }]);
			return;
		}

		dispatch(userRegister(name, surname, username, email, password, passwordAgain));
	}, [dispatch, email, isChecked, name, password, passwordAgain, surname, username]);

	return (
		<ScrollView keyboardShouldPersistTaps={'always'} style={[styles.container, { backgroundColor: colors.white }]}>
			<Text heading={'h1'} bold style={{ textAlign: 'center' }}>
				Kayıt Ol
			</Text>
			<View style={{ marginTop: getHeight(30) }}>
				<View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
					<View style={{ width: '45%' }}>
						<RegisterInput
							ref={refName}
							title={'Adınız'}
							colors={colors}
							value={name}
							onChangeText={setName}
							onSubmitEditing={() => refSurname?.current?.focus()}
						/>
					</View>
					<View style={{ width: '45%' }}>
						<RegisterInput
							ref={refSurname}
							title={'Soyadınız'}
							colors={colors}
							value={surname}
							onChangeText={setSurname}
							onSubmitEditing={() => refUsername?.current?.focus()}
						/>
					</View>
				</View>

				<RegisterInput
					ref={refUsername}
					title={'Kullanıcı Adınız'}
					colors={colors}
					value={username}
					onChangeText={setUsername}
					onSubmitEditing={() => refEmail?.current?.focus()}
				/>
				<RegisterInput
					ref={refEmail}
					title={'E-posta Adresiniz'}
					colors={colors}
					value={email}
					onChangeText={setEmail}
					onSubmitEditing={() => refPassword?.current?.focus()}
				/>

				<RegisterInput
					ref={refPassword}
					title={'Şifre'}
					colors={colors}
					secureTextEntry={true}
					value={password}
					onChangeText={setPassword}
					onSubmitEditing={() => refPasswordAgain?.current?.focus()}
				/>

				<RegisterInput
					ref={refPasswordAgain}
					title={'Şifre (Tekrar)'}
					colors={colors}
					secureTextEntry={true}
					value={passwordAgain}
					onChangeText={setPasswordAgain}
					onSubmitEditing={handleSubmitRegister}
					returnKeyType={'done'}
				/>

				<View style={styles.agreementContainer}>
					<TouchableOpacity
						style={[styles.checkedButton, { borderColor: colors.grays.t_8 }]}
						onPress={() => setChecked((x) => !x)}>
						{isChecked && <Icon name={'Check'} size={R.dimen.s_h} color={colors.success.t_5} />}
					</TouchableOpacity>
					<TouchableOpacity
						style={{ flex: 1, justifyContent: 'center' }}
						onPress={() =>
							NavigationService.navigate('WebView', {
								uri: 'https://polismevzuat.com/bilgilendirme/kullanici-sozlesmesi/',
							})
						}>
						<Text heading={'h6'} textColor={colors.grays.t_8} children={'Sözleşmeyi Okudum, Onaylıyorum'} />
					</TouchableOpacity>
				</View>

				<Spacing space={R.dimen.l_h + R.dimen.xs_h} />

				<Pressable
					style={({ pressed }) => ({
						opacity: pressed ? 0.9 : 1,
						backgroundColor: '#009DF9',
					})}
					onPress={handleSubmitRegister}>
					<Text
						style={[
							styles.signinText,
							{
								color: colors.grays.t_1,
							},
						]}
						bold={true}>
						Kayıt Ol
					</Text>
				</Pressable>
			</View>
		</ScrollView>
	);
};

export default RegisterScreen;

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
	agreementContainer: {
		flex: 1,
		flexDirection: 'row',
	},
	checkedButton: {
		borderWidth: 1,
		height: getHeight(18),
		width: getHeight(18),
		marginRight: R.dimen.m_w,
		...R.palette.centerView,
	},
});

interface IRegisterInput extends TextInputProps {
	title: string;
	colors: ITheme;
}

const RegisterInput = React.forwardRef<TextInput, IRegisterInput>(({ title, colors, ...props }, ref) => {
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

import React from 'react';
import { LinkingOptions, NavigationContainer, Theme } from '@react-navigation/native';
import StackNavigator from './stack/StackNavigator';
import { navigationRef } from '../services/NavigationService';
import useTheme from '../hooks/useTheme';
import { Platform, StatusBar, View } from 'react-native';

const linking: LinkingOptions = {
	prefixes: ['polismevzuat://', 'https://polismevzuat.com', 'https://www.polismevzuat.com'],
	config: {
		initialRouteName: 'App',
		screens: {
			Read: ':postName',
		},
	},
};

const Router = () => {
	const { colors, themeName } = useTheme();
	const { grays, primary, error, white } = colors;
	const navigationTheme: Theme = {
		dark: themeName === 'dark',
		colors: {
			background: grays.t_2,
			border: Platform.OS === 'android' ? undefined : grays.t_3,
			card: white,
			notification: error.t_9,
			primary: primary.t_10,
			text: grays.t_12,
		},
	};

	return (
		<View style={{ flex: 1 }}>
			<StatusBar backgroundColor={white} barStyle={'dark-content'} />
			<NavigationContainer theme={navigationTheme} ref={navigationRef} linking={linking}>
				<StackNavigator />
			</NavigationContainer>
		</View>
	);
};

export default Router;

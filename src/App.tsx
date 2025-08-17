import React, { useEffect } from 'react';
import Router from './router/Router';
import AxiosService from './services/AxiosService';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate as PersistProvider } from 'redux-persist/integration/react';
import { persistor, store } from './store/configureStore';
import StatusBar from './components/commons/StatusBar';
import CodePush from 'react-native-code-push';
import { codePushConfig } from './helpers/codePushConfig';
import OneSignal from 'react-native-onesignal';
import Search from './components/search';

AxiosService.init();

const App = () => {
	useEffect(() => {
		OneSignal.setLogLevel(6, 0);
		OneSignal.setAppId('041c6d2d-0af8-493e-ae5c-3c4c4c201315');
		/*
		Appearance.addChangeListener((preferences) => {
			dispatch({ type: 'SET_THEME', payload: preferences.colorScheme?.includes('dark') ? 'dark' : 'light' ?? 'light' });
		});
*/
	}, []);

	return (
		<ReduxProvider store={store}>
			<PersistProvider loading={null} persistor={persistor}>
				<Router />
				<StatusBar />
				<Search />
			</PersistProvider>
		</ReduxProvider>
	);
};

const AppContainer = __DEV__ ? App : CodePush(codePushConfig)(App);

export default AppContainer;

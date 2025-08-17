import React from 'react';
import { StatusBar as RNStatusBar } from 'react-native';
import useTheme from '../../../hooks/useTheme';

const StatusBar = () => {
	const { themeName } = useTheme();
	return <RNStatusBar barStyle={themeName.includes('dark') ? 'light-content' : 'dark-content'} />;
};

export default StatusBar;

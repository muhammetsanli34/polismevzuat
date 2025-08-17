import React, { useEffect } from 'react';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import StoryView from '../../screens/story';
import { RootStackParamList } from '../types/RootStackNavigatorTypes';
import FastImage from 'react-native-fast-image';
import { getHeight, getWidth } from '../../utils/responsiveUtil';
import ReadScreen from '../../screens/read';
import { HeaderIcon } from '../component';
import { DrawerNavigator } from '../drawer';
import CategoryScreen from '../../screens/category';
import VideoScreen from '../../screens/read/VideoScreen';
import NavigationService from '../../services/NavigationService';
import SearchScreen from '../../screens/search';
import R from '../../resources';
import WebviewScreen from '../../screens/webview/WebviewScreen';
import { useDispatch } from 'react-redux';
import { setSearchPage } from '../../store/home/homeAction';
import UserScreen from '../../screens/user';
import RegisterScreen from '../../screens/user/register';
import SettingScreen from '../../screens/setting';
import SplashScreen from 'react-native-splash-screen';
import FavoritesScreen from '../../screens/user/favorites';
import CommentsScreen from '../../screens/user/comments';
import ApplicationsScreen from '../../screens/applications';

const RootStack = createStackNavigator<RootStackParamList>();

const StackNavigator = () => {
	const dispatch = useDispatch();

	useEffect(() => {
		SplashScreen.hide();
	}, []);

	return (
		<RootStack.Navigator
			// initialRouteName={'Applications'}
			screenOptions={{
				headerBackTitle: 'Geri',
				headerTitle: () => <HeaderLogo />,
				headerTitleAlign: 'center',
			}}>
			<RootStack.Screen
				name={'App'}
				component={DrawerNavigator}
				options={{
					title: 'Anasayfa',
					headerLeft: () => <HeaderIcon icon={'Hamburger'} onPress={() => NavigationService.drawerToggle()} />,
					headerRight: () => (
						<HeaderIcon icon={'Search'} iconSize={R.dimen.xl_h - 4} onPress={() => dispatch(setSearchPage())} />
					),
				}}
			/>
			<RootStack.Screen
				name={'Story'}
				component={StoryView}
				options={{
					headerShown: false,
					...TransitionPresets.ModalSlideFromBottomIOS,
				}}
			/>
			<RootStack.Screen
				name={'Read'}
				component={ReadScreen}
				options={{
					headerRight: () => (
						<HeaderIcon
							icon={'Home'}
							style={{ paddingHorizontal: R.dimen.xs_w }}
							onPress={() => NavigationService.reset()}
						/>
					),
					...TransitionPresets.SlideFromRightIOS,
				}}
			/>
			<RootStack.Screen
				name={'Video'}
				component={VideoScreen}
				options={{
					...TransitionPresets.SlideFromRightIOS,
				}}
			/>
			<RootStack.Screen
				name={'Category'}
				component={CategoryScreen}
				options={{
					...TransitionPresets.SlideFromRightIOS,
				}}
			/>
			<RootStack.Screen
				name={'Search'}
				component={SearchScreen}
				options={{
					...TransitionPresets.RevealFromBottomAndroid,
				}}
			/>
			<RootStack.Screen
				name={'WebView'}
				component={WebviewScreen}
				options={{
					...TransitionPresets.ModalTransition,
				}}
			/>
			<RootStack.Screen
				name={'User'}
				component={UserScreen}
				options={{
					...TransitionPresets.SlideFromRightIOS,
				}}
			/>
			<RootStack.Screen
				name={'Register'}
				component={RegisterScreen}
				options={{
					...TransitionPresets.FadeFromBottomAndroid,
				}}
			/>
			<RootStack.Screen
				name={'Setting'}
				component={SettingScreen}
				options={{
					...TransitionPresets.SlideFromRightIOS,
				}}
			/>
			<RootStack.Screen
				name={'Applications'}
				component={ApplicationsScreen}
				options={{
					...TransitionPresets.SlideFromRightIOS,
				}}
			/>
			<RootStack.Screen
				name={'Favorites'}
				component={FavoritesScreen}
				options={{
					...TransitionPresets.SlideFromRightIOS,
				}}
			/>
			<RootStack.Screen
				name={'Comments'}
				component={CommentsScreen}
				options={{
					...TransitionPresets.SlideFromRightIOS,
				}}
			/>
		</RootStack.Navigator>
	);
};

export default StackNavigator;

const HeaderLogo = () => (
	<FastImage
		resizeMode={FastImage.resizeMode.contain}
		style={{ width: getWidth(180), height: getHeight(37) }}
		source={require('../../assets/img/logo.png')}
	/>
);

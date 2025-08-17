import { CommonActions, DrawerActions, NavigationContainerRef, StackActions } from '@react-navigation/native';
import React from 'react';
import { RootStackParamList } from '../router/types/RootStackNavigatorTypes';

type AllRouter = RootStackParamList;

type RouterName = keyof AllRouter;
type RouteParams = AllRouter[keyof AllRouter];

export const navigationRef = React.createRef<NavigationContainerRef>();

const navigate = (name: RouterName, params?: RouteParams) => {
	navigationRef.current?.navigate(name, params);
};

const push = (name: RouterName, params?: RouteParams) => {
	const _push = StackActions.push(name, params);
	navigationRef.current?.dispatch(_push);
};

const drawerToggle = () => {
	navigationRef.current?.dispatch(DrawerActions.toggleDrawer());
};

const goBack = () => navigationRef.current?.goBack();

const reset = () => {
	navigationRef.current?.dispatch(
		CommonActions.reset({
			index: 1,
			routes: [{ name: 'App' }],
		}),
	);
};

export default { navigate, goBack, push, drawerToggle, reset };

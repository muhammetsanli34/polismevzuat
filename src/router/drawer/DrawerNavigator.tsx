import React from 'react';
import FeedScreen from '../../screens/feed';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { DrawerContent } from '../component';

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
	return (
		<Drawer.Navigator drawerStyle={{ width: '100%' }} drawerContent={(props) => <DrawerContent {...props} />}>
			<Drawer.Screen name={'Feed'} component={FeedScreen} />
		</Drawer.Navigator>
	);
};

export default DrawerNavigator;

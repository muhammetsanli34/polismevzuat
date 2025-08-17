import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { NavigationProps } from './RouterTypes';
import { BaseResponse, StoryType } from '../../utils/ApiRequestTypes';

type RootStackParamList = {
	App: undefined;
	Feed: undefined;
	Story: {
		story: StoryType[];
		index?: number;
	};
	Read: {
		data?: BaseResponse;
		categoryName?: string;
		postName?: string;
	};
	Category: {
		category: string;
		categoryType?: 'normal' | 'video' | 'photo';
		categoryName: string;
	};
	Video: {
		data: BaseResponse;
	};
	Search: {
		searchText?: string;
	};
	WebView: {
		uri: string;
	};
	User: undefined;
	Register: undefined;
	Setting: undefined;
	Applications: undefined;
	Comments: {
		user_id: number;
	};
	Favorites: {
		user_id: number;
	};
};
type RootStackRoutes = keyof RootStackParamList;

type RootStackNavigationProp<P extends RootStackRoutes> = StackNavigationProp<RootStackParamList, P>;
type RootStackRouteProp<P extends RootStackRoutes> = RouteProp<RootStackParamList, P>;
type RootStackScreen<P extends RootStackRoutes> = NavigationProps<RootStackNavigationProp<P>, RootStackRouteProp<P>>;

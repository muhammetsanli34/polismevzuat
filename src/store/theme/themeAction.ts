import { ActionParams, ThunkAction } from './ThemeTypes';

export const setTheme =
	({ themeName }: ActionParams): ThunkAction =>
	(dispatch) => {
		dispatch({ type: 'SET_THEME', payload: themeName });
	};

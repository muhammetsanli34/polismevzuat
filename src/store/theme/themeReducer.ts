import themes from '../../resources/theme';
import { ReducerState, ReducerType } from './ThemeTypes';

const initialState: ReducerState = {
	themeName: 'light',
	colors: themes.light,
};
const themeReducer: ReducerType = (state = initialState, action) => {
	switch (action.type) {
		case 'SET_THEME':
			action.payload && (state = { themeName: action.payload, colors: themes[action.payload] });
			break;
		default:
			return state;
	}
	return { ...state };
};
export default themeReducer;

import { ReducerState, ReducerType } from './homeTypes';

const initialState: ReducerState = {
	homepage: undefined,
	searchActive: false,
};
const homeReducer: ReducerType = (state = initialState, action) => {
	switch (action.type) {
		case 'SET_HOMEPAGE_DATA':
			return { ...state, homepage: action.payload };
		case 'SET_SEARCH_PAGE':
			return { ...state, searchActive: !state.searchActive };
		default:
			return state;
	}
};
export default homeReducer;

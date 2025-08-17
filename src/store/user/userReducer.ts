import { ReducerState, ReducerType } from './userTypes';

const initialState: ReducerState = {
	isLogin: false,
	userData: undefined,
};
const userReducer: ReducerType = (state = initialState, action) => {
	switch (action.type) {
		case 'USER_LOGIN':
			return { ...state, isLogin: true };
		case 'USER_DATA':
			return { ...state, userData: action.payload };
		case 'USER_LOGOUT':
			return { ...state, isLogin: false, userData: undefined };
		default:
			return state;
	}
};
export default userReducer;

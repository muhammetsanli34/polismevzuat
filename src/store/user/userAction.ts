import { ThunkAction } from './userTypes';
import Api from '../../utils/Api';
import NavigationService from '../../services/NavigationService';

export const userLogin =
	(username: string, password: string): ThunkAction =>
	(dispatch) => {
		Api.login(username, password).then((res) => {
			console.log(res);
			dispatch({ type: 'USER_DATA', payload: res });
			dispatch({ type: 'USER_LOGIN', payload: true });
		});
	};
export const userRegister =
	(
		name: string,
		surname: string,
		username: string,
		email: string,
		password: string,
		passwordAgain: string,
	): ThunkAction =>
	(dispatch) => {
		Api.register(name, surname, username, email, password, passwordAgain).then((res) => {
			console.log(res);
			dispatch({ type: 'USER_DATA', payload: res });
			dispatch({ type: 'USER_LOGIN', payload: true });
			NavigationService.goBack();
		});
	};

export const userLogout = (): ThunkAction => (dispatch) => {
	dispatch({ type: 'USER_LOGOUT' });
};

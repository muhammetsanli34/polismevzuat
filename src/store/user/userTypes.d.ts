import { Reducer } from 'redux';
import { ThunkAction as ThunkA } from 'redux-thunk';
import { AllReduxState } from '../ReduxTypes';
import { LoginDataType } from '../../utils/Api';

/**
 * bu parametreler useDispatch()
 * hookundan gelen dispatchin icine verdigimiz
 * fonksiyonun aldigi parametreler
 */
interface ActionParams {}

/**
 * Bu tip dispatch fonksiyonunu
 * parametre olarak alan
 * fonksiyonu donduren fonksiyonun tipi
 */
type ThunkAction<RT = void> = ThunkA<RT, AllReduxState, unknown, Actions>;

/**
 * Ilgili reducer fonksiyonunun tipi
 */
type ReducerType = Reducer<ReducerState, Actions>;
/**
 * Ilgili redux state
 */
interface ReducerState {
	isLogin: boolean;
	userData: LoginDataType | undefined;
}

// Action Tipleri
type UserLoginAction = { type: 'USER_LOGIN'; payload?: boolean };
type UserDataAction = { type: 'USER_DATA'; payload?: any };
type LogoutAction = { type: 'USER_LOGOUT' };

type Actions = UserLoginAction | UserDataAction | LogoutAction;

////////////////////////////////////////////////////

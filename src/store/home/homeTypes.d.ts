import { Reducer } from 'redux';
import { ThunkAction as ThunkA } from 'redux-thunk';
import { AllReduxState } from '../ReduxTypes';
import { HomepageResponse } from '../../utils/ApiRequestTypes';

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
 * Ilgili redux statei
 */
interface ReducerState {
	homepage: HomepageResponse | undefined;
	searchActive: boolean;
}

// Action Tipleri
type SetHomepageDataAction = { type: 'SET_HOMEPAGE_DATA'; payload?: HomepageResponse | undefined };
type SetSearchPageAction = { type: 'SET_SEARCH_PAGE' };

type Actions = SetHomepageDataAction | SetSearchPageAction;

////////////////////////////////////////////////////

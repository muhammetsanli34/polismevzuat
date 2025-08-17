import { Reducer } from 'redux';
import { ThunkAction as ThunkA } from 'redux-thunk';
import themes from '../../resources/theme';
import { AllReduxState } from '../ReduxTypes';

/**
 * bu parametreler useDispatch()
 * hookundan gelen dispatchin icine verdigimiz
 * fonksiyonun aldigi parametreler
 */
interface ActionParams {
	themeName: ThemeNames;
}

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
	themeName: ThemeNames;
	colors: ITheme;
}

// Action Tipleri
type SetThemeAction = { type: 'SET_THEME'; payload?: ThemeNames };

type Actions = SetThemeAction;

////////////////////////////////////////////////////

///////////////////////////////////////////////////

interface ITheme {
	primary: IColorShades;
	secondary: IColorShades;
	accent: IColorShades;
	grays: IColorShades;
	error: IColorShades;
	success: IColorShades;
	warning: IColorShades;

	white: string;
	black: string;
}

type ThemeNames = keyof typeof themes;

type ThemeColorGenerator = (color: string, darkMode?: boolean, step?: number) => IColorShades;

type ColorShade = keyof IColorShades;
type ColorName = keyof Omit<ITheme, 'white' | 'black'>;

interface IColorShades {
	t_1: string;
	t_2: string;
	t_3: string;
	t_4: string;
	t_5: string;
	t_6: string;
	t_7: string;
	t_8: string;
	t_9: string;
	t_10: string;
	t_11: string;
	t_12: string;
	t_13: string;
}

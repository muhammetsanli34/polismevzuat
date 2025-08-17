import { ThunkAction } from './homeTypes';
import Api from '../../utils/Api';

export const getHomepage = (): ThunkAction => (dispatch) => {
	Api.getHomepage().then((res) => {
		dispatch({ type: 'SET_HOMEPAGE_DATA', payload: res });
	});
};

export const setSearchPage = (): ThunkAction => (dispatch) => {
	dispatch({ type: 'SET_SEARCH_PAGE' });
};

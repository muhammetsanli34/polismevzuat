import { applyMiddleware, combineReducers, createStore } from 'redux';
import AsyncStorage from '@react-native-community/async-storage';
import { persistReducer, persistStore } from 'redux-persist';
import thunk from 'redux-thunk';
import { composeWithDevTools } from 'redux-devtools-extension';
import { PersistConfig } from 'redux-persist/es/types';
import { AllActions, AllReduxState } from './ReduxTypes';
import themeReducer from './theme/themeReducer';
import homeReducer from './home/homeReducer';
import userReducer from './user/userReducer';

const rootReducer = combineReducers({
	theme: themeReducer,
	home: homeReducer,
	user: userReducer,
});

const persistConfig: PersistConfig<AllReduxState> = {
	key: 'rootPolisMevzuat',
	storage: AsyncStorage,
	// blacklist: []
};

const middlewares = [thunk];

const reducer = persistReducer<AllReduxState, AllActions>(persistConfig, rootReducer);
const enhancer = composeWithDevTools(applyMiddleware(...middlewares));
const store = createStore(reducer, enhancer);

const persistor = persistStore(store);
const getReduxState = () => store.getState();
const dispatch = store.dispatch;

export { store, persistor, rootReducer, getReduxState, dispatch };

import { rootReducer } from './configureStore';
import { Actions as ThemeActions } from './theme/themeTypes';
import { Actions as HomepageActions } from './home/homeTypes';
import { Actions as UserActions } from './user/userTypes';

type AllReduxState = ReturnType<typeof rootReducer>;

type AllActions = ThemeActions | HomepageActions | UserActions;

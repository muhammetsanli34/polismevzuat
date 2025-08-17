import { shallowEqual, useSelector } from 'react-redux';
import { AllReduxState } from '../store/ReduxTypes';
import { ReducerState } from '../store/theme/ThemeTypes';

export default () => useSelector<AllReduxState, ReducerState>(({ theme }) => theme, shallowEqual);

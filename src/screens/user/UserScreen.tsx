import React, { FC } from 'react';
import useReduxSelector from '../../hooks/useReduxSelector';
import Login from './component/Login';
import UserProfile from './component/UserProfile';

interface UserScreenProps {}

const UserScreen: FC<UserScreenProps> = () => {
	const { isLogin } = useReduxSelector(({ user }) => user);

	if (isLogin) {
		return <UserProfile />;
	}

	return <Login />;
};

export default UserScreen;

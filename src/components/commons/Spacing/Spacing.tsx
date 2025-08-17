import React from 'react';
import { View } from 'react-native';
import R from '../../../resources';

type SpacingProps = { space?: string | number };

const Spacing = ({ space = R.dimen.xxs_h }: SpacingProps) => {
	return <View style={{ height: space, width: space }} />;
};

export default Spacing;

import React, { FC } from 'react';
import * as Icons from '../../../assets/icons';
import R from '../../../resources';

export interface IconProps {
	name: keyof typeof Icons;
	color?: string;
	size?: number;
}

const Icon: FC<IconProps> = ({ name, color = 'black', size = R.dimen.xl_h }) => {
	const XIcon = Icons[name];
	return <XIcon size={size} color={color} />;
};

export default Icon;

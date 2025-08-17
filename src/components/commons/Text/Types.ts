import { ReactNode } from 'react';
import type { TextProps as RNTextProps } from 'react-native';
import R from '../../../resources';

export interface TextProps extends RNTextProps {
	heading?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
	fonts?: keyof typeof R.fonts;
	flex?: number;
	children?: string | ReactNode[];
	bold?: boolean;
	textColor?: string;
}

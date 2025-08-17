import React, { FC } from 'react';
import { StyleSheet } from 'react-native';
import { getHeight } from '../../utils/responsiveUtil';
import FastImage from 'react-native-fast-image';

interface UnderSliderProps {
	uri: string;
}

const UnderSlide: FC<UnderSliderProps> = ({ uri }) => {
	return (
		<FastImage
			style={styles.container}
			resizeMode={FastImage.resizeMode.stretch}
			source={{ uri: uri ? uri : 'https://polismevzuat.com/api/resimyok.png' }}
		/>
	);
};

export default UnderSlide;

const styles = StyleSheet.create({
	container: {
		height: getHeight(70),
		width: '100%',
		alignSelf: 'center',
	},
});

import React, { FC, useCallback, useMemo, useRef, useState } from 'react';
import { Alert, ListRenderItem, Pressable, StyleSheet, View } from 'react-native';
import Carousel, { Pagination } from 'react-native-snap-carousel';
import R from '../../resources';
import { getHeight } from '../../utils/responsiveUtil';
import { CategoryType, SliderType } from '../../utils/ApiRequestTypes';
import FastImage from 'react-native-fast-image';
import useTheme from '../../hooks/useTheme';
import NavigationService from '../../services/NavigationService';

type SliderDataType = SliderType | CategoryType;

interface SliderProps {
	data: SliderDataType[];
	inlineDots?: boolean;
}

const Slider: FC<SliderProps> = ({ data, inlineDots = false }) => {
	const { colors } = useTheme();
	const [dotIndex, setDotIndex] = useState(0);
	const sliders = useMemo(() => data, [data]);
	const carouselRef = useRef<Carousel<SliderDataType>>(null);

	const _animatedStyles = useCallback(() => {
		return {
			transform: [
				{
					rotate: '0deg',
				},
			],
		};
	}, []);

	const _renderItem: ListRenderItem<SliderDataType> = ({ item }) => {
		return (
			<Pressable
				style={{ backgroundColor: colors.white }}
				onPress={() => NavigationService.navigate('Read', { data: item })}>
				<FastImage
					resizeMode={FastImage.resizeMode.cover}
					source={{ uri: item.image ? item.image : 'https://polismevzuat.com/api/resimyok.png' }}
					style={styles.image}
				/>
			</Pressable>
		);
	};

	return (
		<View>
			<Carousel
				ref={carouselRef}
				data={sliders}
				renderItem={_renderItem}
				onSnapToItem={setDotIndex}
				sliderWidth={R.dimen.width}
				itemWidth={R.dimen.width}
				loop={true}
				autoplay={true}
				enableSnap={true}
				pagingEnabled={true}
				autoplayInterval={5000}
				slideInterpolatedStyle={_animatedStyles}
			/>
			<Pagination
				activeDotIndex={dotIndex}
				dotsLength={data.length}
				containerStyle={[
					styles.paginationContainerStyle,
					{ backgroundColor: colors.white },
					inlineDots && {
						position: 'absolute',
						bottom: 0,
						right: R.dimen.m_w,
						justifyContent: 'flex-end',
						backgroundColor: 'transparent',
					},
				]}
				dotStyle={[styles.paginationDotStyle, { backgroundColor: inlineDots ? colors.grays.t_1 : colors.grays.t_12 }]}
				dotContainerStyle={styles.paginationDotContainer}
				inactiveDotOpacity={0.4}
				inactiveDotScale={0.6}
				carouselRef={carouselRef as unknown as Carousel<SliderDataType>}
				tappableDots={true}
			/>
		</View>
	);
};

export default Slider;

const styles = StyleSheet.create({
	paginationContainerStyle: {
		paddingHorizontal: 0,
		paddingVertical: 0,
		height: getHeight(24),
		width: R.dimen.width,
	},
	paginationDotStyle: {
		width: R.dimen.s_w,
		height: R.dimen.s_w,
		borderRadius: R.dimen.s_w / 2,
	},
	paginationDotContainer: { marginHorizontal: R.dimen.xs_w },
	image: { height: getHeight(240), width: R.dimen.width },
});

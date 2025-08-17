import React, { FC, useMemo, useRef } from 'react';
import { RootStackScreen } from '../../router/types/RootStackNavigatorTypes';
import R from '../../resources';
import Carousel, { getInputRangeFromIndexes } from 'react-native-snap-carousel';
import { StoryType } from '../../utils/ApiRequestTypes';
import { Alert, ListRenderItem, Platform, Pressable, StatusBar, StyleSheet, View } from 'react-native';
import FastImage from 'react-native-fast-image';
import { getHeight } from '../../utils/responsiveUtil';
import Icon from '../../components/commons/icon/Icon';
import Text from '../../components/commons/Text';
import NavigationService from '../../services/NavigationService';

interface StoryViewProps extends RootStackScreen<'Story'> {}

function toRadians(angle) {
	return angle * (Math.PI / 180);
}

const width = R.dimen.width;
const POSITION = Platform.OS === 'ios' ? 2 : 1.5;
const ZOOM = Math.sin(toRadians(65));
const MARGIN25 = (width - 320) / 31.3 + 7;
const MARGIN50 = (width - 320) / 23.5 + 13;
const MARGIN100 = (width - 320) / 47 + 5;

const StoryView: FC<StoryViewProps> = (props) => {
	// const { colors } = useTheme();

	const story = useMemo(() => props.route.params.story, [props.route.params.story]);
	// const [dotIndex, setPosition] = useState(index);
	const _carouselRef = useRef<Carousel<StoryType>>(null);

	const _scrollInterpolator = (index, carouselProps) => {
		const range = [1, 0, -1];
		const inputRange = getInputRangeFromIndexes(range, index, carouselProps);
		const outputRange = range;

		return { inputRange, outputRange };
	};

	const _animatedStyles = (i, scrollX, _carouselProps) => {
		return {
			transform: [
				{
					perspective: 2 * width,
				},
				{
					translateX: scrollX.interpolate({
						inputRange: [-1, 0, 1],
						outputRange: [width / POSITION, 0, -width / POSITION],
					}),
				},
				{
					rotateY: scrollX.interpolate({
						inputRange: [-1, 0, 1],
						outputRange: ['-90deg', '0deg', '90deg'],
					}),
				},
				{
					scale: scrollX.interpolate({
						inputRange: [-1, -0.5, 0, 0.5, 1],
						outputRange: [1, ZOOM, 1, ZOOM, 1],
					}),
				},
				{
					translateX: scrollX.interpolate({
						inputRange: [-1, -0.75, -0.5, 0, 0.5, 0.75, 1],
						outputRange: [
							-width / POSITION + MARGIN100,
							(-width * ZOOM * 0.75) / POSITION + MARGIN25,
							(-width * ZOOM * 0.5) / POSITION + MARGIN50,
							0,
							(width * ZOOM * 0.5) / POSITION - MARGIN50,
							(width * ZOOM * 0.75) / POSITION - MARGIN25,
							width / POSITION - MARGIN100,
						],
					}),
				},
			],
			opacity: scrollX.interpolate({
				inputRange: [-1, -0.5, 0.5, 1],
				outputRange: [0.8, 1, 1, 0.8],
			}),
		};
	};
	const _renderItem: ListRenderItem<StoryType> = ({ item }) => {
		return (
			<React.Fragment>
				<View style={styles.buttonConteiner}>
					<Pressable style={styles.backButton} onPress={() => props.navigation.goBack()}>
						<Icon name={'CircleLeft'} color={'white'} size={R.dimen.xxl_h} />
					</Pressable>
					<Pressable
						style={styles.button}
						onPress={() => {
							NavigationService.navigate('Read', { data: item });
						}}>
						<Text textColor={'black'} heading={'h3'}>
							Haberi Oku
						</Text>
					</Pressable>
				</View>
				<FastImage
					resizeMode={FastImage.resizeMode.contain}
					source={{ uri: item.image ? item.image : 'https://polismevzuat.com/api/resimyok.png' }}
					style={styles.image}
				/>
				<Text style={styles.text} textColor={'white'} heading={'h4'} fonts={'medium'}>
					{item.title}
				</Text>
				<Pressable
					onPress={() => _carouselRef.current?.snapToPrev()}
					style={{
						position: 'absolute',
						top: 0,
						left: 0,
						width: '50%',
						height: R.dimen.height,
						backgroundColor: 'transparent',
					}}
				/>
				<Pressable
					onPress={() => _carouselRef.current?.snapToNext()}
					style={{
						position: 'absolute',
						top: 0,
						right: 0,
						width: '50%',
						height: R.dimen.height,
						backgroundColor: 'transparent',
					}}
				/>
			</React.Fragment>
		);
	};

	return (
		<View style={{ flex: 1, backgroundColor: 'black' }}>
			<StatusBar backgroundColor={'black'} barStyle={'light-content'} />
			<Carousel
				ref={_carouselRef}
				slideStyle={R.palette.centerView}
				data={story}
				renderItem={_renderItem}
				// onSnapToItem={setPosition}
				sliderWidth={R.dimen.width}
				itemWidth={R.dimen.width}
				loop={true}
				autoplay={true}
				lockScrollWhileSnapping={true}
				enableMomentum={false}
				slideInterpolatedStyle={_animatedStyles}
				scrollInterpolator={_scrollInterpolator}
				autoplayInterval={4000}
			/>
		</View>
	);
};

export default StoryView;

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
	buttonConteiner: {
		position: 'absolute',
		left: 0,
		right: 0,
		top: 40,
		alignItems: 'center',
		zIndex: 1,
	},
	button: {
		alignItems: 'center',
		width: '40%',
		borderRadius: 6,
		backgroundColor: 'white',
		padding: 6,
	},
	image: { height: '100%', width: R.dimen.width },
	text: {
		flex: 1,
		textAlign: 'center',
		position: 'absolute',
		left: 0,
		right: 0,
		bottom: 40,
		paddingHorizontal: R.dimen.xxl_w,
	},
	backButton: { position: 'absolute', left: R.dimen.xl_h, top: -2 },
});

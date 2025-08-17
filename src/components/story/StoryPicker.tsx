import React, { FC, useMemo } from 'react';
import { FlatList, ListRenderItem, Pressable, StyleSheet } from 'react-native';
import { getWidth } from '../../utils/responsiveUtil';
import R from '../../resources';
import FastImage from 'react-native-fast-image';
import Spacing from '../commons/Spacing';
import { StoryType } from '../../utils/ApiRequestTypes';
import NavigationService from '../../services/NavigationService';
import { take, takeRight } from 'lodash';
import useTheme from '../../hooks/useTheme';
import { useStyle } from 'react-native-style-utilities';

interface StoryPickerProps {
	story: StoryType[];
}

const StoryPicker: FC<StoryPickerProps> = ({ story }) => {
	const { colors } = useTheme();
	const storyData = useMemo(() => story, [story]);
	const snapToInterval = useMemo(() => getWidth(90), []);

	const renderItem: ListRenderItem<StoryType> = ({ item, index }) => {
		return (
			<Pressable
				onPress={() => {
					NavigationService.navigate('Story', {
						// Story datasını hazırla
						story: [...takeRight(storyData, storyData.length - index), ...take(storyData, index)],
						index,
					});
				}}>
				<FastImage
					resizeMode={FastImage.resizeMode.cover}
					style={styles.image}
					source={{ uri: item.image ? item.image : 'https://polismevzuat.com/api/resimyok.png' }}
				/>
			</Pressable>
		);
	};

	const flatListStyle = useStyle(() => [styles.contentContainer, { backgroundColor: colors.white }], [colors.white]);

	return (
		<FlatList
			contentContainerStyle={flatListStyle}
			data={storyData}
			renderItem={renderItem}
			ItemSeparatorComponent={() => <Spacing space={R.dimen.s_w} />}
			horizontal={true}
			snapToInterval={snapToInterval}
			snapToAlignment={'start'}
			decelerationRate={'fast'}
			showsHorizontalScrollIndicator={false}
			bounces={false}
		/>
	);
};

export default StoryPicker;

const styles = StyleSheet.create({
	contentContainer: {
		paddingVertical: R.dimen.s_h + R.dimen.xxs_h,
		paddingHorizontal: R.dimen.xxs_w,
	},
	image: { height: getWidth(140), width: getWidth(100) },
});

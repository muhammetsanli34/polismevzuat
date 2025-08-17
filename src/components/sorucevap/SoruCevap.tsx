import React, { FC, useCallback } from 'react';
import { FlatList, ListRenderItem, Pressable, StyleSheet, View } from 'react-native';
import Spacing from '../commons/Spacing';
import R from '../../resources';
import { StoryType } from '../../utils/ApiRequestTypes';
import FastImage from 'react-native-fast-image';
import NavigationService from '../../services/NavigationService';
import Icon from '../commons/icon/Icon';

interface SoruCevapProps {
	data: StoryType[];
}

const SoruCevap: FC<SoruCevapProps> = (props) => {
	const handlePress = useCallback((item) => {
		NavigationService.navigate('Read', { data: item });
	}, []);

	const _renderItem: ListRenderItem<StoryType> = ({ item, index }) => {
		return (
			<Pressable key={index.toString()} onPress={() => handlePress(item)}>
				<FastImage
					style={styles.image}
					source={{ uri: item.image ? item.image : 'https://polismevzuat.com/api/resimyok.png' }}
				/>
			</Pressable>
		);
	};

	return (
		<View>
			<View style={[styles.chevron, { left: 4 }]}>
				<Icon name={'LeftArrow'} size={R.dimen.m_h} color={'white'} />
			</View>
			<FlatList
				data={props.data}
				renderItem={_renderItem}
				horizontal={true}
				ItemSeparatorComponent={() => <Spacing space={R.dimen.xs_w} />}
			/>
			<View style={[styles.chevron, { right: 4 }]}>
				<Icon name={'RightArrow'} size={R.dimen.m_h} color={'white'} />
			</View>
		</View>
	);
};

export default SoruCevap;

const styles = StyleSheet.create({
	image: { height: R.dimen.xxl_h * 3, width: R.dimen.width / 2 },
	chevron: {
		position: 'absolute',
		top: '40%',
		zIndex: 1,
		height: 30,
		width: 30,
		borderRadius: 15,
		backgroundColor: 'rgba(0,0,0,0.44)',
		...R.palette.centerView,
	},
});

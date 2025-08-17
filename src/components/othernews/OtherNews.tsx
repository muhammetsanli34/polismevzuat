import React, { FC, useEffect, useState } from 'react';
import { FlatList, ListRenderItem, Pressable, StyleSheet, View } from 'react-native';
import Api from '../../utils/Api';
import { BaseResponse } from '../../utils/ApiRequestTypes';
import Divider from '../commons/Divider';
import NavigationService from '../../services/NavigationService';
import FastImage from 'react-native-fast-image';
import Text from '../commons/Text';
import R from '../../resources';
import { getHeight, getWidth } from '../../utils/responsiveUtil';
import Spacing from '../commons/Spacing';

interface OtherNewsProps {
	postID: number;
}

const OtherNews: FC<OtherNewsProps> = ({ postID }) => {
	const [otherNews, setOtherNews] = useState<BaseResponse[] | []>([]);

	useEffect(() => {
		Api.getOtherNews(postID).then((res) => {
			setOtherNews(res);
		});
	}, [postID]);

	const _renderItemOtherNews: ListRenderItem<BaseResponse> = ({ item }) => {
		return (
			<Pressable style={styles.otherNewsContainer} onPress={() => NavigationService.push('Read', { data: item })}>
				<FastImage
					style={styles.otherNewsImage}
					resizeMode={FastImage.resizeMode.stretch}
					source={{
						uri: item.image ? item.thumbnail : 'https://polismevzuat.com/api/resimyok.png',
					}}
				/>
				<Text style={styles.otherNewsText} bold={true} numberOfLines={2} children={item.title} />
			</Pressable>
		);
	};

	return (
		<View>
			<FlatList
				data={otherNews}
				renderItem={_renderItemOtherNews}
				ListEmptyComponent={() => <View />}
				ListHeaderComponent={() => {
					if (otherNews.length === undefined) {
						return null;
					}

					return (
						<View>
							<Spacing space={R.dimen.m_h} />
							<Text bold={true} children={'ÖNERİLEN HABERLER'} />
							<Divider />
						</View>
					);
				}}
				ItemSeparatorComponent={() => <Divider />}
			/>
		</View>
	);
};

export default OtherNews;

const styles = StyleSheet.create({
	container: { flex: 1 },
	otherNewsContainer: { flexDirection: 'row', paddingVertical: R.dimen.m_h, alignItems: 'center' },
	otherNewsImage: { height: getHeight(84), width: getWidth(92), borderRadius: 10, borderTopRightRadius: 0 },
	otherNewsText: { flex: 1, marginLeft: R.dimen.l_w },
});

import React, { FC, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, ListRenderItem, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { getHeight } from '../../utils/responsiveUtil';
import useTheme from '../../hooks/useTheme';
import Icon from '../../components/commons/icon/Icon';
import R from '../../resources';
import { RootStackScreen } from '../../router/types/RootStackNavigatorTypes';
import Api from '../../utils/Api';
import { SearchType } from '../../utils/ApiRequestTypes';
import { Spacing } from '../../components';
import NavigationService from '../../services/NavigationService';
import FastImage from 'react-native-fast-image';
import Text from '../../components/commons/Text';

interface SearchScreenProps extends RootStackScreen<'Search'> {}

const SearchScreen: FC<SearchScreenProps> = (props) => {
	const searchText = props.route.params?.searchText ?? '';
	const [data, setData] = useState<SearchType[] | [] | undefined>(undefined);

	const getSearchList = useCallback(() => {
		Api.getSearch(searchText).then((res) => {
			setData(res);
		});
	}, [searchText]);

	useEffect(() => {
		if (searchText.length > 0) {
			getSearchList();
		}
	}, [getSearchList, searchText]);

	return (
		<View style={styles.container}>
			<SearchListFlat data={data} searchText={searchText} />
		</View>
	);
};

export default SearchScreen;

const styles = StyleSheet.create({
	container: { flex: 1, ...R.palette.centerView },
	itemImage: { height: getHeight(220) },
	itemText: { paddingVertical: R.dimen.m_h, paddingHorizontal: R.dimen.l_w },
});

type SearchListProps = {
	data?: SearchType[] | [];
	searchText: string;
};

const SearchListFlat: FC<SearchListProps> = ({ data, searchText }) => {
	const { colors } = useTheme();

	if (data === undefined) {
		return <View style={styles.container} />;
	}

	if (data.length === 0) {
		return (
			<View style={styles.container}>
				<Text>Arama sonucu bulunamadı</Text>
			</View>
		);
	}

	const _renderItem: ListRenderItem<SearchType> = ({ item }) => {
		return (
			<Pressable
				style={{ backgroundColor: colors.white, elevation: 2 }}
				onPress={() => NavigationService.navigate('Read', { data: item })}>
				<FastImage
					resizeMode={FastImage.resizeMode.stretch}
					style={styles.itemImage}
					source={{ uri: item.image ? item.image : 'https://polismevzuat.com/api/resimyok.png' }}
				/>
				<Text style={styles.itemText} flex={1} bold={true} numberOfLines={2} children={item.title} />
			</Pressable>
		);
	};

	const _listHeaderComponent = () => {
		return (
			<View style={{ paddingVertical: R.dimen.l_h, paddingHorizontal: R.dimen.m_w }}>
				<Text bold children={searchText + ' arama sonuçları'} />
			</View>
		);
	};

	return (
		<View style={{ flex: 1 }}>
			<FlatList
				keyExtractor={(item) => item.id.toString()}
				data={data}
				ListHeaderComponent={_listHeaderComponent}
				renderItem={_renderItem}
				ItemSeparatorComponent={() => <Spacing space={R.dimen.xl_h} />}
			/>
		</View>
	);
};

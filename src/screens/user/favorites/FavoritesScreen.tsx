import React, { FC, useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, ListRenderItem, Pressable, StyleSheet, View } from 'react-native';
import { RootStackScreen } from '../../../router/types/RootStackNavigatorTypes';
import { BaseResponse } from '../../../utils/ApiRequestTypes';
import Api from '../../../utils/Api';
import useTheme from '../../../hooks/useTheme';
import R from '../../../resources';
import Text from '../../../components/commons/Text';
import Divider from '../../../components/commons/Divider';
import { Spacing } from '../../../components';
import { getHeight, getWidth } from '../../../utils/responsiveUtil';
import FastImage from 'react-native-fast-image';
import NavigationService from '../../../services/NavigationService';

interface FavoritesScreenProps extends RootStackScreen<'Favorites'> {}

let currentPage = 1;
const FavoritesScreen: FC<FavoritesScreenProps> = (props) => {
	const { colors } = useTheme();

	const user_id = useMemo(() => props.route.params.user_id, [props.route.params.user_id]);
	const [data, setData] = useState<BaseResponse[] | [] | undefined>(undefined);
	const [isLoading, setLoading] = useState<boolean>(false);
	const [isLoadMore, setLoadMore] = useState<boolean>(true);

	const fetchUserFavorites = useCallback(
		(page = 1) => {
			if (page > 1) {
				setLoading(true);
			}
			Api.getUserFavorites(user_id, page).then((res) => {
				if (res.length > 0) {
					if (page === 1) {
						setData(res);
					} else {
						// @ts-ignore
						setData((prevState) => [...prevState, ...res]);
					}
				} else {
					setLoadMore(false);
				}
				console.log('isLoading ->', isLoading);
				page > 1 && setLoading(false);
			});
		},
		[isLoading, user_id],
	);

	useEffect(() => {
		fetchUserFavorites();
	}, []);

	if (data === undefined) {
		return (
			<View style={styles.infoContainer}>
				<Text style={styles.infoText} heading={'h3'} children={'Favori haberleriniz hazırlanıyor..'} />
				<ActivityIndicator color={colors.primary.t_8} size={'large'} />
			</View>
		);
	}

	if (data.length === 0) {
		return (
			<View style={styles.infoContainer}>
				<Text style={styles.infoText} heading={'h3'} children={'Hiçbir haberi favorilere eklememişsiniz. '} />
			</View>
		);
	}

	const handleLoadMore = () => {
		if (isLoadMore) {
			currentPage++;
			fetchUserFavorites(currentPage);
		}
	};

	const _listFooterComponent = () => {
		return (
			<View style={styles.loadMoreContainer}>
				<View style={styles.loadMoreDivider}>
					<Divider />
				</View>
				<Pressable
					disabled={!isLoadMore}
					style={[styles.loadMoreButton, { backgroundColor: colors.black }]}
					onPress={handleLoadMore}>
					{isLoading && <ActivityIndicator style={{ marginRight: R.dimen.m_w }} color={colors.grays.t_2} />}
					<Text
						bold={true}
						textColor={colors.grays.t_2}
						children={
							!isLoadMore ? 'Maalesef Favori Haber Bulunamadı:(' : isLoading ? 'Yükleniyor' : 'Daha Fazla Haber Yükle'
						}
					/>
				</Pressable>
			</View>
		);
	};

	const _favoriteRenderItem: ListRenderItem<BaseResponse> = ({ item, index }) => {
		return (
			<Pressable style={{ flexDirection: 'row' }} onPress={() => NavigationService.navigate('Read', { data: item })}>
				<View style={{ flex: 0, width: getWidth(120) }}>
					<FastImage
						resizeMode={FastImage.resizeMode.stretch}
						style={{ width: getWidth(120), height: getHeight(90), borderRadius: R.dimen.xs_h }}
						source={{ uri: item.thumbnail ? item.thumbnail : 'https://polismevzuat.com/api/resimyok.png' }}
					/>
				</View>
				<Spacing space={R.dimen.m_w} />
				<View style={{ flex: 1 }}>
					<View style={{ flexDirection: 'row' }}>
						<Text
							style={{
								backgroundColor: colors.grays.t_8,
								paddingVertical: R.dimen.xs_h,
								paddingHorizontal: R.dimen.s_w,
								textTransform: 'uppercase',
								overflow: 'hidden',
							}}
							textColor={colors.white}
							heading={'h6'}
							children={item.category.name}
						/>
					</View>
					<Spacing space={R.dimen.xxs_h} />
					<Text bold numberOfLines={2} children={item.title} />
					<Text numberOfLines={2} children={item.summary} />
					<View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
						<Text heading={'h6'} children={item.postView + ' kez okundu'} />
						<Text heading={'h6'} children={item.date} />
					</View>
				</View>
			</Pressable>
		);
	};

	return (
		<View style={styles.container}>
			<FlatList
				contentContainerStyle={{
					marginVertical: getHeight(12),
					marginHorizontal: getWidth(12),
					paddingVertical: getHeight(12),
					paddingHorizontal: getWidth(12),
					backgroundColor: colors.white,
				}}
				keyExtractor={(item) => item.id.toString()}
				data={data}
				renderItem={_favoriteRenderItem}
				ItemSeparatorComponent={() => (
					<View style={{ paddingVertical: R.dimen.l_h }}>
						<Divider />
					</View>
				)}
				ListFooterComponent={_listFooterComponent}
			/>
		</View>
	);
};

export default FavoritesScreen;

const styles = StyleSheet.create({
	container: { flex: 1 },
	infoContainer: { flex: 1, ...R.palette.centerView },
	infoText: { textAlign: 'center' },
	loadMoreContainer: { marginVertical: R.dimen.xl_h, ...R.palette.centerView, flexDirection: 'row' },
	loadMoreDivider: {
		position: 'absolute',
		left: 0,
		top: '50%',
		right: 0,
	},
	loadMoreButton: {
		flexDirection: 'row',
		paddingVertical: R.dimen.s_h,
		paddingHorizontal: R.dimen.xl_w,
		borderRadius: R.dimen.xxl_h,
	},
});

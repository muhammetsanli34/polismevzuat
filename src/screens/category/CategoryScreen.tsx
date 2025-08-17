import React, { FC, useCallback, useEffect, useMemo, useState } from 'react';
import {
	ActivityIndicator,
	Alert,
	FlatList,
	Linking,
	ListRenderItem,
	Pressable,
	ScrollView,
	StyleSheet,
	View,
} from 'react-native';
import { RootStackScreen } from '../../router/types/RootStackNavigatorTypes';
import Api from '../../utils/Api';
import { CategoryType } from '../../utils/ApiRequestTypes';
import { KazanilanDavalarMenu, Slider, Spacing } from '../../components';
import FastImage from 'react-native-fast-image';
import { getHeight } from '../../utils/responsiveUtil';
import Text from '../../components/commons/Text';
import useTheme from '../../hooks/useTheme';
import R from '../../resources';
import NavigationService from '../../services/NavigationService';
import Divider from '../../components/commons/Divider';
import formatDataList from '../../helpers/formatDataList';
import Icon from '../../components/commons/icon/Icon';

interface CategoryScreenProps extends RootStackScreen<'Category'> {
	category: string;
	categoryType: 'normal' | 'video' | 'photo';
}

let currentPage = 1;
let totalPage = 1;
const CategoryScreen: FC<CategoryScreenProps> = (props) => {
	const { colors } = useTheme();
	const category = useMemo(() => props.route.params.category, [props.route.params.category]);
	const categoryName = useMemo(() => props.route.params.categoryName, [props.route.params.categoryName]);
	const categoryType = useMemo(() => props.route.params?.categoryType ?? 'normal', [props.route.params.categoryType]);
	const [data, setData] = useState<CategoryType[] | [] | undefined>([]);
	const [isLoading, setLoading] = useState(false);

	const [viewType, setViewType] = useState<0 | 1 | 2>(0);

	const fetchCategory = useCallback(
		(page = 1) => {
			if (page > 1) {
				setLoading(true);
			}
			Api.getCategory(category, page)
				.then((res) => {
					totalPage = res.total_page;
					currentPage = res.current_page;
					if (currentPage > 1) {
						// @ts-ignore
						setData((prevState) => [...prevState, ...res.data]);
						setLoading(false);
					} else {
						setData(res.data);
					}
				})
				.catch(() => {
					setData(undefined);
					setLoading(false);
				});
		},
		[category],
	);

	useEffect(() => {
		fetchCategory(1);
	}, [fetchCategory]);

	if (data === undefined) {
		return (
			<View style={styles.infoContainer}>
				<Text style={styles.infoText} heading={'h3'} children={'Üzgünüm.\nBu kategoriye ait haber bulunumadı'} />
			</View>
		);
	}

	if (data.length === 0) {
		return (
			<View style={styles.infoContainer}>
				<Text style={styles.infoText} heading={'h3'} children={'Haberler hazırlanıyor..'} />
				<ActivityIndicator color={colors.primary.t_8} size={'large'} />
			</View>
		);
	}

	const _commonRenderItem: ListRenderItem<CategoryType & { empty: boolean }> = ({ item }) => {
		/*		if (item.empty) {
			return <View style={{ flex: 1 }} />;
		}*/

		return (
			<Pressable
				style={[
					{
						backgroundColor: colors.white,
						flex: 1,
						margin: viewType === 1 ? 1 : 0,
						flexDirection: viewType === 2 ? 'row' : 'column',
					},
					viewType === 1 && { marginHorizontal: 4 },
				]}
				onPress={() => {
					switch (categoryType) {
						case 'normal':
							NavigationService.navigate('Read', { data: item });
							break;
						case 'photo':
							NavigationService.navigate('Read', { data: item, categoryType });
							break;
						case 'video':
							NavigationService.navigate('Video', { data: item });
							break;
					}
				}}>
				<FastImage
					resizeMode={FastImage.resizeMode.stretch}
					style={{ flex: 1, height: getHeight(viewType === 0 ? 220 : 100) }}
					source={{ uri: item.image ? item.image : 'https://polismevzuat.com/api/resimyok.png' }}
				/>
				<Text
					style={[styles.itemText, viewType === 1 && { height: 80 }]}
					flex={1}
					bold={true}
					numberOfLines={viewType === 1 ? 3 : 2}
					children={item.title}
				/>
			</Pressable>
		);
	};

	const _forumRenderItem: ListRenderItem<CategoryType> = ({ item }) => {
		return (
			<Pressable
				style={[styles.forumItemContainer, { backgroundColor: colors.white }]}
				onPress={() => NavigationService.navigate('Read', { data: item })}>
				<FastImage
					style={styles.forumItemImage}
					source={{ uri: item.image ? item.image : 'https://polismevzuat.com/api/resimyok.png' }}
				/>
				<Text style={styles.itemText} flex={1} bold={true} numberOfLines={3} children={item.title} />
			</Pressable>
		);
	};

	const handleLoadMore = () => {
		if (totalPage >= currentPage) {
			currentPage++;
			fetchCategory(currentPage);
		}
	};

	const _listFooterComponent = () => {
		return (
			<View style={styles.loadMoreContainer}>
				<View style={styles.loadMoreDivider}>
					<Divider />
				</View>
				<Pressable
					disabled={totalPage === currentPage}
					style={[styles.loadMoreButton, { backgroundColor: colors.black }]}
					onPress={handleLoadMore}>
					{isLoading && <ActivityIndicator style={{ marginRight: R.dimen.m_w }} color={colors.grays.t_2} />}
					<Text
						bold={true}
						textColor={colors.grays.t_2}
						children={
							totalPage === currentPage
								? 'Maalesef Başka İçerik Bulunamadı:('
								: isLoading
								? 'Yükleniyor'
								: 'Daha Fazla İçerik Yükle'
						}
					/>
				</Pressable>
			</View>
		);
	};

	return (
		<ScrollView style={styles.container} nestedScrollEnabled={true}>
			{categoryType === 'normal' ? <Slider data={data} /> : <Spacing space={R.dimen.m_h} />}
			{categoryType === 'normal' && (
				<View style={{ backgroundColor: colors.white, paddingHorizontal: '10%' }}>
					<Divider />
				</View>
			)}
			{category === 'kazanilan-davalar' && <KazanilanDavalarMenu />}
			<FlatList
				key={viewType.toString()}
				scrollEnabled={false}
				keyExtractor={(item) => viewType.toString() + item.id.toString()}
				data={formatDataList(data, viewType === 1 ? 2 : 1)}
				renderItem={category === 'memurlar-forum' ? _forumRenderItem : _commonRenderItem}
				numColumns={viewType === 1 ? 2 : 1}
				ListHeaderComponent={() => {
					return (
						<View
							style={{
								backgroundColor: colors.white,
								paddingVertical: R.dimen.m_h,
								paddingHorizontal: R.dimen.m_w,
								flexDirection: 'row',
								alignItems: 'center',
								justifyContent: 'space-between',
								marginVertical: R.dimen.s_h,
							}}>
							<View>
								<Text bold children={categoryName} />
								<View
									style={{
										borderBottomWidth: 2,
										borderBottomColor: '#009DF9',
									}}
								/>
							</View>
							<Pressable
								hitSlop={{ left: R.dimen.m_w, right: R.dimen.m_w, top: R.dimen.m_w, bottom: R.dimen.m_w }}
								onPress={() => {
									if (category === 'memurlar-forum') {
										setTimeout(() => {
											Linking.canOpenURL('http://m.me/polismevzuat').then(async () => {
												await Linking.openURL('http://m.me/polismevzuat?ref=konu_basligi');
											});
										}, 3000);
										Alert.alert('', 'Yeni Konu Başlığı Eklemek İçin Yönlendiriliyorsunuz...', [
											{
												text: 'Tamam',
											},
										]);
									} else {
										const type = viewType === 0 ? 1 : viewType === 1 ? 2 : 0;
										setViewType(type);
									}
								}}>
								{category === 'memurlar-forum' ? (
									<View>
										<Icon name={'Comment'} color={colors.grays.t_10} size={R.dimen.xl_h} />
										<View
											style={{
												position: 'absolute',
												top: -R.dimen.s_h,
												left: -R.dimen.s_h,
											}}>
											<Text style={{ fontSize: R.fontSize.h6 }}>+</Text>
										</View>
									</View>
								) : (
									<Icon
										name={viewType === 0 ? 'DoubleList' : viewType === 1 ? 'SingleList' : 'ExpandList'}
										color={colors.grays.t_10}
										size={R.dimen.l_h}
									/>
								)}
							</Pressable>
						</View>
					);
				}}
				ItemSeparatorComponent={() =>
					category === 'memurlar-forum' ? <Divider /> : <Spacing space={viewType === 2 ? R.dimen.xs_h : R.dimen.l_h} />
				}
				ListFooterComponent={_listFooterComponent}
			/>
		</ScrollView>
	);
};

export default CategoryScreen;

const styles = StyleSheet.create({
	container: { flex: 1, paddingBottom: R.dimen.xxl_h },
	flatlistContainer: { paddingHorizontal: '4%' },
	itemText: { paddingVertical: R.dimen.m_h, paddingHorizontal: R.dimen.l_w, textAlignVertical: 'center' },
	infoContainer: { flex: 1, ...R.palette.centerView },
	infoText: { textAlign: 'center' },
	forumItemContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingHorizontal: R.dimen.m_w,
		paddingVertical: R.dimen.s_h,
	},
	forumItemImage: { height: getHeight(60), width: getHeight(60), borderRadius: getHeight(60) / 2 },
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

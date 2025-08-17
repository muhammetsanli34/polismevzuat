import React, { FC, useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, ListRenderItem, Pressable, StyleSheet, View } from 'react-native';
import { RootStackScreen } from '../../../router/types/RootStackNavigatorTypes';
import { IUserComments } from '../../../utils/ApiRequestTypes';
import Api from '../../../utils/Api';
import useTheme from '../../../hooks/useTheme';
import R from '../../../resources';
import Text from '../../../components/commons/Text';
import Divider from '../../../components/commons/Divider';
import { Spacing } from '../../../components';
import { getHeight, getWidth } from '../../../utils/responsiveUtil';
import FastImage from 'react-native-fast-image';
import NavigationService from '../../../services/NavigationService';

interface CommentsScreenProps extends RootStackScreen<'Comments'> {}

let currentPage = 1;
const CommentsScreen: FC<CommentsScreenProps> = (props) => {
	const { colors } = useTheme();

	const user_id = useMemo(() => props.route.params.user_id, [props.route.params.user_id]);
	const [data, setData] = useState<IUserComments[] | [] | undefined>(undefined);
	const [isLoading, setLoading] = useState<boolean>(false);
	const [isLoadMore, setLoadMore] = useState<boolean>(true);

	const fetchUserComments = useCallback(
		(page = 1) => {
			if (page > 1) {
				setLoading(true);
			}
			Api.getUserComments(user_id, page).then((res) => {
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
		fetchUserComments();
	}, []);

	if (data === undefined) {
		return (
			<View style={styles.infoContainer}>
				<Text style={styles.infoText} heading={'h3'} children={'Yorumlarınız hazırlanıyor..'} />
				<ActivityIndicator color={colors.primary.t_8} size={'large'} />
			</View>
		);
	}

	if (data.length === 0) {
		return (
			<View style={styles.infoContainer}>
				<Text style={styles.infoText} heading={'h3'} children={'Yorumunuz bulunmamakta'} />
			</View>
		);
	}

	const handleLoadMore = () => {
		if (isLoadMore) {
			currentPage++;
			fetchUserComments(currentPage);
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
							!isLoadMore
								? 'Maalesef Başka Yorumunuz Bulunamadı:('
								: isLoading
								? 'Yükleniyor'
								: 'Daha Fazla Yorum Yükle'
						}
					/>
				</Pressable>
			</View>
		);
	};

	const _commentRenderItem: ListRenderItem<IUserComments> = ({ item }) => {
		return (
			<Pressable
				style={{ flexDirection: 'row' }}
				onPress={() => NavigationService.navigate('Read', { postName: item.url_slug })}>
				<View style={{ width: getWidth(100), alignItems: 'center' }}>
					<FastImage
						resizeMode={FastImage.resizeMode.cover}
						style={{
							height: getHeight(84),
							width: getHeight(84),
							borderRadius: getHeight(84) / 2,
						}}
						source={{ uri: item.thumbnail ? item.thumbnail : 'https://polismevzuat.com/api/resimyok.png' }}
					/>{' '}
					<Spacing space={R.dimen.s_h} />
					<Text heading={'h5'} children={item.comment_status ? 'Onaylandı' : 'Onay Bekliyor'} />
					<Text heading={'h5'} bold children={item.date} />
				</View>
				<Spacing space={R.dimen.m_w} />
				<View style={{ flex: 1 }}>
					<Text style={{ lineHeight: R.dimen.xl_h }} bold children={item.post_title} />
					<Spacing space={R.dimen.s_h} />
					<Text style={{ lineHeight: R.dimen.xl_h }} children={item.comment} />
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
				keyExtractor={(item) => item.comment_id.toString()}
				data={data}
				renderItem={_commentRenderItem}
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

export default CommentsScreen;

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

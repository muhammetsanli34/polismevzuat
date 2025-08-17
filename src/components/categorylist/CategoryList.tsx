import React, { FC, useCallback, useMemo } from 'react';
import { FlatList, ListRenderItem, Platform, Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import R from '../../resources';
import FastImage from 'react-native-fast-image';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { BilgiType, ForumType, GuncelHaberlerType, KazanilanDavalarType } from '../../utils/ApiRequestTypes';
import useTheme from '../../hooks/useTheme';
import Divider from '../commons/Divider';
import { takeRight } from 'lodash';
import { getHeight } from '../../utils/responsiveUtil';
import Text from '../commons/Text';
import { useFlatStyle, useStyle } from 'react-native-style-utilities';
import NavigationService from '../../services/NavigationService';
import Icon from '../commons/icon/Icon';
import Spacing from '../commons/Spacing';
import { ITheme } from '../../store/theme/ThemeTypes';

type DataType = ForumType | GuncelHaberlerType | KazanilanDavalarType | BilgiType;

interface CategoryListProps {
	data: DataType[];
	title?: string;
	type?: 'row' | 'image' | 'row-image';
	categoryName?: 'memurlar-forum' | 'haberler';
}

const CategoryList: FC<CategoryListProps> = ({ type = 'row-image', title, data, categoryName }) => {
	const { colors } = useTheme();

	const normalizeData = useMemo(() => takeRight(data, data.length - 1), [data]);
	// fontSize: R.fontSize.h5, fontWeight: '600'
	const _headerTitle = useCallback(
		() =>
			title ? (
				<View style={[styles.headerContainer, { backgroundColor: colors.white }]}>
					<Text heading={'h5'} textColor={colors.black} fonts={'medium'} children={title} />
					{categoryName && (
						<Pressable
							style={[
								{
									zIndex: 1,
									height: 26,
									width: 26,
									borderRadius: 15,
									backgroundColor: 'rgba(0,0,0,0.20)',
									marginRight: R.dimen.l_w,
									...R.palette.centerView,
								},
							]}
							onPress={() =>
								NavigationService.navigate('Category', {
									category: categoryName,
									categoryType: 'normal',
									categoryName: categoryName === 'memurlar-forum' ? 'Memurlar Forum' : 'Güncel Haberler',
								})
							}>
							<Icon name={'RightArrow'} size={R.dimen.m_h} color={'white'} />
						</Pressable>
					)}
				</View>
			) : null,
		[categoryName, colors.black, colors.white, title],
	);

	const _headerImage = useCallback(
		() => (
			<Pressable
				style={{ paddingHorizontal: R.dimen.xs_w, backgroundColor: colors.white }}
				onPress={() => NavigationService.navigate('Read', { data: data[0] })}>
				<FastImage
					style={[
						styles.headerImage,
						categoryName && categoryName === 'memurlar-forum' && { borderRadius: R.dimen.xl_h },
					]}
					source={{ uri: data[0].image ? data[0].image : 'https://polismevzuat.com/api/resimyok.png' }}>
					{/*<Text
						style={styles.headerImageText}
						textColor={'white'}
						heading={'h2'}
						fonts={'medium'}
						numberOfLines={2}
						children={data[0].title}
					/>*/}
					<ShadowAboveImage />
				</FastImage>
			</Pressable>
		),
		[categoryName, colors.white, data],
	);

	// *** STYLE ***
	const pressableStyle = useStyle(
		() => [styles.itemContainer, type === 'image' ? styles.itemContainer_TypeImage : undefined],
		[type],
	);
	const fastImageStyle = useStyle(
		() => [
			styles.itemImage,
			type === 'image' ? styles.itemImage_TypeImage : undefined,
			categoryName &&
				categoryName === 'memurlar-forum' && {
					marginRight: R.dimen.l_h,
					height: R.dimen.xl_h * 3.5,
					width: R.dimen.xl_h * 3.5,
					borderRadius: (R.dimen.xl_h * 3.5) / 2,
				},
		],
		[categoryName, type],
	);
	const textStyle = useStyle(
		() => ({
			textAlignVertical: 'center',
			paddingVertical: R.dimen.xs_h,
			marginTop: type === 'image' ? R.dimen.l_h : 0,
			marginRight: type === 'image' ? R.dimen.s_w : 0,
			marginLeft: type === 'row-image' ? R.dimen.s_w : type === 'image' ? R.dimen.s_w : 0,
		}),
		[type],
	);
	const flaslistStyle = useFlatStyle(
		() => [
			{ backgroundColor: colors.white, paddingHorizontal: R.dimen.s_w },
			type === 'image' &&
				({
					paddingHorizontal: R.dimen.xs_w,
					flexDirection: 'column',
				} as unknown as ViewStyle),
		],
		[colors.white, type],
	);
	// *** STYLE ***

	const _renderItem: ListRenderItem<DataType> = ({ item, index }) => {
		return (
			<Pressable style={pressableStyle} onPress={() => NavigationService.navigate('Read', { data: item })}>
				{type !== 'row' && (
					<FastImage
						style={fastImageStyle}
						source={{ uri: item.image ? item.image : 'https://polismevzuat.com/api/resimyok.png' }}
					/>
				)}
				<View style={{ flex: 1, justifyContent: 'center' }}>
					<Text style={textStyle} flex={1} fonts={'medium'} heading={'h4'} numberOfLines={2} children={item.title} />
					{categoryName && categoryName === 'memurlar-forum' && (
						<View style={{ flexDirection: 'row', marginLeft: R.dimen.s_w }}>
							<Badge colors={colors} count={item.likeCount.toString()} icon={'Thumbs'} />
							<Badge colors={colors} count={item.postView.toString()} icon={'Eye'} />
							<Badge colors={colors} count={item.commentCount.toString()} icon={'Comment'} />
						</View>
					)}
				</View>
			</Pressable>
		);
	};

	return (
		<View style={styles.container}>
			{_headerTitle()}
			{_headerImage()}
			<FlatList
				scrollEnabled={false}
				contentContainerStyle={flaslistStyle}
				columnWrapperStyle={type === 'image' && { justifyContent: 'space-between' }}
				keyExtractor={(item, index) => item.id.toString() + index}
				data={normalizeData}
				renderItem={_renderItem}
				ItemSeparatorComponent={() => <Divider />}
				numColumns={type === 'image' ? 2 : 1}
			/>
		</View>
	);
};

export default CategoryList;

const styles = StyleSheet.create({
	container: { paddingHorizontal: 0, backgroundColor: 'white' },
	headerContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		height: R.dimen.xl_h * 2,
		paddingLeft: R.dimen.s_w,
	},
	headerImage: { width: '100%', height: R.dimen.xxl_h * 6 },
	headerImageText: {
		position: 'absolute',
		bottom: 0,
		zIndex: 1,
		paddingVertical: R.dimen.s_h,
		paddingHorizontal: R.dimen.s_w,
	},
	itemContainer: {
		flexDirection: 'row',
		paddingVertical: R.dimen.l_h,
		paddingHorizontal: R.dimen.xs_w,
		alignItems: 'center',
	},
	itemContainer_TypeImage: { maxWidth: '50%', flexDirection: 'column', paddingHorizontal: 0, alignItems: 'flex-start' },
	itemImage: { width: R.dimen.xl_h * 5.54, height: R.dimen.xl_h * 3.33 },
	itemImage_TypeImage: { height: getHeight(100), width: R.dimen.width / 2 - 10 },
	itemText: { flex: 1 },
});

const ShadowAboveImage = React.memo(() => {
	return (
		<Svg height={R.dimen.xxl_h * 6} width="100%">
			<Defs>
				<LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
					<Stop offset="0" stopColor="black" stopOpacity="0.1" />
					<Stop offset="1" stopColor="black" stopOpacity="0.4" />
				</LinearGradient>
			</Defs>
			<Rect x="0" y="0" width="100%" height={R.dimen.xxl_h * 6} fill="url(#grad)" clipPath="url(#clip)" />
		</Svg>
	);
});

interface IBadge {
	colors: ITheme;
	count: string;
	icon: 'Thumbs' | 'Eye' | 'Comment';
}

const Badge: FC<IBadge> = ({ colors, count, icon }) => {
	return (
		<View style={{ flexDirection: 'row', flex: 1, alignItems: 'center' }}>
			<Icon name={icon} size={R.dimen.xl_h} color={colors.grays.t_8} />
			<Spacing space={R.dimen.s_w} />
			<View
				style={{
					overflow: 'hidden',
					height: R.dimen.l_h + R.dimen.xxs_h,
					borderRadius: 100,
					backgroundColor: colors.error.t_6,
					justifyContent: 'center',
				}}>
				<Text
					style={[{ paddingHorizontal: R.dimen.xs_w }, Platform.OS === 'ios' && { top: 1 }]}
					heading={'h6'}
					textColor={colors.white}
					children={count}
				/>
			</View>
		</View>
	);
};

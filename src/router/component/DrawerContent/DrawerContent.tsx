import React, { FC, useMemo, useRef, useState } from 'react';
import {
	FlatList,
	Linking,
	ListRenderItem,
	Platform,
	Pressable,
	ScrollView,
	StyleSheet,
	TextInput,
	View,
	ViewStyle,
} from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import Icon from '../../../components/commons/icon/Icon';
import useTheme from '../../../hooks/useTheme';
import Text from '../../../components/commons/Text';
import R from '../../../resources';
import * as Icons from '../../../assets/icons';
import Divider from '../../../components/commons/Divider';
import { useTimingTransition } from 'react-native-redash/lib/module/v1';
import { useStyle } from 'react-native-style-utilities';
import Animated, { Easing, interpolate } from 'react-native-reanimated';
import formatDataList from '../../../helpers/formatDataList';
import { getHeight, getWidth } from '../../../utils/responsiveUtil';
import NavigationService from '../../../services/NavigationService';

interface DrawerContentProps {}

const numColumns = 3;
const DrawerContent: FC<DrawerContentProps> = (props) => {
	const { colors } = useTheme();

	const [searchValue, setSearchValue] = useState<string>('');
	const inputRef = useRef<TextInput>(null);

	// const [openSoruCevaplar, setOpenSoruCevaplar] = useState<boolean>(false);
	const [openKazanilanDavalar, setOpenKazanilanDavalar] = useState<boolean>(false);

	/*
	const soruCevapTiming = useTimingTransition(openSoruCevaplar, {
		duration: 300,
		easing: Easing.in(Easing.ease),
	});
*/

	const kazanilanDavalarTiming = useTimingTransition(openKazanilanDavalar, {
		duration: 300,
		easing: Easing.in(Easing.ease),
	});

	// ***** STYLE *****
	/*	const soruCevapStyle = useStyle(
		() => ({
			height: interpolate(soruCevapTiming, {
				inputRange: [0, 1],
				outputRange: [0, getHeight(144)],
			}) as unknown as number,
			opacity: interpolate(soruCevapTiming, {
				inputRange: [0, 1],
				outputRange: [0, 1],
			}) as unknown as number,
		}),
		[soruCevapTiming],
	);*/

	const kazanilanDavalarStyle = useStyle(
		() => ({
			height: interpolate(kazanilanDavalarTiming, {
				inputRange: [0, 1],
				outputRange: [0, getHeight(276)],
			}) as unknown as number,
			opacity: kazanilanDavalarTiming as unknown as number,
		}),
		[kazanilanDavalarTiming],
	);

	const subCategoryStyle = useStyle(
		() => [styles.subCategoryContainer, { backgroundColor: colors.grays.t_1 }],
		[colors.grays.t_1],
	);

	// ***** STYLE *****

	/*	const drawerDataList = useMemo(
		() => drawerItemList(setOpenSoruCevaplar, setOpenKazanilanDavalar, soruCevapStyle, kazanilanDavalarStyle),
		[kazanilanDavalarStyle, soruCevapStyle],
	);*/

	const drawerDataList = useMemo(
		() => drawerItemList(setOpenKazanilanDavalar, kazanilanDavalarStyle),
		[kazanilanDavalarStyle],
	);

	const _renderSubCategoryItem: ListRenderItem<SubCategoryType> = ({ item }) => {
		if (item.empty) {
			return <View style={styles.subCategoryContainer} />;
		}
		return (
			<Pressable style={subCategoryStyle} onPress={() => openCategoryScrenn(item.category, item.title)}>
				<Icon name={item.icon} color={colors.grays.t_8} size={R.dimen.l_h} />
				<Text style={styles.subCategoryText} heading={'h5'} children={item?.menuTitle ?? item.title} />
			</Pressable>
		);
	};
	return (
		<DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1 }} scrollEnabled={false}>
			<ScrollView style={styles.container}>
				<View
					style={[
						styles.searchInputContainer,
						{
							backgroundColor: colors.white,
							borderColor: colors.grays.t_4,
						},
					]}>
					<Pressable style={styles.searchInputIcon} onPress={() => inputRef.current?.focus()}>
						<Icon name={'Search'} color={colors.grays.t_4} size={R.dimen.l_h} />
					</Pressable>
					<TextInput
						ref={inputRef}
						style={[styles.searchInput, { color: colors.grays.t_8 }]}
						numberOfLines={1}
						underlineColorAndroid={'transparent'}
						selectionColor={colors.grays.t_10}
						placeholder={'Aramak için tıklayın'}
						placeholderTextColor={colors.grays.t_4}
						onChangeText={setSearchValue}
						returnKeyType={'search'}
						value={searchValue}
						onSubmitEditing={() => {
							if (searchValue.length > 0) {
								NavigationService.push('Search', { searchText: searchValue });
								setSearchValue('');
							} else {
								inputRef.current?.focus();
							}
						}}
					/>
					<Pressable style={[styles.searchInputIcon]} onPress={() => NavigationService.drawerToggle()}>
						<Icon name={'CircleLeft'} color={colors.grays.t_8} size={R.dimen.xl_h + R.dimen.xs_h} />
					</Pressable>
				</View>
				{drawerDataList.map((drawerItem, drawerIndex) => {
					return (
						<View key={drawerIndex.toString()}>
							<CustomDrawerItem
								title={drawerItem.title}
								onPress={drawerItem.onPress}
								icon={drawerItem.icon}
								iconColor={colors.grays.t_9}
								isSubCategory={drawerItem?.subCategory !== undefined}
							/>
							{drawerItem?.subCategory && (
								<Animated.View style={drawerItem.style}>
									<FlatList
										contentContainerStyle={{ alignItems: 'center' }}
										data={formatDataList(drawerItem.subCategory, numColumns)}
										keyExtractor={(item, index) => index.toString()}
										numColumns={3}
										scrollEnabled={false}
										renderItem={_renderSubCategoryItem}
									/>
								</Animated.View>
							)}
							{drawerDataList.length !== drawerIndex + 1 && <Divider />}
						</View>
					);
				})}
			</ScrollView>
			<View
				style={{
					backgroundColor: colors.grays.t_1,
					height: getHeight(80),
					width: '100%',
					flexDirection: 'row',
					alignItems: 'center',
					borderTopWidth: 0.5,
					borderTopColor: colors.grays.t_5,
				}}>
				{Platform.OS === 'android' && (
					<ButtonIcon
						onPress={() => NavigationService.navigate('Applications')}
						icon={'Mobile'}
						iconColor={colors.grays.t_10}
						text={'Uygulamalar'}
					/>
				)}
				<ButtonIcon
					onPress={() => NavigationService.navigate('User')}
					icon={'Profile'}
					iconColor={colors.grays.t_10}
					text={'Profil'}
				/>
				<ButtonIcon
					onPress={() => NavigationService.navigate('Setting')}
					icon={'Setting'}
					iconColor={colors.grays.t_10}
					text={'Ayarlar'}
				/>
			</View>
		</DrawerContentScrollView>
	);
};

export default DrawerContent;

const styles = StyleSheet.create({
	container: { flex: 1 },
	subCategoryContainer: {
		minHeight: getHeight(65),
		width: getWidth(100),
		margin: 1,
		justifyContent: 'center',
		alignItems: 'center',
		borderRadius: 2,
	},
	subCategoryText: { textAlign: 'center', marginTop: R.dimen.s_h },
	customDrawerItemContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingHorizontal: R.dimen.xl_w,
	},
	customDrawerItemIcon: { flex: 1, alignItems: 'center', paddingRight: R.dimen.s_w },
	customDrawerItemAngleDown: { flex: 1, alignItems: 'center' },
	searchInputContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		height: getHeight(44),
		marginTop: R.dimen.l_h,
		marginHorizontal: '8%',
		borderWidth: R.dimen.xxs_h,
		borderRadius: 100,
	},
	searchInputIcon: { flex: 2, height: getHeight(44), ...R.palette.centerView },
	searchInput: {
		flex: 10,
		height: getHeight(44),
		fontSize: R.fontSize.h4,
	},
});

interface IButtonIcon {
	onPress: () => void;
	icon: 'Setting' | 'Profile' | 'Mobile';
	iconColor: string;
	text: string;
}

const ButtonIcon: FC<IButtonIcon> = ({ onPress, icon, iconColor, text }) => {
	return (
		<Pressable
			style={{ flex: 1, height: '100%', ...R.palette.centerView }}
			onPress={() => {
				onPress && onPress();
				// NavigationService.drawerToggle();
			}}>
			<Icon name={icon} color={iconColor} />
			<Text heading={'h5'} children={text} />
		</Pressable>
	);
};

interface CustomDrawerItemProps {
	title: string;
	onPress: () => void;
	icon: keyof typeof Icons;
	iconColor: string;
	isSubCategory: boolean;
}

const CustomDrawerItem: FC<CustomDrawerItemProps> = ({ title, onPress, icon, iconColor, isSubCategory }) => {
	return (
		<Pressable style={styles.customDrawerItemContainer} onPress={onPress}>
			<View style={styles.customDrawerItemIcon}>
				<Icon name={icon} color={iconColor} size={R.dimen.l_h} />
			</View>
			<Text
				style={{ paddingVertical: R.dimen.l_h + R.dimen.xs_h }}
				flex={isSubCategory ? 7 : 8}
				textColor={iconColor}
				heading={'h4'}
				children={title}
			/>
			{isSubCategory && (
				<View style={styles.customDrawerItemAngleDown}>
					<Icon name={'AngleDown'} size={R.dimen.xl_h} color={iconColor} />
				</View>
			)}
		</Pressable>
	);
};

type drawerItemType = {
	title: string;
	onPress: () => void;
	icon: keyof typeof Icons;
	subCategory?: SubCategoryType[];
	style?: ViewStyle;
};

const openCategoryScrenn = (
	category: string,
	categoryName: string,
	categoryType: 'normal' | 'photo' | 'video' = 'normal',
) => {
	NavigationService.navigate('Category', { category, categoryType, categoryName });
	// setTimeout(() => NavigationService.drawerToggle(), 600);
};

const drawerItemList = (setOpenKazanilanDavalar, s2): drawerItemType[] => [
	{
		title: 'Güncel Haberler',
		onPress: () => {
			openCategoryScrenn('haberler', 'Güncel Haberler');
		},
		icon: 'Newspaper',
	},
	{
		title: 'Soru ve Cevaplar',
		onPress: () => {
			openCategoryScrenn('soru-cevap', 'Soru ve Cevaplar');
		},
		icon: 'Pencil',
	},
	{
		title: 'Kazanılan Davalar',
		onPress: () => {
			setOpenKazanilanDavalar((prevState) => !prevState);
		},
		icon: 'Gavel',
		subCategory: KazanilanDavalarList,
		style: s2,
	},
	{
		title: 'Forum',
		onPress: () => {
			openCategoryScrenn('memurlar-forum', 'Forum');
		},
		icon: 'Comments',
	},
	{
		title: 'Foto Galeri',
		onPress: () => {
			openCategoryScrenn('foto-galeri', 'Foto Galeri', 'photo');
		},
		icon: 'Images',
	},
	{
		title: 'Video Galeri',
		onPress: () => {
			openCategoryScrenn('video-galeri', 'Video Galeri', 'video');
		},
		icon: 'Video',
	},
	{
		title: 'Kanunlar ve Mevzuatlar',
		onPress: () => {
			NavigationService.navigate('WebView', { uri: 'https://polismevzuat.com/kanunlar-ve-mevzuatlar' });
		},
		icon: 'Quran',
	},
	{
		title: 'İletişim',
		onPress: () => {
			Linking.openURL('tel:+905525594913');
		},
		icon: 'Phone',
	},
];

type SubCategoryType = {
	menuTitle?: string;
	title: string;
	category: string;
	icon: keyof typeof Icons;
	empty?: boolean;
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const SoruVeCevaplarList: SubCategoryType[] = [
	{
		title: 'Soru Cevaplar',
		category: 'soru-cevap',
		icon: 'Pencil',
	},
	{
		title: 'Polis',
		category: 'soru-cevap-polis',
		icon: 'Pencil',
	},
	{
		title: 'Polis Adayı',
		category: 'soru-cevap-polis-adayi',
		icon: 'Pencil',
	},
	{
		title: 'Bekçi',
		category: 'soru-cevap-bekci',
		icon: 'Pencil',
	},
	{
		title: 'Jandarma',
		category: 'soru-cevap-jandarma',
		icon: 'Pencil',
	},
	{
		title: 'Asker',
		category: 'soru-cevap-asker',
		icon: 'Pencil',
	},
];

const KazanilanDavalarList: SubCategoryType[] = [
	{
		menuTitle: 'Tümü',
		title: 'Kazanılan Davalar',
		category: 'kazanilan-davalar',
		icon: 'Gavel',
	},
	{
		title: 'Polis',
		category: 'polis',
		icon: 'Gavel',
	},
	{
		title: 'Polis Adayı',
		category: 'polis-adayi',
		icon: 'Gavel',
	},
	{
		title: 'Bekçi',
		category: 'bekci',
		icon: 'Gavel',
	},
	{
		title: 'Jandarma',
		category: 'jandarma',
		icon: 'Gavel',
	},
	{
		title: 'Asker',
		category: 'asker',
		icon: 'Gavel',
	},
	{
		title: 'Diğer Memurlar',
		category: 'diger-memurlar',
		icon: 'Gavel',
	},
	{
		title: 'Disiplin Cezası',
		category: 'disiplin-cezasi',
		icon: 'Gavel',
	},
	{
		title: 'Atama',
		category: 'atama',
		icon: 'Gavel',
	},
	{
		title: 'Eş Ataması',
		category: 'es-atamasi',
		icon: 'Gavel',
	},
	{
		title: 'Tazminat Davası',
		category: 'tazminat-davasi',
		icon: 'Gavel',
	},
];

import React, { FC } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import NavigationService from '../../services/NavigationService';
import { Spacing } from '../index';
import R from '../../resources';
import Text from '../commons/Text';
import { getHeight } from '../../utils/responsiveUtil';
import useTheme from '../../hooks/useTheme';

interface KazanilanDavalarMenuProps {}

const KazanilanDavalarMenu: FC<KazanilanDavalarMenuProps> = () => {
	const { colors } = useTheme();

	return (
		<ScrollView
			horizontal={true}
			contentContainerStyle={[styles.kazanilanDavalarScrollView, { backgroundColor: colors.white }]}
			showsHorizontalScrollIndicator={false}>
			{kazanilanDavalarMenu.map((item, index) => {
				return (
					<View key={item.category + '_' + index.toString()} style={styles.kazanilanDavalarContainer}>
						<Pressable
							style={styles.kazanilanDavalarPressable}
							onPress={() =>
								NavigationService.push('Category', {
									category: item.category,
									categoryName: item.title,
									categoryType: 'normal',
								})
							}>
							<Image style={styles.kazanilanDavalarImage} source={item.image} />
							<Spacing space={R.dimen.xs_h} />
							<View style={styles.kazanilanDavalarView}>
								<Text
									flex={1}
									style={styles.kazanilanDavalarText}
									bold={true}
									textColor={colors.grays.t_11}
									children={item.title}
								/>
							</View>
						</Pressable>
						{index < kazanilanDavalarMenu.length - 1 && <Spacing space={R.dimen.m_w} />}
					</View>
				);
			})}
		</ScrollView>
	);
};

export default KazanilanDavalarMenu;

const styles = StyleSheet.create({
	kazanilanDavalarScrollView: {
		paddingHorizontal: R.dimen.l_w,
		paddingVertical: R.dimen.m_h,
	},
	kazanilanDavalarContainer: { flexDirection: 'row' },
	kazanilanDavalarPressable: { alignItems: 'center' },
	kazanilanDavalarImage: { height: getHeight(60), width: getHeight(60) },
	kazanilanDavalarView: {
		justifyContent: 'center',
		height: getHeight(25),
		width: getHeight(80),
		borderRadius: 5,
	},
	kazanilanDavalarText: { textAlign: 'center' },
});

type KazanilanDavalarMenu = {
	title: string;
	category: string;
	image: any;
};

const kazanilanDavalarMenu: KazanilanDavalarMenu[] = [
	{
		title: 'Polis',
		category: 'polis',
		image: require('../../assets/img/polis.png'),
	},
	{
		title: 'Pol. Adayı',
		category: 'polis-adayi',
		image: require('../../assets/img/polis-adayi.png'),
	},
	{
		title: 'Bekçi',
		category: 'bekci',
		image: require('../../assets/img/bekci.png'),
	},
	{
		title: 'Disiplin',
		category: 'disiplin-cezasi',
		image: require('../../assets/img/disiplin-cezasi.png'),
	},
	/*	{
		title: 'Atama',
		category: 'atama',
		image: require('../../assets/img/atama.png'),
	},*/
	{
		title: 'Eş Atama',
		category: 'es-atamasi',
		image: require('../../assets/img/es-atamasi.png'),
	},
	{
		title: 'Tazminat',
		category: 'tazminat-davasi',
		image: require('../../assets/img/tazminat-davasi.png'),
	},
	{
		title: 'Jandarma',
		category: 'jandarma',
		image: require('../../assets/img/jandarma.png'),
	},
	{
		title: 'Asker',
		category: 'asker',
		image: require('../../assets/img/asker.png'),
	},
	{
		title: 'Diğerleri',
		category: 'diger-memurlar',
		image: require('../../assets/img/diger-memurlar.png'),
	},
];

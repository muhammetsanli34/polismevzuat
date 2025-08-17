import React, { FC, useCallback, useEffect } from 'react';
import { Linking, SafeAreaView, ScrollView, StyleSheet, View } from 'react-native';
import { RootStackScreen } from '../../router/types/RootStackNavigatorTypes';
import useTheme from '../../hooks/useTheme';
import {
	CategoryList,
	FloatingButton,
	Slider,
	SoruCevap,
	Spacing,
	StoryPicker,
	SubCategory,
	UnderSlide,
} from '../../components';
import R from '../../resources';
import SplashScreen from 'react-native-splash-screen';
import { useDispatch } from 'react-redux';
import { getHomepage } from '../../store/home/homeAction';
import useReduxSelector from '../../hooks/useReduxSelector';
import NavigationService from '../../services/NavigationService';
import { FabButtonsListType } from '../../components/commons/Floating/FloatingButton';

interface Props extends RootStackScreen<'Feed'> {}

const FeedScreen: FC<Props> = () => {
	const { colors } = useTheme();
	const dispatch = useDispatch();
	const homepage = useReduxSelector(({ home }) => home.homepage);

	useEffect(() => {
		SplashScreen.hide();
		dispatch(getHomepage());
	}, [dispatch]);

	const fabButtons = useCallback(
		(): FabButtonsListType[] => [
			{
				title: 'Ara',
				icon: 'Phone',
				iconSize: R.dimen.l_h,
				backgroundColor: colors.white,
				color: colors.grays.t_12,
				onPress: () => Linking.openURL('tel:+905525594913'),
			},
			{
				title: 'WhatsApp',
				icon: 'Whatsapp',
				iconSize: R.dimen.l_h + R.dimen.xxs_h,
				backgroundColor: colors.white,
				color: colors.grays.t_12,
				onPress: () => Linking.openURL('https://wa.me/905525594913'),
			},
			{
				title: 'Profil',
				icon: 'Profile',
				iconSize: R.dimen.l_h + R.dimen.xxs_h,
				backgroundColor: colors.white,
				color: colors.grays.t_12,
				onPress: () => NavigationService.navigate('User'),
			},
		],
		[],
	);

	if (homepage) {
		return (
			<SafeAreaView style={{ flex: 1 }}>
				<ScrollView style={styles.container} nestedScrollEnabled={true}>
					<StoryPicker story={homepage.story} />
					<Slider data={homepage.slider} />
					<View style={{ backgroundColor: colors.white }}>
						<UnderSlide uri={homepage.under_slide} />
						<SubCategory data={homepage.sub_category} iconColor={colors.grays.t_10} />
					</View>
					<Spacing space={R.dimen.l_w} />
					<SoruCevap data={homepage.soru_cevap} />
					<Spacing space={R.dimen.l_w} />
					{homepage.adaylardan_gelen_sorular !== undefined && (
						<>
							<Slider data={homepage.adaylardan_gelen_sorular} inlineDots={true} />
							<Spacing space={R.dimen.l_w} />
						</>
					)}
					<CategoryList data={homepage.forum} title={'MEMURLAR FORUM'} categoryName={'memurlar-forum'} />
					<Spacing space={R.dimen.l_w} />
					<CategoryList data={homepage.guncel_haberler} title={'GÜNCEL HABERLER'} categoryName={'haberler'} />
					<Spacing space={R.dimen.l_w} />
					<CategoryList data={homepage.kazanilan_davalar} type={'image'} />
					<Spacing space={R.dimen.l_w} />
					<CategoryList data={homepage.bilgi} type={'row'} />
				</ScrollView>
				<FloatingButton
					fabs={fabButtons()}
					position={{ bottom: 100, left: 20 }}
					backgroundColor={colors.white}
					iconColor={colors.black}
				/>
			</SafeAreaView>
		);
	}

	return null;
};

export default FeedScreen;

const styles = StyleSheet.create({
	container: { paddingTop: 0 },
});

import React, { FC } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Text from '../../components/commons/Text';
import useTheme from '../../hooks/useTheme';
import R from '../../resources';
import FastImage from 'react-native-fast-image';
import Divider from '../../components/commons/Divider';
import { Spacing } from '../../components';

interface ApplicationsScreenProps {}

const ApplicationsScreen: FC<ApplicationsScreenProps> = () => {
	const { colors } = useTheme();
	return (
		<ScrollView
			contentContainerStyle={{
				paddingVertical: R.dimen.xl_h,
				paddingHorizontal: R.dimen.xl_h,
			}}
			style={[styles.container, { backgroundColor: colors.white }]}>
			<View
				style={{
					backgroundColor: colors.grays.t_2,
					paddingHorizontal: R.dimen.s_w,
					paddingVertical: R.dimen.s_h,
					borderRadius: 2,
					marginBottom: R.dimen.xl_h,
				}}>
				<Text bold>DİĞER ÜCRETSİZ UYGULAMALARIMIZ</Text>
			</View>
			<SectionView
				title={'POLİS MEVZUAT DUVAR KAĞIDI'}
				link={'https://play.google.com/store/apps/details?id=com.polismevzuat.duvarkagidi'}
				uri={'https://polismevzuat.com/api-v2/img/duvar_kagidi.png'}
				description={
					'Bu ugulama sayesinde mesleğinizle ilgili kaliteli duvar kağıtlarını seçip akıllı telefonlarınızdaki Ana Ekran ve Kilit Ekranınızı harika bir görselle güzelleştirebilirsiniz.'
				}
			/>
			<Spacing space={R.dimen.xl_h} />
			<Divider />
			<Spacing space={R.dimen.xl_h} />
			<SectionView
				title={'MEVZUATLAR KİTAPLIĞI'}
				link={'https://play.google.com/store/apps/details?id=com.polismevzuat.kitaplik'}
				uri={'https://polismevzuat.com/api-v2/img/kitaplik.png'}
				description={
					'Bu uygulama sayesinde bir çok kanun, yönetmelik ve diger mevzuatlara hızlıca erişebilirsiniz. Kitaplık şeklindeki şık ve basit arayüzü ile pratik bir şekilde kanunlara erişmenizi sağlar.'
				}
			/>
		</ScrollView>
	);
};

export default ApplicationsScreen;

const styles = StyleSheet.create({
	container: { flex: 1 },
});

interface ISectionView {
	title: string;
	link: string;
	uri: string;
	description: string;
}

const SectionView: FC<ISectionView> = ({ title, link, uri, description }) => {
	return (
		<React.Fragment>
			<Pressable
				onPress={() => Linking.openURL(link)}
				style={{
					flexDirection: 'row',
					alignItems: 'center',
					marginBottom: R.dimen.s_h,
				}}>
				<View
					style={{
						overflow: 'hidden',
						elevation: 6,
						padding: 10,
						height: R.dimen.xxl_h * 2.5,
						width: R.dimen.xxl_h * 2.5,
						borderRadius: (R.dimen.xxl_h * 2.5) / 2,
						marginRight: R.dimen.m_w,
						...R.palette.centerView,
					}}>
					<FastImage
						style={{
							height: R.dimen.xxl_h * 2.5,
							width: R.dimen.xxl_w * 2.5,
						}}
						source={{ uri: uri ? uri : 'https://polismevzuat.com/api/resimyok.png' }}
					/>
				</View>
				<Text bold children={title} />
			</Pressable>
			<Text
				style={{
					lineHeight: R.dimen.xl_h,
				}}
				children={description}
			/>
		</React.Fragment>
	);
};

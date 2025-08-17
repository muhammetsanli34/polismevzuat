import React, { FC } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet } from 'react-native';
import R from '../../resources';
import Icon from '../commons/icon/Icon';
import { SubCategoryType } from '../../utils/ApiRequestTypes';
import { getWidth } from '../../utils/responsiveUtil';
import Text from '../commons/Text';
import NavigationService from '../../services/NavigationService';

interface SubCategoryProps {
	data: SubCategoryType[];
	iconColor: string;
	size?: number;
}

const SubCategory: FC<SubCategoryProps> = ({ data, iconColor }) => {
	return (
		<ScrollView
			horizontal={true}
			style={styles.scrollView}
			showsHorizontalScrollIndicator={false}
			contentContainerStyle={styles.scrollViewContentContainer}>
			{data.map((item, index) => (
				<Pressable
					key={index.toString()}
					style={styles.itemContainer}
					onPress={() => {
						if (item.title === 'Kanunlar') {
							NavigationService.navigate('WebView', { uri: 'https://polismevzuat.com/kanunlar-ve-mevzuatlar' });
						} else {
							NavigationService.navigate('Category', {
								category: item.category,
								categoryType: 'normal',
								categoryName: item.title,
							});
						}
					}}>
					<Icon name={item.icon} color={iconColor} size={getWidth(30)} />
					<Text style={styles.itemText} children={item.title} />
				</Pressable>
			))}
		</ScrollView>
	);
};

export default SubCategory;

const styles = StyleSheet.create({
	scrollView: { marginVertical: R.dimen.l_h },
	scrollViewContentContainer: { paddingHorizontal: R.dimen.xxs_w, justifyContent: 'space-between' },
	itemContainer: { justifyContent: 'center', alignItems: 'center', width: getWidth(94) },
	itemText: { marginTop: R.dimen.s_h },
});

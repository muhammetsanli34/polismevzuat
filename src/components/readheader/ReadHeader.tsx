import React, { FC, useEffect, useState } from 'react';
import { Image, View } from 'react-native';
import { Spacing } from '../index';
import R from '../../resources';
import FastImage from 'react-native-fast-image';
import NewsShare from '../share';
import Text from '../commons/Text';
import { BaseResponse } from '../../utils/ApiRequestTypes';
import useTheme from '../../hooks/useTheme';

interface ReadHeaderProps {
	data: BaseResponse;
	commentPress: () => void;
}

const ReadHeader: FC<ReadHeaderProps> = ({ data, commentPress }) => {
	const { colors } = useTheme();
	const [imageHeight, setImageHeight] = useState<number>(0);

	useEffect(() => {
		Image.getSize(data.image ? data.image : 'https://polismevzuat.com/api/resimyok.png', (w, h) => {
			setImageHeight(h * (R.dimen.width / R.dimen.height));
		});
	}, [data.image]);

	return (
		<View>
			<View style={{ paddingHorizontal: R.dimen.m_w }}>
				<Text fonts={'medium'} heading={'h3'} children={data.title} />
				<Spacing space={R.dimen.xs_h} />
				<Text textColor={colors.grays.t_9} heading={'h4'} fonts={'italic'} children={data.summary} />
			</View>
			<View>
				<Spacing space={R.dimen.s_h} />
				<FastImage
					resizeMode={FastImage.resizeMode.stretch}
					style={{ height: imageHeight > 200 ? imageHeight : imageHeight * 1.5, width: R.dimen.width }}
					source={{ uri: data.image ? data.image : 'https://polismevzuat.com/api/resimyok.png' }}
				/>
			</View>
			<View style={{ paddingHorizontal: R.dimen.m_w }}>
				<Spacing space={R.dimen.s_h} />
				<NewsShare data={data} commentPress={commentPress} />
			</View>
		</View>
	);
};

export default ReadHeader;

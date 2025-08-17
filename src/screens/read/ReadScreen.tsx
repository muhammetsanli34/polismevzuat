import React, { FC, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, SafeAreaView, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { RootStackScreen } from '../../router/types/RootStackNavigatorTypes';
import R from '../../resources';
import { useStyle } from 'react-native-style-utilities';
import useTheme from '../../hooks/useTheme';
import RenderHtml, { MixedStyleDeclaration } from 'react-native-render-html';
import OtherNews from '../../components/othernews';
import ReadHeader from '../../components/readheader';
import { Comments, Spacing } from '../../components';
import Api from '../../utils/Api';
import { CommentsResponse } from '../../utils/ApiRequestTypes';
import Text from '../../components/commons/Text';

interface ReadScreenProps extends RootStackScreen<'Read'> {}

const ReadScreen: FC<ReadScreenProps> = (props) => {
	const { colors } = useTheme();

	const refCommentInput = useRef<TextInput>(null);
	let data = useMemo(() => props.route.params?.data, [props.route.params.data]);
	// const categoryName = useMemo(() => props.route.params?.categoryName, [props.route.params.categoryName]);
	const postName = useMemo(() => props.route.params?.postName ?? '', [props.route.params.postName]);

	const [commentsData, setCommentsData] = useState<CommentsResponse | undefined>(undefined);

	function getComments(id: number) {
		Api.getTheComments(id).then((res) => {
			setCommentsData(res);
		});
	}

	useEffect(() => {
		if (data !== undefined) {
			getComments(data.id);
		} else {
			Api.getTheSinglePost(postName).then((res) => {
				props.navigation.setParams({
					data: res,
				});
			});
		}
	}, [data, postName, props.navigation]);

	// ***** STYLE START *****
	const containerStyle = useStyle(() => [styles.container, { backgroundColor: colors.white }]);
	const contentWidth = useMemo(() => R.dimen.width - R.dimen.xl_h, []);
	const tagStyles: Readonly<Record<string, MixedStyleDeclaration>> = useMemo(
		() => ({
			a: {
				fontSize: R.fontSize.h4,
				textDecorationLine: 'none',
				color: colors.secondary.t_9,
				lineHeight: R.dimen.xl_h,
			},
			em: {
				fontStyle: 'normal',
			},
			p: {
				marginVertical: R.dimen.m_h,
				lineHeight: R.dimen.xl_h + R.dimen.xs_h,
			},
		}),
		[colors.secondary.t_9],
	);
	const defaultTextStyle = useStyle(
		() => ({ ...R.fonts.normal, fontSize: R.fontSize.h4, lineHeight: R.dimen.xl_h, color: colors.grays.t_12 }),
		[colors.grays],
	);

	// ***** STYLE END *****

	if (data === undefined) {
		return (
			<View style={styles.infoContainer}>
				<Text style={styles.infoText} heading={'h3'} children={'Lütfen bekleyiniz'} />
				<ActivityIndicator color={colors.primary.t_8} size={'large'} />
			</View>
		);
	}

	return (
		<ScrollView style={containerStyle}>
			<SafeAreaView style={{ flex: 1, paddingBottom: 50 }}>
				<ReadHeader
					data={data}
					commentPress={() => {
						refCommentInput.current?.focus();
					}}
				/>
				<View style={{ paddingHorizontal: R.dimen.m_w }}>
					<RenderHtml
						source={{ html: data.content }}
						contentWidth={contentWidth}
						defaultTextProps={{ style: defaultTextStyle }}
						tagsStyles={tagStyles}
						ignoredStyles={['height', 'width', 'display']}
					/>
					{data.category.slug !== 'memurlar-forum' ? <OtherNews postID={data.id} /> : <Spacing space={R.dimen.l_h} />}
					<Comments ref={refCommentInput} data={commentsData} url={data.url} postID={data.id} />
				</View>
			</SafeAreaView>
		</ScrollView>
	);
};

export default ReadScreen;

const styles = StyleSheet.create({
	container: {
		flex: 1,
		paddingVertical: R.dimen.m_h,
	},
	infoContainer: { flex: 1, ...R.palette.centerView },
	infoText: { textAlign: 'center' },
});

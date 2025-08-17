import React, { FC, useEffect, useMemo, useRef, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { RootStackScreen } from '../../router/types/RootStackNavigatorTypes';
import OtherNews from '../../components/othernews';
import { useStyle } from 'react-native-style-utilities';
import useTheme from '../../hooks/useTheme';
import R from '../../resources';
import WebView from 'react-native-webview';
import IframeRenderer, { iframeModel } from '@native-html/iframe-plugin';
import RenderHTML from 'react-native-render-html';
import { Comments } from '../../components';
import NewsShare from '../../components/share';
import Api from '../../utils/Api';
import { CommentsResponse } from '../../utils/ApiRequestTypes';

interface VideoScreenProps extends RootStackScreen<'Video'> {}

const VideoScreen: FC<VideoScreenProps> = (props) => {
	const { colors } = useTheme();

	const refCommentInput = useRef<TextInput>(null);
	const [commentsData, setCommentsData] = useState<CommentsResponse | undefined>(undefined);

	const renderers = {
		iframe: IframeRenderer,
	};

	const customHTMLElementModels = {
		iframe: iframeModel,
	};

	const data = useMemo(() => props.route.params.data, [props.route.params.data]);

	function getComments(id: number) {
		Api.getTheComments(id).then((res) => {
			setCommentsData(res);
		});
	}

	useEffect(() => {
		if (data !== undefined) {
			getComments(data.id);
		}
	}, [data]);

	const containerStyle = useStyle(() => [styles.container, { backgroundColor: colors.white }]);

	return (
		<ScrollView style={containerStyle}>
			<SafeAreaView style={styles.safeArea}>
				<RenderHTML
					renderers={renderers}
					WebView={WebView}
					source={{ html: getHtml(data.content) }}
					customHTMLElementModels={customHTMLElementModels}
					ignoredStyles={['height', 'width', 'display']}
					contentWidth={R.dimen.width - R.dimen.m_h * 2}
					renderersProps={{
						iframe: {
							scalesPageToFit: true,
						},
					}}
				/>
				<View style={{ paddingHorizontal: R.dimen.m_w, marginVertical: R.dimen.xs_h }}>
					<NewsShare
						data={data}
						commentPress={() => {
							refCommentInput.current?.focus();
						}}
					/>
				</View>
				<OtherNews postID={data.id} />
				<Comments ref={refCommentInput} data={commentsData} url={data.url} postID={data.id} />
			</SafeAreaView>
		</ScrollView>
	);
};

export default VideoScreen;

const styles = StyleSheet.create({
	container: {
		flex: 1,
		paddingVertical: R.dimen.m_h,
		paddingHorizontal: R.dimen.m_w,
	},
	safeArea: { flex: 1, paddingBottom: R.dimen.xxl_h + R.dimen.l_h },
});

function getHtml(content: string) {
	return `<!DOCTYPE html>
	<html>
		<head>
			<meta http-equiv="content-type" content="text/html; charset=utf-8">
			<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0">
			<style type="text/css">
				body {
					margin: 0;
					padding: 0;
				}
			</style>
		</head>
		<body>
			${content}
		</body>
	</html>`;
}

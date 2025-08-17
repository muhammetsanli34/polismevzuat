import React, { FC, useEffect, useMemo, useRef, useState } from 'react';
import { Alert, FlatList, ListRenderItem, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { CommentsResponse, ICommentsChildren, ICommentsParent } from '../../utils/ApiRequestTypes';
import useTheme from '../../hooks/useTheme';
import R from '../../resources';
import Icon from '../commons/icon/Icon';
import Text from '../commons/Text';
import { Spacing } from '../index';
import { getHeight, getWidth } from '../../utils/responsiveUtil';
import type { ITheme } from '../../store/theme/ThemeTypes';
import Api from '../../utils/Api';
import NavigationService from '../../services/NavigationService';
import useReduxSelector from '../../hooks/useReduxSelector';

interface CommentsProps {
	data: CommentsResponse | undefined;
	url: string;
	postID: number;
}

const Comments = React.forwardRef<TextInput, CommentsProps>((props, ref) => {
	const { colors } = useTheme();

	const data = useMemo(() => props.data, [props.data]);

	if (data === undefined) {
		return <View />;
	}

	const _renderItem: ListRenderItem<ICommentsParent> = ({ item, index }) => {
		return <RenderItem item={item} url={props.url} index={index} colors={colors} />;
	};

	return (
		<View style={styles.container}>
			<CommentHeader ref={ref} postID={props.postID} />
			{data.comment_count > 0 && (
				<View>
					<FlatList keyExtractor={(item) => item.comment_ID.toString()} data={data.comments} renderItem={_renderItem} />
				</View>
			)}
		</View>
	);
});

export default Comments;

const styles = StyleSheet.create({
	container: { flex: 1 },
});

const CommentHeader = React.forwardRef<TextInput, { postID: number }>(({ postID }, ref) => {
	const { colors } = useTheme();
	const { isLogin, userData } = useReduxSelector(({ user }) => user);

	const [name, setName] = useState('');
	const [isChecked, setChecked] = useState<boolean>(false);
	const [comment, setComment] = useState('');

	const refCommentInput = useRef<TextInput>(null);

	useEffect(() => {
		if (isLogin && userData !== undefined) {
			setName(userData.user.displayName);
		}
	}, [isLogin, userData]);

	return (
		<View style={{ backgroundColor: colors.grays.t_1, borderRadius: 6 }}>
			<View style={[stylesCommentHeader.commentsContainer, { borderColor: colors.grays.t_4, borderRadius: 10 }]}>
				<View style={stylesCommentHeader.commentNameInputContainer}>
					<Icon name={'Profile'} color={colors.grays.t_4} />
					<TextInput
						ref={ref}
						style={[stylesCommentHeader.commentNameInput, { color: colors.grays.t_8 }]}
						placeholder={'Adınız'}
						placeholderTextColor={colors.grays.t_4}
						numberOfLines={1}
						underlineColorAndroid={'transparent'}
						selectionColor={colors.grays.t_10}
						value={name}
						onChangeText={setName}
						onSubmitEditing={() => refCommentInput.current?.focus()}
						returnKeyType={'next'}
					/>
				</View>
				<View
					style={[
						stylesCommentHeader.commentContainer,
						{ borderTopColor: colors.grays.t_4, borderBottomColor: colors.grays.t_4 },
					]}>
					<TextInput
						ref={refCommentInput}
						style={[stylesCommentHeader.commentInput, { color: colors.grays.t_8 }]}
						placeholder={'Yorum yaz...'}
						placeholderTextColor={colors.grays.t_9}
						numberOfLines={4}
						multiline={true}
						underlineColorAndroid={'transparent'}
						selectionColor={colors.grays.t_10}
						value={comment}
						onChangeText={setComment}
					/>
					<Text heading={'h6'} textColor={colors.grays.t_6} children={'En az 10 karakter gerekli'} />
				</View>
				<View style={stylesCommentHeader.commentSendButtonContainer}>
					<View style={stylesCommentHeader.commentAgreementContainer}>
						<TouchableOpacity
							style={[stylesCommentHeader.commentCheckedButton, { borderColor: colors.grays.t_8 }]}
							onPress={() => setChecked((x) => !x)}>
							{isChecked && <Icon name={'Check'} size={R.dimen.s_h} color={colors.success.t_5} />}
						</TouchableOpacity>
						<TouchableOpacity
							style={{ flex: 1 }}
							onPress={() =>
								NavigationService.navigate('WebView', {
									uri: 'https://polismevzuat.com/bilgilendirme/kullanici-sozlesmesi/',
								})
							}>
							<Text heading={'h6'} textColor={colors.grays.t_8} children={'Sözleşmeyi Okudum, Onaylıyorum'} />
						</TouchableOpacity>
					</View>
					<View style={{ flex: 0, backgroundColor: 'yellow' }} />
					<TouchableOpacity
						style={[stylesCommentHeader.commentSendButton, { backgroundColor: colors.grays.t_2 }]}
						onPress={() => {
							if (name.length >= 3) {
								if (comment.length >= 10) {
									if (isChecked) {
										Api.sendComment(name, comment, postID.toString()).finally(() => {
											setComment('');
											setName('');
											setChecked(false);
										});
									} else {
										Alert.alert('Uyarı', 'Sözleşmeyi okuyup, onaylayınız');
									}
								} else {
									Alert.alert('Uyarı', 'Yorumunuz en az 10 karakter olmalı');
								}
							} else {
								Alert.alert('Uyarı', 'Lütfen adınızı girin');
							}
						}}>
						<Text bold={true} textColor={colors.grays.t_8} children={'Gönder'} />
					</TouchableOpacity>
				</View>
			</View>
		</View>
	);
});

const stylesCommentHeader = StyleSheet.create({
	container: { flex: 1, paddingHorizontal: R.dimen.l_w },
	commentsContainer: { borderWidth: 0.7, paddingHorizontal: R.dimen.l_w },
	commentNameInputContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		minHeight: R.dimen.xxl_h,
	},
	commentNameInput: {
		flex: 1,
		fontSize: R.fontSize.h3,
		letterSpacing: -0.3,
		marginLeft: R.dimen.s_w,
	},
	commentContainer: {
		borderTopWidth: 0.7,
		borderBottomWidth: 0.7,
	},
	commentInput: {
		flex: 1,
		fontSize: R.fontSize.h4,
		letterSpacing: -0.3,
		textAlignVertical: 'top',
		minHeight: R.dimen.xxl_h,
	},
	commentSendButtonContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingHorizontal: R.dimen.xs_w,
		paddingVertical: R.dimen.s_h,
	},
	commentSendButton: {
		paddingVertical: R.dimen.s_h,
		paddingHorizontal: R.dimen.l_w,
		borderRadius: 4,
	},
	commentAgreementContainer: {
		flex: 1,
		flexDirection: 'row',
	},
	commentCheckedButton: {
		borderWidth: 1,
		height: getHeight(18),
		width: getHeight(18),
		marginRight: R.dimen.m_w,
		...R.palette.centerView,
	},
});

interface IRenderItem {
	item: ICommentsParent | ICommentsChildren;
	url: string;
	index: number;
	colors: ITheme;
}

const RenderItem: FC<IRenderItem> = ({ item, url, colors }) => {
	return (
		<View style={renderItemStyles.container}>
			<View style={renderItemStyles.flex}>
				<View style={renderItemStyles.profileInfoContainer}>
					<View style={renderItemStyles.leftWidthContainer}>
						<Icon name={'Profile'} color={colors.grays.t_4} size={R.dimen.l_h} />
					</View>
					<Text flex={1} bold textColor={colors.error.t_9} children={item.comment_author} />

					<TouchableOpacity
						style={renderItemStyles.voteButton}
						onPress={() => {
							Api.voteComment(item.comment_ID, 'like', url);
						}}>
						<Icon name={'Like'} size={R.dimen.m_h} color={colors.grays.t_4} />
						<Spacing space={R.dimen.xs_w} />
						<Text heading={'h6'} children={item.comment_vote.like.toString()} />
					</TouchableOpacity>

					<Spacing space={R.dimen.m_w} />

					<TouchableOpacity
						style={renderItemStyles.voteButton}
						onPress={() => {
							Api.voteComment(item.comment_ID, 'dislike', url);
						}}>
						<View style={renderItemStyles.dislikeButton}>
							<Icon name={'Like'} size={R.dimen.m_h} color={colors.grays.t_4} />
						</View>
						<Spacing space={R.dimen.xs_w} />
						<Text heading={'h6'} children={item.comment_vote.dislike.toString()} />
					</TouchableOpacity>
				</View>
				<View style={renderItemStyles.commentContainer}>
					<View style={renderItemStyles.leftWidthContainer} />
					<View
						style={[
							renderItemStyles.subContainer,
							{
								backgroundColor: colors.grays.t_1,
							},
						]}>
						<Text style={renderItemStyles.commentText} flex={1} heading={'h5'} children={item.comment_content} />
					</View>
				</View>
			</View>
			{item.comment_children &&
				item.comment_children.map((item, index) => (
					<RenderItem key={index.toString()} item={item} index={index} colors={colors} url={url} />
				))}
		</View>
	);
};

const renderItemStyles = StyleSheet.create({
	container: {
		flex: 1,
		paddingHorizontal: R.dimen.l_w,
		paddingBottom: R.dimen.m_h,
	},
	flex: { flex: 1 },
	profileInfoContainer: {
		flex: 0,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		paddingVertical: R.dimen.m_h,
	},
	leftWidthContainer: { width: getWidth(20) },
	voteButton: { flexDirection: 'row', alignItems: 'center' },
	dislikeButton: {
		transform: [
			{
				scale: -1,
			},
		],
	},
	commentContainer: { flex: 1, flexDirection: 'row' },
	subContainer: {
		flex: 1,
		paddingVertical: R.dimen.s_h,
		paddingHorizontal: R.dimen.s_w,
		borderRadius: 6,
	},
	commentText: {
		lineHeight: R.dimen.l_h + R.dimen.xs_h,
		letterSpacing: -0.3,
	},
});

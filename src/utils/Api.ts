import AxiosService from '../services/AxiosService';
import { Alert, Dimensions } from 'react-native';
import {
	BaseResponse,
	CategoryLazyType,
	CommentsResponse,
	HomepageResponse,
	IUserComments,
	SearchType,
} from './ApiRequestTypes';
import axios from 'axios';
import CookieManager from '@react-native-cookies/cookies';
import { dispatch } from '../store/configureStore';

const { width } = Dimensions.get('window');

export type LoginDataType = {
	user: {
		id: number;
		avatar: string;
		displayName: string;
		email: string;
	};
	userInteractionsCount: {
		numberOfFavoritePosts: number;
		numberOfComments: number;
	};
};

class Api {
	static login = async (username: string, password: string) => {
		await CookieManager.clearAll();
		return new Promise<LoginDataType>((resolve, reject) => {
			AxiosService.getCMD<LoginDataType>('login', { username, password })
				.then((res) => {
					resolve(res.data);
				})
				.catch((err) => {
					if (err.response && err.response.data && err.response.data?.success === false) {
						Alert.alert('Uyarı', err.response.data?.data?.message ?? 'Bir şeyler ters gitti. Tekrar deneyiniz');
						reject();
					}
				});
		});
	};
	static register = async (
		name: string,
		surname: string,
		username: string,
		email: string,
		password: string,
		passwordAgain: string,
	) => {
		await CookieManager.clearAll();
		return new Promise<LoginDataType>((resolve, reject) => {
			AxiosService.getCMD<LoginDataType>('register', { name, surname, username, email, password, passwordAgain })
				.then((res) => {
					resolve(res.data);
				})
				.catch((err) => {
					if (err.response && err.response.data && err.response.data?.success === false) {
						Alert.alert('Uyarı', err.response.data?.data?.message ?? 'Bir şeyler ters gitti. Tekrar deneyiniz');
						reject();
					}
				});
		});
	};

	static getTheSinglePost = async (postname: string) => {
		return new Promise<BaseResponse>((resolve, reject) => {
			AxiosService.getCMD<BaseResponse>('getTheSinglePost', { postname }).then((res) => {
				resolve(res.data);
			});
		});
	};

	static getUserFavorites = async (user_id: number, page = 1) => {
		return new Promise<BaseResponse[] | []>((resolve, reject) => {
			AxiosService.getCMD<BaseResponse[] | []>('getUserFavorites', { user_id, page }).then((res) => {
				resolve(res.data);
			});
		});
	};

	static getUserComments = async (user_id: number, page = 1) => {
		return new Promise<IUserComments[] | []>((resolve, reject) => {
			AxiosService.getCMD<IUserComments[] | []>('getUserComments', { user_id, page }).then((res) => {
				resolve(res.data);
			});
		});
	};

	static userData = async (user_id: number) => {
		await CookieManager.clearAll();
		AxiosService.getCMD<LoginDataType>('userProfile', { user_id }).then((res) => {
			dispatch({ type: 'USER_DATA', payload: res.data });
		});
	};

	static getHomepage = () => {
		return new Promise<HomepageResponse>((resolve, reject) => {
			AxiosService.getCMD<HomepageResponse>('homepage', { w: width }).then((res) => resolve(res.data));
		});
	};

	static postLike = (postID: number): Promise<boolean> => {
		return new Promise((resolve, reject) => {
			return axios
				.get('https://www.polismevzuat.com/wp-content/themes/birhaber/api.php', {
					params: { type: 'like', id: postID },
				})
				.then((res) => {
					if (res.data === 'Error') {
						Alert.alert('Daha önceden beğenmişsiniz');
						resolve(false);
					} else {
						resolve(true);
					}
				})
				.catch(() => {
					Alert.alert('Daha önceden beğenmişsiniz');
					reject();
				});
		});
	};

	static getOtherNews = (postID: number): Promise<BaseResponse[]> => {
		return new Promise<BaseResponse[]>((resolve, reject) => {
			AxiosService.getCMD<BaseResponse[]>('other_news', { id: postID }).then((res) => resolve(res.data));
		});
	};

	static getCategory = (category: string, page?: number) => {
		const _page = page ? page : 1;
		return new Promise<CategoryLazyType>((resolve, reject) => {
			AxiosService.getCMD<CategoryLazyType>('category', { category_name: category, limit: 14, page: _page })
				.then((res) => {
					resolve(res.data);
				})
				.catch(() => reject());
		});
	};

	static getSearch = (searchText: string) => {
		return new Promise<SearchType[]>((resolve, reject) => {
			AxiosService.getCMD<SearchType[]>('search', { search: searchText, limit: 10 })
				.then((res) => {
					resolve(res.data);
				})
				.catch(() => reject());
		});
	};

	static getTheComments = (post_id: number) => {
		return new Promise<CommentsResponse>((resolve, reject) => {
			AxiosService.getCMD<CommentsResponse>('comments', { post_id })
				.then((res) => {
					resolve(res.data);
				})
				.catch(() => reject());
		});
	};

	static sendComment = (author: string, comment: string, comment_post_ID: string): Promise<boolean> => {
		let formData = new FormData();
		formData.append('author', author);
		formData.append('comment', comment);
		formData.append('comment_post_ID', comment_post_ID);

		return new Promise((resolve, reject) => {
			return AxiosService.post('https://polismevzuat.com/wp-comments-post.php', formData).then((res) => {
				if (res.status === 200) {
					resolve(true);
					Alert.alert('Başarılı', 'Yorumunuz başarıyla gönderildi. Editör onayından sonra yayınlanacaktır');
				} else {
					reject(false);
					Alert.alert('Uyarı', 'Yorumun gönderme başarısız');
				}
			});
		});
	};

	static voteComment = (commentID: string, type: 'like' | 'dislike', url: string) => {
		const formData = new FormData();
		formData.append('action', 'voteComment');
		formData.append('comment_id', commentID);
		formData.append('like', type);
		AxiosService.post('https://polismevzuat.com/wp-admin/admin-ajax.php', formData, {
			headers: { referer: url },
		}).then((res) => {
			if (res) {
				/*if (type === 'like') {
					resolve(true);
				} else {
					resolve(false);
				}*/
				Alert.alert('Başarılı', 'Yorum başarıyla oylandı');
			} else {
				Alert.alert('Uyarı', 'Bu yorumu daha önce oylamışsınız.');
			}
		});
	};
}

export default Api;

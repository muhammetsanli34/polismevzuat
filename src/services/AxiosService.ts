import axios, { AxiosInstance } from 'axios';
import { Dimensions } from 'react-native';

type ApiCmdType = {
	homepage: 'homemapage';
	other_news: 'other_news';
	category: 'category';
	search: 'search';
	comments: 'comments';
	login: 'login';
	register: 'register';
	userProfile: 'userProfile';
	getTheSinglePost: 'getTheSinglePost';
	getUserFavorites: 'getUserFavorites';
	getUserComments: 'getUserComments';
};
const { width } = Dimensions.get('window');

class AxiosService {
	static firstInit = false;

	static axiosService: AxiosInstance = axios.create({
		baseURL: 'https://www.polismevzuat.com/api-v2',
		headers: { 'Content-Type': 'application/json' },
	});

	public static get<T>(url: string, params = {}) {
		return AxiosService.axiosService.get<T>(url, { params });
	}

	public static getCMD<T>(cmd: keyof ApiCmdType, params = {}) {
		return AxiosService.axiosService.get<T>('', { params: { cmd, ...params, w: Math.round(width) } });
	}

	static post = AxiosService.axiosService.post;

	static init = () => {
		if (AxiosService.firstInit) {
			return;
		}

		AxiosService.firstInit = true;

		if (__DEV__) {
			AxiosService.axiosService.interceptors.response.use(
				(res) => {
					console.log({
						method: res.config.method,
						...res.config.params,
						headers: res.config.headers,
						data: res.data?.data ?? undefined,
						errors: res.data?.errors ?? undefined,
					});
					return Promise.resolve(res);
				},
				(error) => {
					console.log('İstekte hata var!', error);
					return Promise.reject(error);
				},
			);
		}
	};

	static setCommon(commonName, commonValue) {
		AxiosService.axiosService.defaults.headers.common[commonName] = commonValue;
	}

	static deleteCommon(commonName) {
		delete AxiosService.axiosService.defaults.headers.common[commonName];
	}
}

export default AxiosService;

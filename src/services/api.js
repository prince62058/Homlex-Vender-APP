import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';

export const baseURL = 'https://api.essindiaonline.com/api'
export const CDN_BASE_URL = 'https://satyakabir-bucket.sgp1.digitaloceanspaces.com/'
export const http2 = CDN_BASE_URL
// export const http3 = 'https://tranmuzi.ofertasya.net/user/gallery/'
// export const http4 = 'https://tranmuzi.ofertasya.net/user/gallery/video/'

const http = axios.create({
	baseURL: 'https://api.essindiaonline.com/api',
	timeout: 100000,
	headers: {
		'Content-Type': 'application/json',
		Accept: 'application/json',
		// ApiToken: 'U0RvR2x0SEZYa0ljSzgxUkFCUHZpRUpvREFlb0FuTFBPSFA=',
	},
});
// export const http2 = 'https://medzine.svisf.in/'
http.interceptors.request.use(
	async (config) => {
		const state = await NetInfo.fetch();
		if (!state.isConnected) {
			return Promise.reject({
				message: 'No internet connection. Please check your network settings.',
				isOffline: true
			});
		}

		const token = await AsyncStorage.getItem('@USER_TOKEN');
		// const signup_token = await AsyncStorage.getItem('@SIGNUP_TOKEN');
		// if(signup_token) config.headers.Authorization = `Bearer ${signup_token}`;
		if (token) config.headers.Authorization = `Bearer ${token}`;
		return config;
	},
	(error) => {
		return Promise.reject(error);
	},
);
export default http;

import axios from "axios";

import { AuthApi, Configuration, OtpApi, ProductFinderApi, UserApi, UserProfileApi, UserNotificationApi, FavoriteProductsApi, GptApi } from './api-back'


import apiInterceptorInstance from './interceptor'

const configuration = new Configuration({
    basePath: import.meta.env.VITE_BASE_API
})


export const Api = axios.create({
  baseURL: import.meta.env.VITE_BASE_API
});

const authApi = new AuthApi(configuration, undefined, apiInterceptorInstance)
const userApi = new UserApi(configuration, undefined, apiInterceptorInstance)
const favoriteProductsApi = new FavoriteProductsApi(configuration, undefined, apiInterceptorInstance)
const otpApi = new OtpApi(configuration, undefined, apiInterceptorInstance)
const notificationApi = new UserNotificationApi(configuration, undefined, apiInterceptorInstance)
const productFinderApi = new ProductFinderApi(configuration, undefined, apiInterceptorInstance)
const useUserProfileApi = new UserProfileApi(configuration, undefined, apiInterceptorInstance)
const gptApi = new GptApi(configuration, undefined, apiInterceptorInstance)



export {
    authApi,
    userApi,
    otpApi,
    productFinderApi,
    useUserProfileApi,
    notificationApi,
    favoriteProductsApi,
    gptApi
}


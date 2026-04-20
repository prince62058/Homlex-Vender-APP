import { RNToasty } from "react-native-toasty";
import { AUTH_TOKEN, GET_IDCARD, GET_PARTNER_PROFILE, OTP_NUMBER, PROFILE_VERIFICATION, USER_DATA } from "../types"
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as mockData from "../../constants/mockData";

export const SendOtpApi = (postData, navigation, cb, postData2) => dispatch => {
    cb && cb(true)
    // Mocking success response
    setTimeout(() => {
        dispatch({
            type: OTP_NUMBER,
            payload: "1234" // Mock OTP
        })

        if (postData?.check == true) {
            navigation && navigation.navigate("Varification", { postData: postData, page: "login" })
        } else {
            navigation && navigation.navigate("Varification", { postData: postData2, page: "register" })
        }
        cb && cb(false)
    }, 1000);
};


export const LoginApi = (postData, cb) => dispatch => {
    cb && cb(true)
    // Mocking success response
    setTimeout(async () => {
        const mockAuth = {
            token: "mock_token_123",
            _id: mockData.MOCK_USER._id
        }

        dispatch({
            type: AUTH_TOKEN,
            payload: mockAuth.token
        })
        dispatch({
            type: PROFILE_VERIFICATION,
            payload: true
        })

        await AsyncStorage.setItem('@USER_TOKEN', mockAuth.token)
        await AsyncStorage.setItem('@USER_ID', mockAuth._id)
        dispatch(GetUserApi())

        cb && cb(false)
    }, 1000);
};


export const RegisterApi = (postData, cb) => dispatch => {
    cb && cb(true)
    // Mocking success response
    setTimeout(async () => {
        const mockAuth = {
            token: "mock_token_123",
            _id: mockData.MOCK_USER._id
        }

        dispatch({
            type: USER_DATA,
            payload: mockData.MOCK_USER
        })

        dispatch({
            type: AUTH_TOKEN,
            payload: mockAuth.token
        })
        dispatch({
            type: PROFILE_VERIFICATION,
            payload: true
        })

        await AsyncStorage.setItem('@USER_TOKEN', mockAuth.token)
        await AsyncStorage.setItem('@USER_ID', mockAuth._id)
        dispatch(GetUserApi())
        cb && cb(false)
    }, 1000);
};

export const callStateApi = (check) => async dispatch => {
    dispatch({
        type: PROFILE_VERIFICATION,
        payload: check
    })
    dispatch(GetPartnerProfileApi())
}

export const GetUserApi = (cb) => async dispatch => {
    // Mocking success response
    setTimeout(() => {
        dispatch({
            type: USER_DATA,
            payload: mockData.MOCK_USER
        })
        dispatch(callStateApi(mockData.MOCK_USER.check))

        cb && cb(false)
    }, 500);
};


export const CreatePartnerApi = (postData, cb) => async dispatch => {
    cb && cb(true)
    // Mocking success response
    setTimeout(() => {
        mockData.MOCK_USER.check = true; // Make sure back-to-back fetching yields 'true' 
        // We DO NOT call GetUserApi here because it would auto-navigate instantly.
        dispatch(GetPartnerProfileApi())
        cb && cb(false, "success")
    }, 1000);
};

export const GetPartnerProfileApi = (cb) => async dispatch => {
    // Mocking success response
    setTimeout(() => {
        dispatch({
            type: GET_PARTNER_PROFILE,
            payload: mockData.MOCK_PARTNER_PROFILE
        })

        cb && cb(false)
    }, 500);
};

export const UpdatePartnerApi = (postData, partnerId, cb) => async dispatch => {
    cb && cb(true)
    // Mocking success response
    setTimeout(() => {
        mockData.MOCK_USER.check = true;
        dispatch(GetPartnerProfileApi())
        cb && cb(false, "success")
    }, 1000);
};


export const UpdateUserApi = (postData, navigation, cb) => async dispatch => {
    cb && cb(true)
    // Mocking success response
    setTimeout(() => {
        dispatch(GetUserApi())
        navigation && navigation.goBack()
        cb && cb(false)
    }, 1000);
};


export const LogOut = () => async dispatch => {
    await AsyncStorage.removeItem('@USER_TOKEN')
    await AsyncStorage.removeItem('@USER_ID')
    await AsyncStorage.clear()
    dispatch({
        type: AUTH_TOKEN,
        payload: null
    })
    dispatch({
        type: USER_DATA,
        payload: null
    })
    dispatch({
        type: GET_IDCARD,
        payload: null
    })
    dispatch({
        type: PROFILE_VERIFICATION,
        payload: false
    })
}
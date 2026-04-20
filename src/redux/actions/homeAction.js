import { RNToasty } from "react-native-toasty";
import { GET_ACCEPTED_ORDER, GET_ALL_ORDER, GET_COMPLETED_ORDER, GET_IDCARD, GET_PENDING_ORDER, HOME_COUNT, } from "../types"
import * as mockData from "../../constants/mockData";
import http from "../../services/api";

export const GetHomeApi = (city) => async dispatch => {
    // Mocking success response
    setTimeout(() => {
        dispatch({
            type: HOME_COUNT,
            payload: mockData.MOCK_HOME_DASHBOARD
        })
    }, 200);
};


export const GetPendingOrderApi = (city, navigation, cb, page = 1) => async (dispatch, getState) => {
    cb && cb(true)
    try {
        const response = await http.get(`eCommerce/partner/getOrders?status=PENDING&page=${page}`);
        if (response.data.success) {
            dispatch({
                type: GET_PENDING_ORDER,
                payload: response.data,
                page: page
            })
            cb && cb(false, "success")
        } else {
            cb && cb(false, "error")
        }
    } catch (error) {
        // console.log("GetPendingOrderApi Error:", error);
        cb && cb(false, "error")
    }
};


export const AcceptOrderApi = (orderId, cb) => async (dispatch, getState) => {
    cb && cb(true)
    const { currentLocation } = getState().location
    // Mocking success response
    setTimeout(() => {
        RNToasty.Success({
            title: "Order Accepted",
            duration: 2,
        });
        dispatch(GetPendingOrderApi(currentLocation?.city))
        dispatch(GetHomeApi(currentLocation?.city))
        cb && cb(false, "success")
    }, 200);
};


export const GetAcceptedOrderApi = (navigation, cb, page = 1) => async (dispatch, getState) => {
    cb && cb(true)
    try {
        const response = await http.get(`eCommerce/partner/getOrders?status=ORDERED&page=${page}`);
        if (response.data.success) {
            dispatch({
                type: GET_ACCEPTED_ORDER,
                payload: response.data,
                page: page
            })
            cb && cb(false, "success")
        } else {
            cb && cb(false, "error")
        }
    } catch (error) {
        // console.log("GetAcceptedOrderApi Error:", error);
        cb && cb(false, "error")
    }
};


export const OnTheWayApi = (orderId, cb) => async (dispatch, getState) => {
    cb && cb(true)
    const { currentLocation } = getState().location
    // Mocking success response
    setTimeout(() => {
        dispatch(GetAcceptedOrderApi())
        dispatch(GetAllOrderApi())
        dispatch(GetHomeApi(currentLocation?.city))
        cb && cb(false)
    }, 200);
};


export const UpdateWorkingApi = (orderId, postDataIn, cb) => async (dispatch, getState) => {
    cb && cb(true)
    const { currentLocation } = getState().location
    // Mocking success response
    setTimeout(() => {
        dispatch(GetAcceptedOrderApi())
        dispatch(GetAllOrderApi())
        dispatch(GetHomeApi(currentLocation?.city))
        cb && cb(false, "success")
    }, 200);
};


export const UpdateCompleteApi = (orderId, postDataIn, cb) => async (dispatch, getState) => {
    cb && cb(true)
    const { currentLocation } = getState().location
    // Mocking success response
    setTimeout(() => {
        dispatch(GetAcceptedOrderApi())
        dispatch(GetAllOrderApi())
        dispatch(GetHomeApi(currentLocation?.city))
        cb && cb(false, "success")
    }, 200);
};


export const GetCompletedOrderApi = (navigation, cb, page = 1) => async (dispatch, getState) => {
    cb && cb(true)
    try {
        const response = await http.get(`eCommerce/partner/getOrders?status=DELIVERED&page=${page}`);
        if (response.data.success) {
            dispatch({
                type: GET_COMPLETED_ORDER,
                payload: response.data,
                page: page
            })
            cb && cb(false, "success")
        } else {
            cb && cb(false, "error")
        }
    } catch (error) {
        // console.log("GetCompletedOrderApi Error:", error);
        cb && cb(false, "error")
    }
};


export const GetAllOrderApi = (navigation, cb, page = 1) => async (dispatch, getState) => {
    cb && cb(true)
    try {
        const response = await http.get(`eCommerce/partner/getOrders?page=${page}`);
        if (response.data.success) {
            dispatch({
                type: GET_ALL_ORDER,
                payload: response.data,
                page: page
            })
            cb && cb(false, "success")
        } else {
            cb && cb(false, "error")
        }
    } catch (error) {
        // console.log("GetAllOrderApi Error:", error);
        cb && cb(false, "error")
    }
};


export const GenerateIdCardApi = (navigation, cb) => async (dispatch, getState) => {
    cb && cb(true)
    // Mocking success response
    setTimeout(() => {
        dispatch(GetIdCardApi(navigation, (data) => cb(data)))
    }, 200);
};


export const GetIdCardApi = (navigation, cb) => async dispatch => {
    cb && cb(true)
    // Mocking success response
    setTimeout(() => {
        dispatch({
            type: GET_IDCARD,
            payload: mockData.MOCK_PARTNER_PROFILE
        })

        setTimeout(() => {
            cb && cb(false)
            navigation && navigation.navigate("IdCard")
        }, 500);
    }, 200);
};

export const ResendOrderOtpApi = (orderId, cb) => async (dispatch, getState) => {
    cb && cb(true)
    setTimeout(() => {
        RNToasty.Success({
            title: "OTP Resent Successfully",
            duration: 2,
        });
        cb && cb(false, "success")
    }, 800);
}
import { RNToasty } from 'react-native-toasty';
import { GET_CHAT_MSG, } from './../types';
import * as mockData from "../../constants/mockData";

export const GetThreadIdApi = (cb) => async dispatch => {
    cb && cb(true, null)
    // Mocking success response
    setTimeout(() => {
        const mockResponse = {
            success: true,
            data: mockData.MOCK_CHAT_THREADS[0]._id
        }
        cb && cb(false, mockResponse)
    }, 1000);
};


export const GetMsgApi = (threadId, cb) => async dispatch => {
    cb && cb(true)
    // Mocking success response
    setTimeout(() => {
        const mockResponse = {
            success: true,
            data: mockData.MOCK_CHAT_THREADS[0].messages
        }
        // dispatch({
        //     type: GET_CHAT_MSG,
        //     payload: mockResponse.data
        // })
        cb && cb(false, mockResponse)
    }, 1000);
};


export const SendMsgApi = (postData, cb) => async dispatch => {
    cb && cb(true)
    // Mocking success response
    setTimeout(() => {
        const mockResponse = {
            success: true,
            message: "Message sent successfully"
        }
        cb && cb(false, mockResponse)
    }, 500);
};

export const GetSupportQuestionsApi = (cb) => async dispatch => {
    cb && cb(true, null)
    // Mocking success response
    setTimeout(() => {
        const mockResponse = {
            success: true,
            data: mockData.MOCK_SUPPORT_QUESTIONS
        }
        cb && cb(false, mockResponse)
    }, 1000);
};
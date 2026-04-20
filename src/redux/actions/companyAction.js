import { GET_COMPANY_DATA } from "../types"
import * as mockData from "../../constants/mockData";

export const GetCompanyApi = (cb) => async dispatch => {
    cb && cb(true)
    // Mocking success response
    setTimeout(() => {
        dispatch({
            type: GET_COMPANY_DATA,
            payload: mockData.MOCK_COMPANY_INFO
        })
        cb && cb(false)
    }, 500);
};
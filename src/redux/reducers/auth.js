import { AUTH_TOKEN, GET_PARTNER_PROFILE, OTP_NUMBER, USER_DATA, } from "../types";

const initialState = {
    token: null,
    otpState: null,
    userData: null,
    getPartnerProfile:null
}

export default (state = initialState, action) => {
    switch (action.type) {
        case AUTH_TOKEN:
            return {
                ...state,
                token: action.payload
            }
        case OTP_NUMBER:
            return {
                ...state,
                otpState: action.payload
            }
        case USER_DATA:
            return {
                ...state,
                userData: action.payload
            }
        case GET_PARTNER_PROFILE:
            return {
                ...state,
                getPartnerProfile: action.payload
            }

        default:
            return state;
    }
}
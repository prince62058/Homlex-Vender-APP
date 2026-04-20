import { CURRENT_LOCATION, PROFILE_VERIFICATION, } from "../types";

const initialState = {
    currentLocation: null,
    profileVerification: false
}

export default (state = initialState, action) => {
    switch (action.type) {
        case CURRENT_LOCATION:
            return {
                ...state,
                currentLocation: action.payload
            }
        case PROFILE_VERIFICATION:
            return {
                ...state,
                profileVerification: action.payload
            }


        default:
            return state;
    }
}
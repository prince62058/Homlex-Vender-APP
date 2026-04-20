import {GET_COMPANY_DATA, } from "../types";

const initialState = {
    getCompanyData: null,
}

export default (state = initialState, action) => {
    switch (action.type) {
        case GET_COMPANY_DATA:
            return {
                ...state,
                getCompanyData: action.payload
            }
    


        default:
            return state;
    }
}
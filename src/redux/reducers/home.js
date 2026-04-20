import { GET_ACCEPTED_ORDER, GET_ALL_ORDER, GET_COMPLETED_ORDER, GET_IDCARD, GET_PENDING_ORDER, HOME_COUNT, } from "../types";

const initialState = {
    homeCount: null,
    getPendingOrder: null,
    getAcceptedOrder:null,
    getCompletedOrder:null,
    getAllOrder:null,
    getIdCard:null
}

export default (state = initialState, action) => {
    switch (action.type) {
        case HOME_COUNT:
            return {
                ...state,
                homeCount: action.payload
            }
        case GET_PENDING_ORDER:
            return {
                ...state,
                getPendingOrder: action.page > 1 ? {
                    ...action.payload,
                    data: [...state.getPendingOrder.data, ...action.payload.data]
                } : action.payload
            }
        case GET_ACCEPTED_ORDER:
            return {
                ...state,
                getAcceptedOrder: action.page > 1 ? {
                    ...action.payload,
                    data: [...state.getAcceptedOrder.data, ...action.payload.data]
                } : action.payload
            }
        case GET_COMPLETED_ORDER:
            return {
                ...state,
                getCompletedOrder: action.page > 1 ? {
                    ...action.payload,
                    data: [...state.getCompletedOrder.data, ...action.payload.data]
                } : action.payload
            }
        case GET_ALL_ORDER:
            return {
                ...state,
                getAllOrder: action.page > 1 ? {
                    ...action.payload,
                    data: [...state.getAllOrder.data, ...action.payload.data]
                } : action.payload
            }
        case GET_IDCARD:
            return {
                ...state,
                getIdCard: action.payload
            }

        default:
            return state;
    }
}
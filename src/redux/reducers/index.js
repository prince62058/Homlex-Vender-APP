import { combineReducers } from "redux";
import auth from "./auth";
import location from "./location";
import home from "./home";
import company from "./company";
import chat from "./chat";


export default combineReducers({
    auth,
    location,
    home,
    company,
    chat
})
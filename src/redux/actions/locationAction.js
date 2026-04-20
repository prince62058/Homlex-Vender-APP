import Geolocation from 'react-native-geolocation-service';
import Geocoder from 'react-native-geocoder-reborn';
import { CURRENT_LOCATION } from '../types';

export const getCurrentLocationAction = () => async (dispatch) => {
    return new Promise((resolve, reject) => {
        Geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                // console.log("📍 [LocationAction] Coordinates Fetched:", latitude, longitude);

                try {
                    Geocoder.setLanguage('en');
                    const addressData = await Geocoder.geocodePosition({ lat: latitude, lng: longitude });
                    const firstAddress = addressData[0];
                    
                    const locationPayload = {
                        latitude,
                        longitude,
                        address: firstAddress?.formattedAddress || "Address not found",
                        pinCode: firstAddress?.postalCode || "",
                        city: firstAddress?.locality || firstAddress?.subAdminArea || "",
                        state: firstAddress?.adminArea || "",
                        country: firstAddress?.country || "",
                    };

                    // console.log("🏙️ [LocationAction] Address Decoded:", locationPayload.address);

                    dispatch({
                        type: CURRENT_LOCATION,
                        payload: locationPayload
                    });
                    
                    resolve(locationPayload);
                } catch (error) {
                    // console.log("❌ [LocationAction] Geocoding Error:", error);
                    const basicPayload = { latitude, longitude, address: "Address unavailable" };
                    dispatch({ type: CURRENT_LOCATION, payload: basicPayload });
                    resolve(basicPayload);
                }
            },
            (error) => {
                // console.log("❌ [LocationAction] Geolocation Error:", error);
                reject(error);
            },
            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 10000,
                forceRequestLocation: true,
            }
        );
    });
};

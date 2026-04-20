import React from "react"

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import Feather from 'react-native-vector-icons/Feather'
import Entypo from 'react-native-vector-icons/Entypo'
import AntDesign from 'react-native-vector-icons/AntDesign'
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons'
import EvilIcons from 'react-native-vector-icons/EvilIcons'
import Fontisto from 'react-native-vector-icons/Fontisto'
import Foundation from 'react-native-vector-icons/Foundation'
import Octicons from 'react-native-vector-icons/Octicons'
import Ionicons from 'react-native-vector-icons/Ionicons'
import Zocial from 'react-native-vector-icons/Zocial'
import { Image, StyleSheet } from "react-native"
import { icons, images } from "../../constants"




const Icons = ({ name, color, size, style, src, type }) => {
    if (type == "image") {
        return <Image source={src}
            style={[{ tintColor: color, height: size, width: size }, style]}
            resizeMode="contain"
        />
    } else {
        switch (name) {
            // icons 
            case 'attachment':
                return <Entypo style={StyleSheet.create(style)} name="attachment" size={size} color={color} />
            case 'infocirlceo':
                return <AntDesign style={StyleSheet.create(style)} name="infocirlceo" size={size} color={color} />
            case 'filter':
                return <FontAwesome5 style={StyleSheet.create(style)} name="filter" size={size} color={color} />
            case 'email_outline':
                return <Octicons style={StyleSheet.create(style)} name="mail" size={size} color={color} />
            case 'call_outline':
                return <Ionicons style={StyleSheet.create(style)} name="call-outline" size={size} color={color} />
            case 'lock_outline':
                return <Octicons style={StyleSheet.create(style)} name="lock" size={size} color={color} />
            case 'arrowright':
                return <AntDesign style={StyleSheet.create(style)} name="arrowright" size={size} color={color} />
            case 'playcircleo':
                return <AntDesign style={StyleSheet.create(style)} name="playcircleo" size={size} color={color} />
            case 'arrowleft':
                return <AntDesign style={StyleSheet.create(style)} name="arrowleft" size={size} color={color} />
            case 'eye_outline':
                return <Ionicons style={StyleSheet.create(style)} name="eye-outline" size={size} color={color} />
            case 'eye_off_outline':
                return <Ionicons style={StyleSheet.create(style)} name="eye-off-outline" size={size} color={color} />
            case 'down_outline':
                return <Entypo style={StyleSheet.create(style)} name="chevron-thin-down" size={size} color={color} />
            case 'plus':
                return <Entypo style={StyleSheet.create(style)} name="plus" size={size} color={color} />
            case 'minus':
                return <Entypo style={StyleSheet.create(style)} name="minus" size={size} color={color} />
            case 'setting_outline':
                return <Ionicons style={StyleSheet.create(style)} name="settings-outline" size={size} color={color} />
            case 'camera_outline':
                return <SimpleLineIcons style={StyleSheet.create(style)} name="camera" size={size} color={color} />
            case 'search_outline':
                return <EvilIcons style={StyleSheet.create(style)} name="search" size={size} color={color} />
            case 'check':
                return <Feather style={StyleSheet.create(style)} name="check" size={size} color={color} />
            case 'hr_dots':
                return <Entypo style={StyleSheet.create(style)} name="dots-three-horizontal" size={size} color={color} />
            // star icons
            case 'star-fill':
                return <FontAwesome5 style={StyleSheet.create(style)} name="star" size={size} color={color} />
            case 'star-half':
                return <FontAwesome style={StyleSheet.create(style)} name="star-half-o" size={size} color={color} />
            case 'star-outline':
                return <FontAwesome style={StyleSheet.create(style)} name="star-o" size={size} color={color} />
            case 'close':
                return <AntDesign style={StyleSheet.create(style)} name="close" size={size} color={color} />
            case 'closecircle':
                return <AntDesign style={StyleSheet.create(style)} name="closecircle" size={size} color={color} />
            case 'pluscircleo':
                return <AntDesign style={StyleSheet.create(style)} name="pluscircleo" size={size} color={color} />
            case 'deleteuser':
                return <AntDesign style={StyleSheet.create(style)} name="deleteuser" size={size} color={color} />
            case 'adduser':
                return <AntDesign style={StyleSheet.create(style)} name="adduser" size={size} color={color} />




            case 'chatbox':
                return <Ionicons style={StyleSheet.create(style)} name="chatbox-ellipses-outline" size={size} color={color} />
            case 'download':
                return <Feather style={StyleSheet.create(style)} name="download" size={size} color={color} />
            case 'arrow-forward-circle':
                return <Ionicons style={StyleSheet.create(style)} name="arrow-forward-circle" size={size} color={color} />

            // default icons
            case 'edit':
                return <MaterialIcons style={StyleSheet.create(style)} name="edit" size={size} color={color} />
            case 'notifications':
                return <MaterialIcons style={StyleSheet.create(style)} name="notifications-none" size={size} color={color} />

            case 'down':
                return <AntDesign style={StyleSheet.create(style)} name="caretdown" size={size} color={color} />
            case 'right':
                return <Feather style={StyleSheet.create(style)} name="chevron-right" size={size} color={color} />
            case 'up-outline':
                return <Ionicons style={StyleSheet.create(style)} name="chevron-up-outline" size={size} color={color} />
            case 'comment':
                return <FontAwesome style={StyleSheet.create(style)} name="comment-o" size={size} color={color} />
            case 'heart-fill':
                return <AntDesign style={StyleSheet.create(style)} name="heart" size={size} color={color} />
            case 'heart':
                return <AntDesign style={StyleSheet.create(style)} name="hearto" size={size} color={color} />
            case 'threeDots':
                return <Entypo style={StyleSheet.create(style)} name="dots-three-vertical" size={size} color={color} />
            case 'cancel':
                return <MaterialCommunityIcons style={StyleSheet.create(style)} name="cancel" size={size} color={color} />
            case 'menu':
                return <Feather style={StyleSheet.create(style)} name="menu" size={size} color={color} />

            case 'clouduploado':
                return <AntDesign style={StyleSheet.create(style)} name="clouduploado" size={size} color={color} />
            case 'upload':
                return <Feather style={StyleSheet.create(style)} name="upload" size={size} color={color} />
            case 'send':
                return <Feather style={StyleSheet.create(style)} name="send" size={size} color={color} />
            case 'edit1':
                return <FontAwesome5 style={StyleSheet.create(style)} name="edit" size={size} color={color} />
            case 'checkmark':
                return <Ionicons style={StyleSheet.create(style)} name="checkmark-circle-outline" size={size} color={color} />
            case 'delete':
                return <MaterialCommunityIcons style={StyleSheet.create(style)} name="delete" size={size} color={color} />

            case 'back':
                return <Ionicons style={StyleSheet.create(style)} name="arrow-back" size={size} color={color} />
            case 'headphone':
                return <Feather style={StyleSheet.create(style)} name="headphones" size={size} color={color} />
            case 'location':
                return <Ionicons style={StyleSheet.create(style)} name="location-sharp" size={size} color={color} />
            case 'call':
                return <Ionicons style={StyleSheet.create(style)} name="ios-call" size={size} color={color} />




            case 'eye-off':
                return <Ionicons style={StyleSheet.create(style)} name="eye-off" size={size} color={color} />
            case 'eye':
                return <Ionicons style={StyleSheet.create(style)} name="eye" size={size} color={color} />
            case 'email':
                return <Zocial style={StyleSheet.create(style)} name="email" size={size} color={color} />
            case 'lock':
                return <Fontisto style={StyleSheet.create(style)} name="locked" size={size} color={color} />
            case 'user':
                return <FontAwesome5 style={StyleSheet.create(style)} name="user-alt" size={size} color={color} />
            case 'setting':
                return <Ionicons style={StyleSheet.create(style)} name="settings" size={size} color={color} />


            // social icons
            case 'apple':
                return <FontAwesome style={StyleSheet.create(style)} name="apple" size={size} color={color} />
            // case 'google':
            //     return <AntDesign style={StyleSheet.create(style)} name="google" size={size} color={color} />
            case 'twitter-circle':
                return <Entypo style={StyleSheet.create(style)} name="twitter-with-circle" size={size} color={color} />
            case 'facebook':
                return <FontAwesome style={StyleSheet.create(style)} name="facebook" size={size} color={color} />
            case 'facebook-circle':
                return <Entypo style={StyleSheet.create(style)} name="facebook-with-circle" size={size} color={color} />
            case 'instagram-circle':
                return <Entypo style={StyleSheet.create(style)} name="instagram-with-circle" size={size} color={color} />
            case 'youtube-circle':
                return <Entypo style={StyleSheet.create(style)} name="youtube-with-circle" size={size} color={color} />
            case 'video':
                return <Entypo style={StyleSheet.create(style)} name="video" size={size} color={color} />
            case 'logout':
                return <SimpleLineIcons style={StyleSheet.create(style)} name="logout" size={size} color={color} />



            case 'document_text':
                return <Ionicons style={StyleSheet.create(style)} name="document-text-outline" size={size} color={color} />
            case 'info_outline':
                return <Ionicons style={StyleSheet.create(style)} name="information-circle-outline" size={size} color={color} />
            case 'shield_outline':
                return <Ionicons style={StyleSheet.create(style)} name="shield-checkmark-outline" size={size} color={color} />
            case 'person_outline':
                return <Ionicons style={StyleSheet.create(style)} name="person-outline" size={size} color={color} />
            case 'id_card':
                return <MaterialCommunityIcons style={StyleSheet.create(style)} name="id-card" size={size} color={color} />
            
            default:
                return <MaterialIcons style={StyleSheet.create(style)} name="logout" size={size} color={color} />

        }
    }
}

Icons.defaultProps = {
    style: null,
    color: null
}

export default Icons
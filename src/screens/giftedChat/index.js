// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const GiftedChat = () => {
//     const [messages, setMessages] = useState([
//         {
//           _id: 1,
//           text: 'Welcome !',
//           createdAt: new Date(),
//           user: {
//             _id: 1,
//             name: 'UserChat',
//             avatar: '',
//           },
//           image: '',
//           file: '',
//         },
//       ]);

//       const onSend = useCallback((messages = []) => {
//         setMessages(previousMessages =>
//           GiftedChat.append(previousMessages, messages),
//         );
//       }, []);

//       const renderSend = (props) => {
//         return (
//           <Send {...props}>
//             <View style={{flexDirection: 'row'}}>
//               <Icon
//                 type="font-awesome"
//                 name="paperclip"
//                 style={{
//                   marginBottom: 10,
//                   marginRight: 10,
//                   transform: [{rotateY: '180deg'}],
//                 }}
//                 size={25}
//                 color='blue'
//                 tvParallaxProperties={undefined}
//               />
//               <Icon
//                 type="font-awesome"
//                 name="send"
//                 style={{marginBottom: 10, marginRight: 10}}
//                 size={25}
//                 color='orange'
//                 tvParallaxProperties={undefined}
//               />
//             </View>
//           </Send>
//         );
//       };

//       const renderBubble = (props) => {
//         return (
//           <Bubble
//             {...props}
//             wrapperStyle={{
//               right: {
//                 backgroundColor: '#2e64e5',
//               },
//             }}
//             textStyle={{
//               right: {
//                 color: '#fff',
//               },
//             }}
//           />
//         );
//       };

//       const scrollToBottomComponent = () => {
//         return <FontAwesome name="angle-double-down" size={22} color="#333" />;
//       };

//   return (
//    <View style={styles.container}>
//       <GiftedChat
//         messages={messages}
//         onSend={messages => onSend(messages)}
//         user={{
//           _id: 2,
//         }}
//         renderBubble={renderBubble}
//         alwaysShowSend
//         renderSend={renderSend}
//         scrollToBottom
//         scrollToBottomComponent={scrollToBottomComponent}
//       />
//     </View>
//   )
// }

// export default GiftedChat

// const styles = StyleSheet.create({})

import React, { useState, useEffect, useCallback } from 'react'
import { View, StyleSheet, TouchableOpacity, Keyboard, Text, ActivityIndicator } from "react-native";
import { Ionicons } from 'react-native-vector-icons/Ionicons'
import { GiftedChat, Bubble, Send, InputToolbar } from 'react-native-gifted-chat'
// import { auth, database } from '../config/firebase';
// import { doc, onSnapshot, query, setDoc, where } from 'firebase/firestore';
// import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
// import { colors } from '../config/constants';
import EmojiModal from 'react-native-emoji-modal';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../../constants';
import Icons from '../../component/Icons';
// import * as ImagePicker from 'expo-image-picker';
// import uuid from 'react-native-uuid';

const SupportChat = ({ route }) => {
    const navigation = useNavigation();
    const [messages, setMessages] = useState([]);
    const [modal, setModal] = useState(false);

    useEffect(() => {
        setMessages([
            {
                _id: 1,
                text: 'Hello developer',
                createdAt: new Date(),
                user: {
                    _id: 2,
                    name: 'React Native',
                    avatar: 'https://satyakabirbucket.ap-south-1.linodeobjects.com/MOOXY/1704180713010banner1.png',
                },
            },
            {
                _id: 2,
                text: 'My message',
                createdAt: new Date(Date.UTC(2016, 5, 11, 17, 20, 0)),
                user: {
                    _id: 2,
                    name: 'React Native',
                    avatar: 'https://satyakabirbucket.ap-south-1.linodeobjects.com/MOOXY/1704180713010banner1.png',
                },
                image: 'https://satyakabirbucket.ap-south-1.linodeobjects.com/MOOXY/1704180713010banner1.png',
                // image: 'https://satyakabirbucket.ap-south-1.linodeobjects.com/MOOXY/1711456967831SIM%20CARD%20PDF.pdf',
                // You can also add a video prop:
                video: 'https://satyakabirbucket.ap-south-1.linodeobjects.com/MOOXY/17110997994281711099782651-099782.mp4',
                // Mark the message as sent, using one tick
                sent: true,
                // Mark the message as received, using two tick
                received: true,
                // Mark the message as pending with a clock loader
                pending: true,
                // Any additional custom parameters are passed through
            }
        ])
    }, [])

    const onSend = useCallback((messages = []) => {
        setMessages(previousMessages =>
            GiftedChat.append(previousMessages, messages),
        )
    }, [])


    function renderBubble(props) {
        return (
            <Bubble
                {...props}
                wrapperStyle={{
                    right: {
                        backgroundColor: COLORS.primary
                    },
                    left: {
                        backgroundColor: 'lightgrey'
                    }
                }}
            />
        )
    }

    function renderSend(props) {
        return (
            <>
                <TouchableOpacity style={styles.addImageIcon}
                // onPress={pickImage}
                >
                    <Icons name={'attachment'} size={24}
                        color={COLORS.blue} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.addImageIcon}
                // onPress={pickImage}
                >
                    <Icons name={'send'} size={24}
                        color={COLORS.blue} />
                </TouchableOpacity>

            </>
        )
    }

    function renderInputToolbar(props) {
        return (
            <InputToolbar {...props}
                containerStyle={styles.inputToolbar}
                renderActions={renderActions}
            >
            </InputToolbar >
        )
    }

    function renderActions() {
        return (
            <TouchableOpacity style={styles.emojiIcon} onPress={handleEmojiPanel}>
                <View>
                    <Ionicons
                        name='happy-outline'
                        size={32}
                        color={COLORS.teal} />
                </View>
            </TouchableOpacity>
        )
    }

    function handleEmojiPanel() {
        if (modal) {
            setModal(false);
        } else {
            Keyboard.dismiss();
            setModal(true);
        }
    }

    function renderLoading() {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size='large' color={COLORS.teal} />
            </View>
        );
    }

    return (
        <>
            <GiftedChat
                messages={messages}
                showAvatarForEveryMessage={false}
                showUserAvatar={false}
                // onSend={messages => onSend(messages)}
                imageStyle={{
                    height: 212,
                    width: 212
                }}
                messagesContainerStyle={{
                    backgroundColor: '#fff'
                }}
                textInputStyle={{
                    backgroundColor: '#fff',
                    borderRadius: 20,
                    color: '#ff0000'
                }}
                // user={{
                //     _id: auth?.currentUser?.email,
                //     name: auth?.currentUser?.displayName,
                //     avatar: 'https://i.pravatar.cc/300'
                // }}
                renderBubble={renderBubble}
                renderSend={renderSend}
                renderUsernameOnMessage={true}
                renderAvatarOnTop={true}
                // renderInputToolbar={renderInputToolbar}
                minInputToolbarHeight={56}
                scrollToBottom={true}
                // onPressActionButton={handleEmojiPanel}
                scrollToBottomStyle={styles.scrollToBottomStyle}
                renderLoading={renderLoading}
            // onInputTextChanged={handleTyping}
            // isTyping={handleTyping}
            // shouldUpdateMessage={() => { return false; }}
            />

            {modal &&
                <EmojiModal
                    onPressOutside={handleEmojiPanel}
                    modalStyle={styles.emojiModal}
                    containerStyle={styles.emojiContainerModal}
                    backgroundStyle={styles.emojiBackgroundModal}
                    columns={5}
                    emojiSize={66}
                    activeShortcutColor={COLORS.primary}
                    onEmojiSelected={(emoji) => {
                        // console.log(emoji)
                        // setEmojiMessage(emoji)
                        // onSend([{
                        //     _id: uuid.v4(),
                        //     createdAt: new Date(),
                        //     text: emoji,
                        //     user: {
                        //         _id: auth?.currentUser?.email,
                        //         name: auth?.currentUser?.displayName,
                        //         avatar: 'https://i.pravatar.cc/300'
                        //     }
                        // }]);
                        //TODO handle this function. Return new GiftedChat component maybe??
                    }}
                />
            }

        </>
    );
}


const styles = StyleSheet.create({
    inputToolbar: {
        bottom: 6,
        marginLeft: 8,
        marginRight: 8,
        borderRadius: 16,
        color: COLORS.black,
    },
    emojiIcon: {
        marginLeft: 4,
        bottom: 8,
        width: 32,
        height: 32,
        borderRadius: 16,
    },
    emojiModal: {

    },
    emojiContainerModal: {
        height: 348,
        width: 396,
    },
    emojiBackgroundModal: {

    },
    scrollToBottomStyle: {
        borderColor: COLORS.grey,
        borderWidth: 2,
        width: 56,
        height: 56,
        borderRadius: 28,
        position: 'absolute',
        bottom: 12,
        right: 12
    },
    addImageIcon: {
        bottom: 8,
        width: 32,
        height: 32,
        borderRadius: 16,
    },
    loadingContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    }
})

export default SupportChat;
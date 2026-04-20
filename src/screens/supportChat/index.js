import React, { useEffect, useRef, useState, useCallback, useMemo, useLayoutEffect } from 'react';
import { StyleSheet, Text, View, Image, Dimensions, TouchableOpacity, ScrollView, FlatList, TextInput, Keyboard, BackHandler, RefreshControl, Linking, } from 'react-native';
import AppHeader from '../../component/AppHeader';
import { COLORS, FONTS, images, icons, data, SIZES } from '../../constants';
import styles from './styles';
import { connect, useDispatch } from 'react-redux';
import { io } from "socket.io-client";
import Modal from 'react-native-modal';
import Voice from '@react-native-community/voice';
import lottie from '../../constants/lottie';
import LottieView from 'lottie-react-native'
import { http2 } from '../../services/api';
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native';
import { GetMsgApi, GetSupportQuestionsApi, GetThreadIdApi, SendMsgApi } from '../../redux/actions/chatAction';
import DocumentPicker from 'react-native-document-picker'
import Icons from '../../component/Icons';
import { ActivityIndicator } from 'react-native';
import checkValidUrl from '../../utils/checkValidUrl';

const { height, width } = Dimensions.get('window');


const SupportChat = ({ navigation, SendMsgApi, GetMsgApi, user, getMsgData, route, GetThreadIdApi, GetSupportQuestionsApi }) => {


    const dispatch = useDispatch()
    const [questionList, setQuestionList] = useState(null);
    const [threadData, setThreadData] = useState(null)
    const [micModal, setMicModal] = useState(false)
    const [imageSrc, setImageSrc] = useState(null);
    const [refresh, setRefresh] = useState(false)
    const [loading, setLoading] = useState(false)
    const [msgLoading, setMsgLoading] = useState(false)
    const [msgData, setMsgData] = useState([])

    useEffect(() => {
        navigation?.setOptions({
            headerShown: imageSrc ? false : true
        })
    }, [navigation, imageSrc])

    // voice 
    const speechStartHandler = e => {
        // console.log('speechStart successful', e);
    };

    const speechEndHandler = e => {
        // setLoading(false);
        setMicModal(false)
        // console.log('stop handler', e);
    };

    const speechResultsHandler = e => {
        const text = e.value[0];
        handleChange("message", text)
    };

    const startRecording = async () => {
        // setLoading(true);
        try {
            await Voice.start('en-Us');
        } catch (error) {
            // console.log('error', error);
        }
    };


    useEffect(() => {
        Voice.onSpeechStart = speechStartHandler;
        Voice.onSpeechEnd = speechEndHandler;
        Voice.onSpeechResults = speechResultsHandler;
        return () => {
            Voice.destroy().then(Voice.removeAllListeners);
        };
    }, []);
    //=====msg card

    const MsgCard = ({ msg, time, cardStyle, source, onPress }) => {
        const getFileExtension = (uri) => {
            return uri?.split('.').pop().toLowerCase();
        };
        const fileExtension = source?.uri ? getFileExtension(source.uri) : null;

        const renderContent = () => {
            if (!source) {
                return (
                    checkValidUrl(msg) ?
                        <TouchableOpacity onPress={() => Linking.openURL(msg)}>
                            <Text style={styles.link}>{msg}</Text>
                        </TouchableOpacity>
                        :
                        <Text style={styles.msgText}>{msg}</Text>
                )
            }

            switch (fileExtension) {
                case 'jpg':
                case 'jpeg':
                case 'png':
                case 'gif':
                    return <TouchableOpacity onPress={() => Linking.openURL(source?.uri)}>
                        <Image source={source} style={styles.chatimage} />
                    </TouchableOpacity>;
                case 'mp4':
                case 'mov':
                case 'avi':
                    return (
                        <TouchableOpacity onPress={() => Linking.openURL(source?.uri)}>
                            <View style={styles.videoPreview}>
                                <Text style={styles.videoText}>Video file</Text>
                                <Icons name="video" size={75} color={COLORS.primary} />
                            </View>

                            {/* <Image
                                source={images.chatv
                                }
                                style={styles.chatimage}
                            /> */}

                        </TouchableOpacity>
                    );
                case 'pdf':
                case 'xl':
                case 'apk':
                case 'pdf':
                case 'xlsx':
                case 'xls':
                case 'doc':
                case 'docx':
                case 'ppt':
                case 'txt':
                case 'csv':
                case 'zip':
                case 'rar':
                case 'docx':
                case '7z':
                case 'tar':
                case 'gz':
                case 'html':
                case 'bz2':
                case 'json':
                    return (
                        <TouchableOpacity onPress={() => Linking.openURL(source?.uri)}>
                            <Text style={styles.link}>{source?.uri}</Text>
                        </TouchableOpacity>
                    );
                default:
                    return <Text style={styles.msgText}>{msg || 'Unsupported file type'}</Text>;
            }
        };

        return (
            <TouchableOpacity
                activeOpacity={0.5}
                disabled={!source}
                onPress={onPress}
                style={[styles.msgCard, cardStyle]}
            >
                {renderContent()}
            </TouchableOpacity>
        );
    };


    const handlePress = (source) => {
        if (source && (source.uri.endsWith('.jpg') || source.uri.endsWith('.jpeg') || source.uri.endsWith('.png') || source.uri.endsWith('.gif'))) {
            setImageSrc(source);
        } else if (source && source.uri) {
            Linking.openURL(source.uri);
        }
    };


    const [postData, setPostData] = useState({
        'from': user?._id,
        'message': '',
        // image: '',
        "userType": 'PARTNER',
        "messageType": "USER"
    })

    const handleChange = (name, value) => {
        setPostData({
            ...postData,
            [name]: value
        })
    }

    // image picker
    const OnSelectImage = () => {
        DocumentPicker.pick({ allowMultiSelection: true })
            .then(async response => {
                let file = {
                    uri: response[0].uri,
                    name: response[0].name || `${Date.now()}-${response[0].uri.slice(-10)}`,
                    type: response[0].type,
                }

                let post = {
                    'from': user?._id,
                    'message': '',
                    "image": file,
                    "userType": 'PARTNER',
                    "messageType": "USER"
                }

                SendMsgApi(post, (data, res) => {
                    setMsgLoading(data)
                    if (res?.success) {
                        if (threadData) {
                            GetMsgApi(threadData?._id, (data, res) => {
                                if (res?.success) {
                                    setMsgData(res?.data)
                                }
                            })
                        } else {
                            GetThreadIdApi((data, res) => {
                                if (res?.success && res?.data) {
                                    GetMsgApi(res?.data?._id, (data, res) => {
                                        if (res?.success) {
                                            setMsgData(res?.data)
                                        }
                                    })
                                    setThreadData(res?.data)
                                } else if (!data) {
                                    setThreadData(null)
                                }
                            })
                        }
                    }
                })
            }).catch(error => {
                // console.log("DocumentPicker error : ", error)
            })
    };

    const scrollViewRef = useRef();

    const backAction = () => {
        if (imageSrc) {
            setImageSrc(null)
        } else {
            navigation?.goBack()
        }
        return true;
    };

    useFocusEffect(
        React.useCallback(() => {
            const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);

            return () => backHandler.remove();
        }, [imageSrc])
    );

    useLayoutEffect(() => {
        setLoading(true)
        GetThreadIdApi((data, res) => {
            if (res?.success) {
                // console.log("GetThreadIdApi response : ", res?.data?._id);
                GetMsgApi(res?.data?._id, (data, res) => {
                    setLoading(data)
                    if (res?.success) {
                        setMsgData(res?.data)
                    }
                })
                setThreadData(res?.data)
                // socketAction()
            } else if (!data) {
                setThreadData(null)
            }
        })
        GetSupportQuestionsApi((data, res) => {
            // setLoading(data)
            if (res?.success) {
                setQuestionList(res?.data)
            } else if (!data) {
                setQuestionList(null)
            }
        })
    }, [])

    useEffect(() => {
        socketAction()
    }, [threadData])


    const socketAction = async () => {

        let socket
        const SOCKET_URL = "https://api.essindiaonline.com"
        socket = io(SOCKET_URL)
        // console.log("socket")
        socket.on("connect", () => {
            // console.log("Connected to server")
        })

        socket.on(`newMessage/${threadData?._id}`, (getMsg) => {

            GetMsgApi(threadData?._id, (data, res) => {
                if (res?.success) {
                    setMsgData(res?.data)
                }
            })

            // console.log("socket msg", getMsg)
        })

        socket.on("disconnect", () => {
            // console.log("Disconnected from server")
        })
    }


    const handleSubmit = () => {
        SendMsgApi({ ...postData, message: postData?.message?.trim() }, (data, res) => {
            setMsgLoading(data)
            if (res?.success) {
                if (threadData) {
                    GetMsgApi(threadData?._id, (data, res) => {
                        if (res?.success) {
                            setMsgData(res?.data)
                        }
                    })
                } else {
                    GetThreadIdApi((data, res) => {
                        if (res?.success && res?.data) {
                            GetMsgApi(res?.data?._id, (data, res) => {
                                if (res?.success) {
                                    setMsgData(res?.data)
                                }
                            })
                            setThreadData(res?.data)
                        } else if (!data) {
                            setThreadData(null)
                        }
                    })
                }
            }
        })
        handleChange("message", null)
    }

    const renderList = useMemo(() => {
        return (
            <ScrollView
                ref={scrollViewRef}
                keyboardShouldPersistTaps="handled"
                style={styles.innercontainer}
                onContentSizeChange={() => scrollViewRef?.current?.scrollToEnd()}
            >
                {questionList?.[0] &&
                    <View style={[!msgData?.[0] && { height: SIZES.height * .85 }]}>
                        <View style={[styles.questionBox, !msgData?.[0] && { position: 'absolute', bottom: 0 }]}>
                            <Text style={styles.questionText}>Please let me know what you need help with before I connect you with an agent.</Text>
                            {questionList?.[0] && questionList?.map((item, index) => (
                                <TouchableOpacity activeOpacity={0.5} key={index} style={styles.questionRow}
                                    onPress={() => {
                                        let arr = msgData ? [...msgData] : []
                                        arr.push({ message: item?.question, createdAt: new Date(), from: user?._id, messageType: 'USER' })
                                        arr.push({ message: item?.answer, createdAt: new Date(), from: user?._id, messageType: 'ADMIN' })
                                        setMsgData(arr)
                                    }}
                                >
                                    <Text style={styles.question}>{item?.question}</Text>
                                    <Icons name='right' size={24} color={COLORS.blue} />
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                }
                {msgData?.[0] && msgData?.map((item, index) => (
                    <MsgCard
                        key={index}
                        cardStyle={item?.messageType == "ADMIN" ? { borderTopLeftRadius: 0, } : { borderTopRightRadius: 0, alignSelf: 'flex-end', }}
                        msg={item?.message}
                        time={item?.createdAt}
                        // source={item?.image?.uri ? item?.image : (item?.image ? { uri: http2 + item?.image } : null)}
                        // onPress={() => {
                        //     setImageSrc(item?.image?.uri ? item?.image : (item?.image ? { uri: http2 + item?.image } : null))
                        // }}
                        source={item?.image?.uri ? item?.image : (item?.image ? { uri: http2 + item?.image } : null)}
                        onPress={() => handlePress(item?.image?.uri ? item?.image : (item?.image ? { uri: http2 + item?.image } : null))}
                    />
                ))}
            </ScrollView>
        )
    }, [msgData, questionList])

    return (
        <View style={styles.container}>
            {!imageSrc && <AppHeader title="Support Chat" />}
            {imageSrc && <Image source={imageSrc} style={{
                width: SIZES.width,
                height: SIZES.height,
                position: 'absolute',
                zIndex: 99
            }} />}

            {loading ?
                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                    <ActivityIndicator size={'large'} color={COLORS.primary} />
                </View>
                :
                <>


                    {renderList}

                </>
            }

            {/* input field */}
            <View >
                <View style={[styles.row, { marginBottom: 8 }]}>
                    <View style={styles.inputbox}>

                        <TextInput
                            placeholder="Message..."
                            placeholderTextColor={COLORS.gray50}
                            style={[
                                styles.inputtext, postData?.message && { width: width * 0.57, }
                            ]}
                            // editable={show == true ? false : true}
                            value={postData?.message}
                            onChangeText={(text) => { handleChange("message", text) }}
                        />
                        <TouchableOpacity
                            // onPress={startRecording}
                            onPress={() => { setMicModal(true), startRecording() }}
                            style={styles.micTouch}
                        >
                            <Image source={icons.mic} style={styles.fileattach2} />
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={OnSelectImage}
                            style={styles.micTouch}
                        >
                            <Image source={icons.fileattach2} style={styles.fileattach3} />
                        </TouchableOpacity>

                    </View>

                    <TouchableOpacity disabled={postData?.message?.length > 0 ? false : true} onPress={() => {
                        handleSubmit()
                        // handleArrayChange({ message: postData?.message?.trim() })
                        // Voice.onSpeechStart(() => Voice.start)
                    }} >
                        <Image source={icons.send} style={styles.sendimg} />
                    </TouchableOpacity>

                </View>

            </View>


            <Modal isVisible={micModal} backdropOpacity={0.3} animationOut={'slideOutDown'}
                onBackButtonPress={() => setMicModal(false)}
                onBackdropPress={() => setMicModal(false)}
            >
                <View style={styles.micModalMain} >
                    <LottieView source={lottie.voiceSearch} autoPlay loop style={styles.voiceLotti} />
                    <Text style={styles.speakText}>Speak Now</Text>
                </View>

            </Modal>

        </View>
    );
};
const mapStateToProps = state => ({
    user: state.homelyx_auth?.user,
    getMsgData: state.chat.getMsgData
});
const mapDispatchToProps = {
    SendMsgApi,
    GetMsgApi,
    GetThreadIdApi,
    GetSupportQuestionsApi
};


export default connect(mapStateToProps, mapDispatchToProps)(SupportChat);


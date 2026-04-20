import RNFS from 'react-native-fs';
import Share from 'react-native-share';
import FileViewer from "react-native-file-viewer";
import { Platform, PermissionsAndroid, Linking, Alert } from 'react-native'
import RNFetchBlob from 'rn-fetch-blob';
import { RNToasty } from 'react-native-toasty';


const openUrl = async (url) => {
    const isSupported = await Linking.canOpenURL(url)
    if (isSupported) {
        await Linking.openURL(url);
    } else {
        Alert.alert(`Don't know how to open this url ${url}`)
    }
}

export const viewFile = async (url, condtition) => {

    var lastPart = url.split('/').pop();
    const localFile = `${RNFS.DownloadDirectoryPath}/${lastPart}`;
    // console.log("url", localFile, url)

    if (Platform.OS === 'android') {

        const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        )
        // console.log("granted", granted)
        const options = {
            fromUrl: url,
            toFile: localFile,
        };
        await RNFS.downloadFile(options)
        .promise.then(() => {
            // RNToasty.Success({
            //     title: "Download Complete",
            //     position: 'top',
            // })
            if (condtition == "download") {
                FileViewer.open(`file://${localFile}`, { showOpenWithDialog: true })
                    .then(() => {
                        // success
                        // console.log("successass")
                    })
                    .catch(error => {
                        // error
                        // console.log("rrrreeerr")

                    });
            } 
        })
        .then(() => {
            // success
            // console.log("success")
        })
        .catch((error) => {
            // console.log("error asd", error)
        });

       
    } else {
        // Proceed with the download on iOS
        RNFS.downloadFile(options)
    }


}

export const viewFileFromUrl = async (url, condtition, cb) => {
    var lastPart = url.split('/').pop();
    const localFile = `${RNFS.DownloadDirectoryPath}/${Date.now() + "-" + lastPart}`;
    // var lastPart = url.split('/IdCard').pop();
    // const localFile = `${RNFS.DownloadDirectoryPath}/${"IdCard-" + Date.now() + "-" + lastPart}`;
    // console.log("url", localFile, url)


    if (Platform.OS === 'android') {
        // const granted = await PermissionsAndroid.requestMultiple([
        //     PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        //     PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
        // ]);

        const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        )
        // console.log("granted", granted)

        if (granted) {
            const options = {
                fromUrl: url,
                toFile: localFile,
            };
            await RNFS.downloadFile(options)
                .promise.then(() => {
                    if (condtition == "download") {

                        FileViewer.open(`file://${localFile}`, { showOpenWithDialog: true })
                            .then(() => {
                                // success
                                // console.log("successass")
                            })
                            .catch(error => {
                                // error
                                // console.log("rrrreeerr")

                            });

                    } else if (condtition == "share") {
                        Share.open({
                            url: `file://${localFile}`,
                            title: "This is my report ",
                            // type: "pdf",
                            message: "sss"
                        })
                    }
                    // console.log("localFile", localFile)
                })
                .then(() => {
                    // success

                    // console.log("success")
                })
                .catch((error) => {
                    // console.log("error asd", error)
                });
        } else {
            // Handle permission denied
            // console.log('Permission denied');
        }
    } else {
        // Proceed with the download on iOS
        RNFS.downloadFile(options)
    }


};





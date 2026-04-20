import React, { useRef, useState } from 'react'
import { View, Text, ScrollView, Image, useColorScheme, TouchableOpacity, ActivityIndicator } from 'react-native'
import AppHeader from '../../component/AppHeader'
import { COLORS, Theme, icons, images } from '../../constants'
import styles from './styles'
import { useSelector } from 'react-redux'
import { http2 } from '../../services/api'
import ViewShot from 'react-native-view-shot'
import Share from 'react-native-share'
import { createPdf, getDocumentsDirectory } from 'react-native-images-to-pdf'
import { RNToasty } from 'react-native-toasty'
import NotificationService from '../../notifications/NotificationService'
import Ionicons from 'react-native-vector-icons/Ionicons'
import RNFetchBlob from 'rn-fetch-blob'

const IdCard = ({ navigation }) => {
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;
    const viewShotRef = useRef();
    const [isExporting, setIsExporting] = useState(false);

    // ✅ Pull data from partner profile
    const partnerProfile = useSelector(state => state.homelyx_auth?.partnerProfile);

    const info = partnerProfile || {};
    const joinDate = info.createdAt ? new Date(info.createdAt).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    }) : 'N/A';

    // ✅ Construct QR Data — encoded for web API
    const qrRawData = `Name: ${info?.name || 'N/A'}\nID: ${info?._id || 'N/A'}\nPhone: ${info?.phoneNumber || 'N/A'}\nAddress: ${info?.address || 'N/A'}`;
    const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(qrRawData)}`;

    // ✅ MAIN EXPORT: The standard share-dialog export
    const handleExportPDF = async () => {
        try {
            setIsExporting(true);
            const uri = await viewShotRef.current.capture();
            const docsDir = await getDocumentsDirectory();
            const fileName = `ID_Card_${(info.name || 'Partner').replace(/\s+/g, '_')}.pdf`;
            const fullPath = `${docsDir}/${fileName}`;

            const pdfPath = await createPdf({
                pages: [{ imagePath: uri.replace('file://', ''), backgroundColor: themeMode.background }],
                outputPath: fullPath,
            });

            setIsExporting(false); // ✅ Stop loader as soon as PDF is ready

            await Share.open({
                url: `file://${pdfPath}`,
                title: 'Homelyx ID Card PDF',
                type: 'application/pdf',
                failOnCancel: false,
            });
        } catch (err) {
            setIsExporting(false);
            // console.log("❌ [ID Card PDF Error]:", err);
        }
    }

    // ✅ CAPTURE & SHARE: For quick sharing (WhatsApp, etc.)
    const handleShareImage = async () => {
        try {
            setIsExporting(true);
            const uri = await viewShotRef.current.capture();

            setIsExporting(false); // ✅ Stop loader as soon as Image is ready

            await Share.open({
                url: uri,
                title: 'Homelyx ID Card',
                message: `ID Card for ${info.name || 'Partner'}`,
                type: 'image/png',
                failOnCancel: false,
            });
        } catch (err) {
            setIsExporting(false);
            // console.log("❌ [ID Card Share Error]:", err);
            RNToasty.Error({ title: "Failed to share image", position: 'bottom' });
        }
    }

    // ✅ CAPTURE & DOWNLOAD: Saves the file directly to the phone's Download folder
    const handleDownloadPDF = async () => {
        try {
            setIsExporting(true);

            // 1. Capture Card
            const uri = await viewShotRef.current.capture();

            // 2. Convert to PDF
            const docsDir = await getDocumentsDirectory();
            const { fs } = RNFetchBlob;
            const baseName = `ID_Card_${(info.name || 'Partner').replace(/\s+/g, '_')}`;
            let fileName = `${baseName}.pdf`;
            let downloadPath = `${fs.dirs.DownloadDir}/${fileName}`;
            let counter = 1;

            // Loop to find a unique filename (e.g., ID_Card_Name_1.pdf)
            while (await fs.exists(downloadPath)) {
                fileName = `${baseName}_${counter}.pdf`;
                downloadPath = `${fs.dirs.DownloadDir}/${fileName}`;
                counter++;
            }

            const tempPath = `${docsDir}/${fileName}`;
            const pdfPath = await createPdf({
                pages: [{ imagePath: uri.replace('file://', ''), backgroundColor: themeMode.background }],
                outputPath: tempPath,
            });

            // 3. Move to official Downloads folder
            // Sanitize path (remove file:// prefix for direct fs operations)
            const cleanSourcePath = pdfPath.replace('file://', '');

            await fs.cp(cleanSourcePath, downloadPath);
            await fs.scanFile([{ path: downloadPath, mime: 'application/pdf' }]);

            setIsExporting(false); // ✅ Stop loader - file saved!
            RNToasty.Success({ title: "ID Card saved to Downloads", position: 'bottom' });

            // Show a local system notification on Android
            try {
                // Ensure channels exist (no-op if already created)
                await NotificationService.createChannels()
                await NotificationService.displayNotification({
                    notification: { title: 'ID Card saved', body: `Saved as ${fileName}. Tap to open.` },
                    data: { type: 'file_viewer', filePath: downloadPath }
                })
            } catch (e) {
                // ignore notification errors
            }
        } catch (err) {
            setIsExporting(false);
            console.log("❌ [ID Card Download Error]:", err);
            RNToasty.Error({ title: "Failed to save PDF to Downloads", position: 'bottom' });
        }
    }

    return (
        <View style={[styles.maincontainer, { backgroundColor: themeMode.background }]}>
            <AppHeader title="ID Card" />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40, paddingTop: 20 }}>

                <View style={{ marginTop: 20, alignSelf: 'center' }}>
                    <ViewShot
                        ref={viewShotRef}
                        options={{
                            format: "png",
                            quality: 1.0,
                            result: "tmpfile",
                            transparent: true
                        }}
                        style={{ backgroundColor: themeMode.background }}
                    >
                        <View style={[styles.innercontainer, { marginTop: 0, alignSelf: 'auto', elevation: 0, shadowOpacity: 0 }]}>

                            {/* Background Shapes Layer */}
                            <View style={styles.backgroundLayer}>
                                <View style={styles.topSweepDark} />
                                <View style={styles.topSweepLight} />
                                <View style={styles.bottomSection}>
                                    <View style={styles.bottomSweepLight} />
                                    <View style={styles.bottomSweepDark} />
                                </View>
                            </View>

                            {/* Content Layer */}
                            <View style={styles.contentLayer}>
                                {/* Logo Section */}
                                <View style={styles.logoContainer}>
                                    <Image source={images.logo} style={styles.logoimgRef} resizeMode='contain' />
                                    <Text style={styles.logoText}>HOMELYX</Text>
                                </View>

                                {/* Profile Image Section */}
                                <View style={styles.imageSection}>
                                    {info?.selfie?.image ?
                                        <Image
                                            source={{ uri: http2 + info.selfie.image }}
                                            style={styles.profileImage}
                                            resizeMode='cover'
                                        />
                                        :
                                        <Image
                                            source={icons.user}
                                            style={styles.profileImage}
                                            resizeMode='contain'
                                        />
                                    }
                                </View>

                                {/* Identity Section */}
                                <View style={styles.identitySection}>
                                    <Text style={styles.partnerName}>
                                        {info?.name || "Partner Name"}
                                    </Text>
                                    <Text style={styles.partnerRole}>
                                        HOMELYX EXPERT
                                    </Text>
                                </View>

                                {/* Simple Info List */}
                                <View style={styles.infoListContainer}>
                                    <View style={styles.infoRow}>
                                        <Text style={styles.infoLabel}>ID No</Text>
                                        <Text style={styles.infoSeparator}>:</Text>
                                        <Text style={styles.infoData} numberOfLines={1}>{info?._id || "N/A"}</Text>
                                    </View>
                                    <View style={styles.infoRow}>
                                        <Text style={styles.infoLabel}>Phone</Text>
                                        <Text style={styles.infoSeparator}>:</Text>
                                        <Text style={styles.infoData}>{info?.phoneNumber || "N/A"}</Text>
                                    </View>
                                    <View style={styles.infoRow}>
                                        <Text style={styles.infoLabel}>Joined</Text>
                                        <Text style={styles.infoSeparator}>:</Text>
                                        <Text style={styles.infoData}>{joinDate}</Text>
                                    </View>
                                    <View style={styles.infoRow}>
                                        <Text style={styles.infoLabel}>Address</Text>
                                        <Text style={styles.infoSeparator}>:</Text>
                                        <Text style={styles.infoData} numberOfLines={2}>{info?.address || "N/A"}</Text>
                                    </View>
                                </View>

                                {/* QR Block */}
                                <View style={styles.qrSectionContainer}>
                                    <View style={styles.qrSection}>
                                        <Image
                                            source={{ uri: qrImageUrl }}
                                            style={styles.qrImage}
                                            resizeMode="contain"
                                        />
                                    </View>
                                </View>
                            </View>
                        </View>
                    </ViewShot>
                </View>

                {/* Simplified Action Section */}
                <View style={styles.actionContainer}>
                    {/* Main Professional Export Button */}
                    <TouchableOpacity
                        activeOpacity={0.8}
                        disabled={isExporting}
                        style={styles.mainExportBtn}
                        onPress={() => handleExportPDF()}
                    >
                        {isExporting ?
                            <ActivityIndicator size="small" color="#FFF" />
                            :
                            <>
                                <Ionicons name="document-text-outline" size={20} color="#FFF" style={{ marginRight: 10 }} />
                                <Text style={styles.mainExportBtnText}>Export High-Quality PDF</Text>
                            </>
                        }
                    </TouchableOpacity>

                    {/* Quick Action Icons Row */}
                    <View style={styles.iconActionRow}>
                        <TouchableOpacity
                            onPress={handleShareImage}
                            style={styles.iconBtn}
                            disabled={isExporting}
                        >
                            <Ionicons name="share-social-outline" size={24} color={COLORS.primary} />
                            <Text style={styles.iconBtnText}>Share Image</Text>
                        </TouchableOpacity>

                        <View style={styles.divider} />

                        <TouchableOpacity
                            onPress={handleDownloadPDF}
                            style={styles.iconBtn}
                            disabled={isExporting}
                        >
                            <Ionicons name="download-outline" size={24} color="#1E293B" />
                            <Text style={styles.iconBtnText}>Direct Download</Text>
                        </TouchableOpacity>
                    </View>
                </View>

            </ScrollView>
        </View>
    )
}

export default IdCard;
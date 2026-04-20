import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    ScrollView,
    Text,
    Keyboard,
    TouchableWithoutFeedback,
    Platform,
    KeyboardAvoidingView,
    Linking,
    TouchableOpacity,
    useColorScheme
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import styles from './styles';
import { COLORS, Theme, FONTS } from '../../constants';
import AppHeader from '../../component/AppHeader';
import InputText from '../../component/InputText';
import Cartbtn from '../../component/Cartbtn';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { RNToasty } from 'react-native-toasty';
import { contactUsThunk, fetchCompanyThunk } from '../../redux/homelyx/slices/company/companySlice';

const Contact = ({ navigation }) => {
    const isDark = useColorScheme() === 'dark';
    const themeMode = isDark ? Theme.dark : Theme.light;
    const dispatch = useDispatch();

    // ✅ Match Redux State
    const user = useSelector((state) => state.homelyx_auth?.user);
    const compData = useSelector((state) => state.homelyx_company?.companyData);

    useEffect(() => {
        dispatch(fetchCompanyThunk());
    }, [dispatch]);

    const [form, setForm] = useState({
        name: user?.fullName || '',
        email: user?.email || '',
        mobile: user?.phoneNumber?.toString() || '',
        description: ''
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const lastSubmitTime = useRef(0);

    const validate = () => {
        let isValid = true;
        let newErrors = {};

        if (!form.name || !form.name.trim()) {
            newErrors.name = 'Name is required';
            isValid = false;
        }

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!form.email || !form.email.trim()) {
            newErrors.email = 'Email is required';
            isValid = false;
        } else if (!emailRegex.test(form.email)) {
            newErrors.email = 'Invalid email';
            isValid = false;
        }

        if (!form.mobile || !form.mobile.trim()) {
            newErrors.mobile = 'Mobile is required';
            isValid = false;
        } else if (form.mobile.length < 10) {
            newErrors.mobile = 'Enter 10-digit number';
            isValid = false;
        }

        if (!form.description || !form.description.trim()) {
            newErrors.description = 'Message is required';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = () => {
        const now = Date.now();
        if (now - lastSubmitTime.current < 2000) return;
        lastSubmitTime.current = now;

        Keyboard.dismiss();
        if (validate()) {
            setLoading(true);
            const payload = {
                fullName: form.name,
                email: form.email,
                mobile: Number(form.mobile),
                discription: form.description // API expects 'discription' as per user code
            };

            dispatch(contactUsThunk(payload))
                .unwrap()
                .then((res) => {
                    setLoading(false);
                    RNToasty.Success({ title: res?.message || 'Message sent successfully', position: 'bottom' });
                    setForm(prev => ({ ...prev, description: '' }));
                    setTimeout(() => navigation.goBack(), 1500);
                })
                .catch((err) => {
                    setLoading(false);
                    RNToasty.Error({ title: err || 'Failed to send message', position: 'bottom' });
                });
        }
    };

    const handleChange = (field, value) => {
        let finalValue = value;
        if (field === 'mobile') {
            finalValue = finalValue.replace(/[^0-9]/g, '');
        }
        setForm(prev => ({ ...prev, [field]: finalValue }));
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: null }));
        }
    };

    const handleSocialPress = (url) => {
        if (!url) return;
        const fullUrl = url.startsWith('http') ? url : `https://${url}`;
        Linking.openURL(fullUrl).catch(() => RNToasty.Error({ title: 'Could not open link' }));
    };

    const handleWhatsApp = (phone) => {
        if (!phone) return;
        const url = `whatsapp://send?phone=${phone}`;
        Linking.openURL(url).catch(() => {
            const webUrl = `https://wa.me/${phone}`;
            Linking.openURL(webUrl).catch(() => RNToasty.Error({ title: 'Could not open WhatsApp' }));
        });
    };

    const handleCall = (number) => {
        if (!number) return;
        Linking.openURL(`tel:${number}`).catch(() => RNToasty.Error({ title: 'Could not open dialer' }));
    };

    const handleEmailAction = (email) => {
        if (!email) return;
        Linking.openURL(`mailto:${email}`).catch(() => RNToasty.Error({ title: 'Could not open mail client' }));
    };

    return (
        <View style={{ flex: 1, backgroundColor: themeMode.background }}>
            <AppHeader title="Contact Us" />
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40, paddingTop: 10 }}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={{ alignItems: 'center', marginVertical: 20 }}>
                        <View style={{
                            width: 70,
                            height: 70,
                            backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#F3F4F6',
                            borderRadius: 35,
                            justifyContent: 'center',
                            alignItems: 'center',
                            marginBottom: 10
                        }}>
                            <Ionicons name="chatbubbles" size={35} color={COLORS.primary} />
                        </View>
                        <Text style={{ fontSize: 20, fontFamily: FONTS.bold, color: themeMode.textPrimary }}>Get In Touch</Text>
                        <Text style={{ fontSize: 13, fontFamily: FONTS.medium, color: themeMode.textSecondary, textAlign: 'center', marginTop: 5 }}>
                            Our team is here to help you grow your business
                        </Text>
                    </View>

                    <InputText
                        label="Full Name"
                        placeholder="Your full name"
                        value={form.name}
                        onChangeText={(t) => handleChange('name', t)}
                        errorMsg={errors.name}
                        containerStyle={{ marginBottom: 15 }}
                    />

                    <InputText
                        label="Email Address"
                        placeholder="Email@domain.com"
                        keyboardType="email-address"
                        value={form.email}
                        onChangeText={(t) => handleChange('email', t)}
                        errorMsg={errors.email}
                        containerStyle={{ marginBottom: 15 }}
                    />

                    <InputText
                        label="Mobile Number"
                        placeholder="10 digit number"
                        keyboardType="phone-pad"
                        maxLength={10}
                        value={form.mobile}
                        onChangeText={(t) => handleChange('mobile', t)}
                        errorMsg={errors.mobile}
                        containerStyle={{ marginBottom: 15 }}
                    />

                    <InputText
                        label="Message"
                        placeholder="How can we help you today?"
                        multiline={true}
                        value={form.description}
                        onChangeText={(t) => handleChange('description', t)}
                        errorMsg={errors.description}
                        inputStyle={{ height: 120, textAlignVertical: 'top' }}
                        containerStyle={{ marginBottom: 20 }}
                    />

                    <Cartbtn
                        text="SEND MESSAGE"
                        loadingIndicator={loading}
                        onPress={handleSubmit}
                        btnstyle={{ borderRadius: 12, height: 55 }}
                    />

                    {/* Social Grid */}
                    <View style={{ marginTop: 40 }}>
                        <View style={{ height: 1, backgroundColor: themeMode.border, marginVertical: 20 }} />
                        <Text style={{ fontSize: 15, fontFamily: FONTS.bold, color: themeMode.textPrimary, textAlign: 'center', marginBottom: 20 }}>
                            Connect with us
                        </Text>

                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 20 }}>
                            {/* User's original list of icons */}
                            {(compData?.whastapp || compData?.whatsapp) && (
                                <TouchableOpacity onPress={() => handleWhatsApp(compData.whastapp || compData.whatsapp)}>
                                    <Ionicons name="logo-whatsapp" size={30} color="#25D366" />
                                </TouchableOpacity>
                            )}
                            {compData?.instagram && (
                                <TouchableOpacity onPress={() => handleSocialPress(compData.instagram)}>
                                    <Ionicons name="logo-instagram" size={30} color="#E1306C" />
                                </TouchableOpacity>
                            )}
                            {compData?.facebook && (
                                <TouchableOpacity onPress={() => handleSocialPress(compData.facebook)}>
                                    <Ionicons name="logo-facebook" size={30} color="#1877F2" />
                                </TouchableOpacity>
                            )}
                            {compData?.twitter && (
                                <TouchableOpacity onPress={() => handleSocialPress(compData.twitter)}>
                                    <Ionicons name="logo-twitter" size={30} color="#1DA1F2" />
                                </TouchableOpacity>
                            )}
                            {compData?.linkedin && (
                                <TouchableOpacity onPress={() => handleSocialPress(compData.linkedin)}>
                                    <Ionicons name="logo-linkedin" size={30} color="#0A66C2" />
                                </TouchableOpacity>
                            )}
                            {compData?.youtube && (
                                <TouchableOpacity onPress={() => handleSocialPress(compData.youtube)}>
                                    <Ionicons name="logo-youtube" size={30} color="#FF0000" />
                                </TouchableOpacity>
                            )}
                            {compData?.pinterest && (
                                <TouchableOpacity onPress={() => handleSocialPress(compData.pinterest)}>
                                    <Ionicons name="logo-pinterest" size={30} color="#BD081C" />
                                </TouchableOpacity>
                            )}
                            {compData?.googleMyBusiness && (
                                <TouchableOpacity onPress={() => handleSocialPress(compData.googleMyBusiness)}>
                                    <Ionicons name="logo-google" size={30} color="#4285F4" />
                                </TouchableOpacity>
                            )}
                            {compData?.playstoreLink && (
                                <TouchableOpacity onPress={() => handleSocialPress(compData.playstoreLink)}>
                                    <Ionicons name="logo-google-playstore" size={30} color="#34A853" />
                                </TouchableOpacity>
                            )}
                        </View>

                        <View style={{ marginTop: 30, gap: 12 }}>
                            {compData?.email && (
                                <TouchableOpacity 
                                    onPress={() => handleEmailAction(compData.email)}
                                    style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#fff', padding: 12, borderRadius: 12 }}
                                >
                                    <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : '#F3F4F6', justifyContent: 'center', alignItems: 'center', marginRight: 12 }}>
                                        <Ionicons name="mail-outline" size={18} color={COLORS.primary} />
                                    </View>
                                    <Text style={{ fontSize: 13, fontFamily: FONTS.medium, color: themeMode.textPrimary }}>{compData.email}</Text>
                                </TouchableOpacity>
                            )}
                            {(compData?.phone || compData?.phone1) && (
                                <TouchableOpacity 
                                    onPress={() => handleCall(compData.phone || compData.phone1)}
                                    style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#fff', padding: 12, borderRadius: 12 }}
                                >
                                    <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : '#F3F4F6', justifyContent: 'center', alignItems: 'center', marginRight: 12 }}>
                                        <Ionicons name="call-outline" size={18} color={COLORS.primary} />
                                    </View>
                                    <Text style={{ fontSize: 13, fontFamily: FONTS.medium, color: themeMode.textPrimary }}>{compData.phone || compData.phone1}</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
};

export default Contact;

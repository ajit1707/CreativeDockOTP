import React, { useEffect, useState } from 'react';
import { View, Text, Alert } from 'react-native';
import OTPInput from '../../components/otpInput/OTPInput';
import Button from '../../components/button/Button';
import OTPScreenStyle from './Style';
import Constants from '../../constants/Constants';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from './../../navigation/types';

type OtpNavProp = StackNavigationProp<RootStackParamList, "Otp">;

const OtpScreen = () => {
    const navigation = useNavigation<OtpNavProp>();
    const [code, setCode] = useState(['', '', '', '']);
    const [timer, setTimer] = useState(60);
    const [loading, setLoading] = useState(false);

    const otp = code.join('');

    const resendDisabled = timer > 0;

    useEffect(() => {
        if (timer === 0) return;
        const interval = setInterval(() => setTimer((t) => t - 1), 1000);
        return () => clearInterval(interval);
    }, [timer]);

    const handleVerify = () => {

        if (otp.length !== 4) {
            Alert.alert(Constants.OTP_INVALID);
            return;
        }
        
        setLoading(true);
        // Verify button logs OTP
        console.log('Verifying OTP:', otp);

        setTimeout(() => {
            setLoading(false);
            Alert.alert(Constants.OTP_SUCCESS);
            navigation.push('Success');
        }, 2000); // Mock network delay
    };

    const handleOtpComplete = (otp: string) => {
        console.log('OTP entered:', otp);
        if (otp.length === 4) {
            handleVerify();
            setCode(['', '', '', '']);
        };
    };

    const handleResend = () => {
        setTimer(60);
        setCode(['', '', '', '']);
    };

    return (
        <View style={OTPScreenStyle.container}>
            <Text style={OTPScreenStyle.title}>{Constants.OTP_TITLE}</Text>
            <Text style={OTPScreenStyle.text}>{Constants.OTP_ENTER_CODE}</Text>
            <Text style={OTPScreenStyle.email}>{Constants.OTP_EMAIL}</Text>
            {/* Auto-Submit on Complete */}
            <OTPInput code={code} setCode={setCode} onComplete={handleOtpComplete}/>

            <Button
                title={Constants.OTP_VERIFY}
                onPress={handleVerify}
                loading={loading}
                disabled={otp.length !== 4 || loading}
            />

            <View style={OTPScreenStyle.resendWrapper}>
                {resendDisabled ? (
                    // Timer visible
                    <Text style={OTPScreenStyle.timer}>{Constants.OTP_RESEND_WAIT(timer)}</Text>
                ) : (
                    // Resend button disabled 60s
                    <View style={{ flexDirection: 'row' }}>
                        <Text style={OTPScreenStyle.ReceiveCodeText}>
                            {Constants.OTP_DIDNT_RECEIVE}
                        </Text>
                        <Text style={OTPScreenStyle.resendText} onPress={handleResend}>
                            {Constants.OTP_RESEND}
                        </Text>
                    </View>

                )}
            </View>
        </View>
    );
};

export default OtpScreen;

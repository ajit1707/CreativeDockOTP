import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 40,
        justifyContent: 'center'
    },
    title: {
        fontSize: 40,
        fontWeight: 'bold'
    },
    text: {
        fontSize: 22,
        marginTop: 15
    },
    email: {
        fontWeight: 'bold',
        fontSize: 22,
        marginTop: 15
    },
    resendWrapper: {
        marginTop: 25,
        alignSelf: 'center'
    },
    resendContainer: { flexDirection: 'row' },
    ReceiveCodeText: {
        fontSize: 22,
    },
    resendText: {
        fontSize: 22,
        fontWeight: 'bold',
        paddingStart: 8
    },
    timer: {
        fontSize: 16,
        color: '#999',
    }
});

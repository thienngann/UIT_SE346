import { StyleSheet } from 'react-native';
export default StyleSheet.create({
    container: {
        // margin: 5,
        backgroundColor: 'white',

        flex: 1,
        justifyContent: 'center',
        // backgroundColor: 'gray'
    },
    containerChild: {
        marginTop: 10,
        justifyContent: 'center',
        rowGap: 10,
        marginHorizontal: 10
    },
    headerProfile: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
        marginBottom: 30
    },
    headerHome: {
        // marginTop: 10,
        rowGap: 10,
        margin: 5,
        flexDirection: "row",
        borderRadius: 10,

    },
    textInput: {
        height: 50,
        borderColor: 'lightgray',
        borderWidth: 1,
        padding: 10,
        borderRadius: 10,
        backgroundColor: 'lightgray'
    },
    text: {
        fontWeight: 'bold',
        fontSize: 20
    },
    textTitle: {
        fontWeight: 'bold',
        fontSize: 40,
        textAlign: 'center',
        color: 'green'
    },
    textPressable: {
        color: 'white',
        fontSize: 20,
        margin: 10
    },
    pressable: {
        backgroundColor: 'green',
        borderRadius: 8,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'green',
        width: 150,
        marginTop: 10
    },
    imageFrame: {
        width: 60,
        height: 60,
        borderWidth: 0,
        borderColor: "#ddd",
        backgroundColor: "#fff",
        borderRadius: 60,
        overflow: "hidden",
        alignItems: 'center',
        justifyContent: 'center'
    },
    componentHome: {
        flex: 1,
        flexDirection: "column",
        borderRadius: 10,
        marginHorizontal: 5,
        marginBottom: 5,
        // margin: 10,
        backgroundColor: '#f8f5f5'
    },
    imagePost: {
        width: '100%',
        height: 200,
        borderRadius: 10,
        marginTop: 5
    },
    modalContent: {
        width: '85%',
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 25,
        // alignItems: 'center',
        elevation: 5, // Đổ bóng cho Android
        shadowColor: '#000', // Đổ bóng cho iOS
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
    },
})
import { StyleSheet } from "react-native";

export const EstilosLogin = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#eef2ff",
        justifyContent: "center",
        alignItems: "center",
        padding: 20
    },

    card: {
        width: "90%",
        maxWidth: 560,
        backgroundColor: "#fff",
        borderRadius: 30,
        padding: 35,
        elevation: 5,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 4
        },
        shadowOpacity: 0.1,
        shadowRadius: 10
    },

    nomeApp: {
        fontSize: 36,
        fontWeight: "700",
        textAlign: "center"
    },

    subtituloApp: {
        textAlign: "center",
        color: "#667085",
        marginTop: 10,
        marginBottom: 40,
        fontSize: 18
    },

    label: {
        fontSize: 18,
        fontWeight: "600",
        marginBottom: 10,
        marginTop: 20
    },

    input: {
        width: "100%",
        height: 60,
        borderWidth: 1,
        borderColor: "#d0d5dd",
        borderRadius: 16,
        paddingHorizontal: 20,
        fontSize: 16,
        backgroundColor: "#fff"
    },

    botaoEntrar: {
        marginTop: 30,
        height: 60,
        backgroundColor: "#020326",
        borderRadius: 16,
        justifyContent: "center",
        alignItems: "center"
    },

    textoBotaoEntrar: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 20
    },

    mensagemFeedback: {
        color: "red",
        textAlign: "center",
        marginTop: 15
    },

    cadastro: {
        textAlign: "center",
        marginTop: 35,
        fontSize: 18,
        fontWeight: "600"
    },

    linha: {
        borderTopWidth: 1,
        borderTopColor: "#e5e7eb",
        marginTop: 25
    },

    rodape: {
        textAlign: "center",
        color: "#667085",
        marginTop: 15
    }

});
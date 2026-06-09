import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity } from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { Estilos } from "../styles/Estilos";

export default function Principal({ navigation }) {
    const [dadosLogin, setDadosLogin] = useState(null);

    useEffect(() => {
        async function buscarUsuario() {
            try {
                const usuarioLogado =
                    await AsyncStorage.getItem("UsuarioLogado");

                if (usuarioLogado) {
                    setDadosLogin(JSON.parse(usuarioLogado));
                } else {
                    navigation.navigate("Login");
                }
            } catch (erro) {
                console.log(erro);
            }
        }

        buscarUsuario();
    }, []);

    async function botaoLogout() {
        await AsyncStorage.removeItem("UsuarioLogado");
        navigation.navigate("Login");
    }

    return (
        <View style={Estilos.container}>
            <View style={Estilos.cabecalho}>
                <Text style={Estilos.titulo}>
                    BuscaServ
                </Text>

                <View style={Estilos.areaUsuario}>
                    <Text style={Estilos.usuario}>
                        Usuário:{" "}
                       {dadosLogin?.nome || dadosLogin?.usuario?.nome || "Usuário"}
                    </Text>

                    <TouchableOpacity
                        style={Estilos.botaoSair}
                        onPress={botaoLogout}
                    >
                        <Text style={Estilos.textoBotao}>
                            Sair
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={Estilos.conteudo}>
                <Text style={Estilos.tituloPrincipal}>
                    Bem-vindo ao BuscaServ
                </Text>

                <Text style={Estilos.subtitulo}>
                    Você realizou login com sucesso.
                </Text>
            </View>
        </View>
    );
}
import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Alert
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { enderecoServidor } from "../utils";
import { EstilosLogin } from "../styles/EstilosLogin";

export default function Login({ navigation }) {

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mensagem, setMensagem] = useState("");

    async function botaoEntrar() {

        try {

            if (!email || !senha) {
                setMensagem("Preencha todos os campos");
                return;
            }

            const resposta = await fetch(`${enderecoServidor}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    senha
                })
            });

            const dados = await resposta.json();

            if (resposta.ok) {

                await AsyncStorage.setItem(
                    "UsuarioLogado",
                    JSON.stringify(dados)
                );

                navigation.replace("MenuDrawer");

            } else {
                setMensagem("Email ou senha incorretos");
            }

        } catch (erro) {
            Alert.alert("Erro", erro.message);
        }
    }

    return (
        <View style={EstilosLogin.container}>
            <View style={EstilosLogin.card}>

                <Text style={EstilosLogin.nomeApp}>
                    BuscaServ
                </Text>

                <Text style={EstilosLogin.subtituloApp}>
                    Entre na sua conta
                </Text>

                <Text style={EstilosLogin.label}>
                    Email
                </Text>

                <TextInput
                    style={EstilosLogin.input}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <Text style={EstilosLogin.label}>
                    Senha
                </Text>

                <TextInput
                    style={EstilosLogin.input}
                    value={senha}
                    onChangeText={setSenha}
                    secureTextEntry
                />

                <TouchableOpacity
                    style={EstilosLogin.botaoEntrar}
                    onPress={botaoEntrar}
                >
                    <Text style={EstilosLogin.textoBotaoEntrar}>
                        Entrar
                    </Text>
                </TouchableOpacity>

                {mensagem !== "" && (
                    <Text style={EstilosLogin.mensagemFeedback}>
                        {mensagem}
                    </Text>
                )}

                <TouchableOpacity
                    onPress={() => navigation.navigate("Cadastro")}
                >
                    <Text style={EstilosLogin.cadastro}>
                        Não tem conta? Cadastre-se
                    </Text>
                </TouchableOpacity>

                <View style={EstilosLogin.linha} />

                <Text style={EstilosLogin.rodape}>
                     Faça login para acessar o BuscaServ
                </Text>

            </View>
        </View>
    );
}
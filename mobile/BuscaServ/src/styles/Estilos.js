import { StyleSheet } from 'react-native';

export const corPrincipal = '#59b6ff';
export const corSecundaria = '#706ef9';
export const corTextos = '#f2f2f2';
export const corFundo = '#0d0d0d';
export const corFundo2 = '#262626';

export const Estilos = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#eef2ff'
    },

    cabecalho: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 25,
        backgroundColor: '#020326'
    },

    tituloCabecalho: {
        color: '#ffffff',
        fontSize: 20,
        fontWeight: 'bold'
    },

    areaUsuario: {
        flexDirection: 'row',
        alignItems: 'center'
    },

    botaoSair: {
        backgroundColor: '#ffffff',
        borderRadius: 8,
        paddingVertical: 10,
        paddingHorizontal: 15
    },

    textoBotaoSair: {
        color: '#020326',
        fontWeight: 'bold'
    },

    conteudo: {
        flex: 1,
        padding: 30
    },

    textoConteudo: {
        color: '#000000'
    }
});
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Estilos } from "../styles/Estilos";

export default function Principal() {
    const navigate = useNavigate();
    const [dadosLogin, setDadosLogin] = useState(null);

    useEffect(() => {
        function buscarUsuario() {
            const usuarioLogado =
                localStorage.getItem("UsuarioLogado");

            if (usuarioLogado) {
                setDadosLogin(JSON.parse(usuarioLogado));
            } else {
                navigate("/");
            }
        }

        buscarUsuario();
    }, [navigate]);

    function botaoLogout() {
        localStorage.removeItem("UsuarioLogado");
        navigate("/");
    }

    return (
        <div style={Estilos.container}>
            <header style={Estilos.cabecalho}>
                <h2>BuscaServ</h2>

                <div style={Estilos.areaUsuario}>
                    <span>
                        Usuário:{" "}
                        {dadosLogin?.usuario?.nome || "Usuário"}
                    </span>

                    <button
                        style={Estilos.botaoSair}
                        onClick={botaoLogout}
                    >
                        Sair
                    </button>
                </div>
            </header>

            <main style={Estilos.conteudo}>
                <h1>Bem-vindo ao BuscaServ</h1>

                <p>
                    Você realizou login com sucesso.
                </p>
            </main>
        </div>
    );
}
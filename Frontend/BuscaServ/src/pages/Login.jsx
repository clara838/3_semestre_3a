import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { enderecoServidor } from "../utils";
import { EstilosLogin } from "../styles/EstilosLogin";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [lembrar, setLembrar] = useState(false);

  async function botaoEntrar(event) {
    event.preventDefault();

    try {
      if (!email || !senha) {
        setMensagem("Preencha todos os campos");
        return;
      }

      const resposta = await fetch(`${enderecoServidor}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          senha,
        }),
      });

      const dados = await resposta.json();

      if (resposta.ok) {
        localStorage.setItem(
          "UsuarioLogado",
          JSON.stringify({
            ...dados,
            lembrar,
          })
        );

        navigate("/principal");
      } else {
        setMensagem("❌ Email ou senha incorretos!");
      }
    } catch (erro) {
      setMensagem(`Erro: ${erro.message}`);
    }
  }

 return (
  <div style={EstilosLogin.container}>
    <div style={EstilosLogin.card}>

      <h1 style={EstilosLogin.nomeApp}>BuscaServ</h1>

      <p style={EstilosLogin.subtituloApp}>
        Entre na sua conta
      </p>

      <label style={EstilosLogin.label}>Email</label>

      <input
        type="email"
        style={EstilosLogin.input}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <label style={EstilosLogin.label}>Senha</label>

      <input
        type="password"
        style={EstilosLogin.input}
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
      />

      <label style={EstilosLogin.label}>
        Entrar como
      </label>

      <div style={EstilosLogin.opcoesConta}>

        <div style={EstilosLogin.cardOpcaoSelecionado}>
          <input
            type="radio"
            checked
            readOnly
          />

          <div>
            <h3 style={EstilosLogin.tituloOpcao}>
              Cliente
            </h3>

            <p style={EstilosLogin.textoOpcao}>
              Busco serviços
            </p>
          </div>
        </div>

        <div style={EstilosLogin.cardOpcao}>
          <input
            type="radio"
            readOnly
          />

          <div>
            <h3 style={EstilosLogin.tituloOpcao}>
              Prestador
            </h3>

            <p style={EstilosLogin.textoOpcao}>
              Ofereço serviços
            </p>
          </div>
        </div>

      </div>

      <button
        onClick={botaoEntrar}
        style={EstilosLogin.botaoEntrar}
      >
        Entrar
      </button>

      <p style={EstilosLogin.cadastro}>
        Não tem conta? Cadastre-se
      </p>

      <hr style={EstilosLogin.linha} />

      <p style={EstilosLogin.rodape}>
        💡 Para testar, selecione o tipo de conta acima
      </p>

      <p style={EstilosLogin.mensagemFeedback}>
        {mensagem}
      </p>

    </div>
  </div>
);
}
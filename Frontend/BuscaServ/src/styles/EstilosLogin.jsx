import { corPrincipal } from "./Estilos";

export const EstilosLogin = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#eef2ff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },

  card: {
    backgroundColor: "#ffffff",
    width: "560px",
    padding: "40px",
    borderRadius: "24px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
  },

  nomeApp: {
    textAlign: "center",
    fontSize: "48px",
    fontWeight: "700",
    margin: 0,
  },

  subtituloApp: {
    textAlign: "center",
    color: "#667085",
    fontSize: "18px",
    marginTop: "10px",
    marginBottom: "40px",
  },

  label: {
    display: "block",
    marginBottom: "10px",
    marginTop: "20px",
    fontWeight: "600",
    fontSize: "18px",
  },

  input: {
    width: "100%",
    height: "60px",
    border: "1px solid #d0d5dd",
    borderRadius: "14px",
    padding: "0 15px",
    fontSize: "16px",
    boxSizing: "border-box",
  },

  opcoesConta: {
    display: "flex",
    gap: "15px",
    marginTop: "10px",
    marginBottom: "25px",
  },

  cardOpcaoSelecionado: {
    flex: 1,
    border: "2px solid #111827",
    borderRadius: "14px",
    padding: "20px",
    display: "flex",
    gap: "10px",
    backgroundColor: "#eef2ff",
    cursor: "pointer",
  },

  cardOpcao: {
    flex: 1,
    border: "1px solid #d1d5db",
    borderRadius: "14px",
    padding: "20px",
    display: "flex",
    gap: "10px",
    cursor: "pointer",
  },

  tituloOpcao: {
    margin: 0,
    fontSize: "18px",
  },

  textoOpcao: {
    marginTop: "8px",
    color: "#667085",
  },

  botaoEntrar: {
    width: "100%",
    height: "60px",
    border: "none",
    borderRadius: "14px",
    backgroundColor: "#020326",
    color: "#ffffff",
    fontSize: "22px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "15px",
  },

  cadastro: {
    textAlign: "center",
    marginTop: "30px",
    fontSize: "18px",
    fontWeight: "600",
  },

  linha: {
    marginTop: "20px",
    border: 0,
    borderTop: "1px solid #e5e7eb",
  },

  rodape: {
    textAlign: "center",
    color: "#667085",
    marginTop: "15px",
  },

  mensagemFeedback: {
    textAlign: "center",
    color: "red",
    marginTop: "15px",
  },
};
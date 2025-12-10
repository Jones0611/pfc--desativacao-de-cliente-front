import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ClientesService } from "../../services/ClientesService";
import ClienteForm from "../../components/clientes/ClienteForm";
import styles from "./ClienteDetalhe.module.css";

import {
  FaArrowLeft,
  FaEdit,
  FaTrashAlt,
  FaSave,
  FaTimesCircle,
  FaUserCircle,
} from "react-icons/fa";

import MessageBox from "../../components/erro/MensagemErro";

const ClienteDetalhe = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [cliente, setCliente] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [editando, setEditando] = useState(false);
  const [mensagem, setMensagem] = useState("");
  const [tipoMensagem, setTipoMensagem] = useState("info");

  const exibirMensagem = (tipo, texto) => {
    setTipoMensagem(tipo);
    setMensagem(texto);
  };

  // CARREGAR CLIENTE
  const carregarCliente = useCallback(async () => {
    try {
      const { data } = await ClientesService.getById(id);
      setCliente(data);
    } catch (e) {
      console.error(e);
      exibirMensagem(
        "error",
        "Erro ao carregar cliente: " + (e.response?.data || e.message)
      );
    } finally {
      setCarregando(false);
    }
  }, [id]);

  useEffect(() => {
    carregarCliente();
  }, [carregarCliente]);

  const salvarAlteracoes = async (dadosForm) => {
    try {
      await ClientesService.editar(id, dadosForm);
      await carregarCliente();
      setEditando(false);
      exibirMensagem("success", "Cliente atualizado com sucesso!");
    } catch (e) {
      const msg =
        e.response?.data?.error || e.response?.data || "Erro ao salvar cliente";
      exibirMensagem("error", msg);
    }
  };

  const excluirCliente = async () => {
    if (!window.confirm("Tem certeza que deseja excluir este cliente?")) return;

    try {
      await ClientesService.excluir(id);
      exibirMensagem("success", "Cliente excluído com sucesso!");
      setTimeout(() => navigate("/clientes"), 1200);
    } catch (e) {
      const msg =
        e.response?.data?.error ||
        e.response?.data?.message ||
        "Erro ao excluir cliente.";

      exibirMensagem("error", msg);
    }
  };

  const desativarCliente = async () => {
    if (
      !window.confirm(
        "Desativar este cliente? Ele não poderá mais realizar locações."
      )
    )
      return;

    try {
      await ClientesService.desativar(id);
      exibirMensagem("success", "Cliente desativado com sucesso!");
      await carregarCliente();
    } catch (e) {
      const msg =
        e.response?.data?.message ||
        e.response?.data?.error ||
        "Erro ao desativar cliente.";

      exibirMensagem("error", msg);
    }
  };

  const ativarCliente = async () => {
      if (
      !window.confirm(
        "Deseja reativar este cliente?"
      )
    )
      return;
    try {
      await ClientesService.ativar(id);
      exibirMensagem("success", "Cliente reativado com sucesso!");
      await carregarCliente();
    } catch (e) {
      const msg =
        e.response?.data?.message ||
        e.response?.data?.error ||
        "Erro ao reativar cliente.";

      exibirMensagem("error", msg);
    }
  };

  if (carregando) return <p>Carregando...</p>;

  if (!cliente)
    return (
      <div className={styles.container}>
        <MessageBox
          type="error"
          message="Cliente não encontrado ou erro ao carregar."
        />
        <button
          className={styles.backBtn}
          onClick={() => navigate("/clientes")}
        >
          <FaArrowLeft /> Voltar
        </button>
      </div>
    );

  return (
    <div className={styles.container}>
      <div className={styles.titleBar}>
        <h1>
          <FaUserCircle /> {cliente?.nome}
        </h1>
      </div>

      {/* STATUS DO CLIENTE */}
      <div
        className={
          cliente?.ativo ? styles.statusAtivo : styles.statusDesativado
        }
      >
        {cliente?.ativo ? "ATIVO" : "DESATIVADO"}
      </div>

      <MessageBox type={tipoMensagem} message={mensagem} />

      <ClienteForm
        initialData={cliente}
        onSubmit={salvarAlteracoes}
        onCancel={() => setEditando(false)}
        disabled={!editando}
      />

      <div className={styles.buttonGroup}>
        {!editando && (
          <>
            <button className={styles.backBtn} onClick={() => navigate(-1)}>
              <FaArrowLeft /> Voltar
            </button>

            {/* EDITAR SOMENTE SE ATIVO */}
            {cliente?.ativo && (
              <button
                className={styles.editBtn}
                onClick={() => setEditando(true)}
              >
                <FaEdit /> Editar
              </button>
            )}

            {/* ATIVAR / DESATIVAR */}
            {cliente?.ativo ? (
              <button
                className={styles.deactivateBtn}
                onClick={desativarCliente}
              >
                <FaTimesCircle /> Desativar
              </button>
            ) : (
              <button className={styles.activateBtn} onClick={ativarCliente}>
                <FaSave /> Ativar
              </button>
            )}

            <button className={styles.deleteBtn} onClick={excluirCliente}>
              <FaTrashAlt /> Excluir
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ClienteDetalhe;

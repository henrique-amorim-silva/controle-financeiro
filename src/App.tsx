import { useEffect, useRef, useState } from "react";
import { BarChart3, Check, Copy, CreditCard, X } from "lucide-react";
import { Header } from "./components/Header";
import { DashboardResumo } from "./components/DashboardResumo";
import { FormularioTransacao } from "./components/FormularioTransacao";
import { FormularioCartao } from "./components/FormularioCartao";
import { ListaTransacoes } from "./components/ListaTransacoes";
import { Footer } from "./components/Footer";
import { SaldosPorBanco } from "./components/SaldosPorBanco";
import { Login } from "./components/Login";
import { SecaoGraficos } from "./components/SecaoGraficos";
import { AcoesRapidas } from "./components/AcoesRapidas";
import { FiltrosTransacao } from "./components/FiltrosTransacao";
import { SecaoMetasLimites } from "./components/SecaoMetasLimites";
import AlterarSenha from "./components/AlterarSenha";

import { useAuth } from "./hooks/useAuth";
import { useTransacoes } from "./hooks/useTransacoes";
import { useCartoes } from "./hooks/useCartoes";
import { useMetas } from "./hooks/useMetas";

type ModalAtiva = "graficos" | "cartao" | "duplicar" | "pagar" | null;

export default function App() {
  const { token, usuario, handleLogout, handleLoginSucesso } = useAuth();
  const [mostrarAlterarSenha, setMostrarAlterarSenha] = useState(false);
  const [modalAtiva, setModalAtiva] = useState<ModalAtiva>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!modalAtiva) return;

    const elementoAnterior = document.activeElement;
    const overflowAnterior = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModalAtiva(null);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    modalRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = overflowAnterior;
      if (elementoAnterior instanceof HTMLElement) elementoAnterior.focus();
    };
  }, [modalAtiva]);

  // Carrega os cartões primeiro para passá-los para o hook de transações
  const { cartoes, handleAdicionarCartao, handleDeletarCartao } = useCartoes(token);

  const {
    transacoes,
    transacaoEmEdicao,
    setTransacaoEmEdicao,
    mesFiltro,
    setMesFiltro,
    filtros,
    setFiltros,
    formularioRef,
    bancosUnicos,
    categoriasUnicas,
    transacoesMetricasGerais,
    transacoesFiltradasHistorico,
    handleLimparFiltrosHistorico,
    handleAdicionarTransacao,
    handleEditarTransacao,
    handleIniciarEdicao,
    handleDeletarTransacao,
    handleAlternarPago,
    handlePagarFaturaLote,
    handleDuplicarGastosFixos,
  } = useTransacoes(token, cartoes);

  const { metas, handleAdicionarMeta, handleDeletarMeta } = useMetas(token);

  if (!token) {
    return <Login onLoginSucesso={handleLoginSucesso} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased">
      <Header
        mesFiltro={mesFiltro}
        onMesFiltroChange={setMesFiltro}
        usuarioNome={usuario?.nome ?? "Usuário"}
        mostrarAlterarSenha={mostrarAlterarSenha}
        onToggleAlterarSenha={() => setMostrarAlterarSenha(!mostrarAlterarSenha)}
        onLogout={handleLogout}
      />

      <main className="max-w-7xl mx-auto px-4 py-6">

        {mostrarAlterarSenha && (
          <div className="mb-5">
            <AlterarSenha token={token} />
          </div>
        )}

        <DashboardResumo
          transacoes={transacoesMetricasGerais}
          todasTransacoesSistema={transacoes}
          isBalancoGeral={!mesFiltro}
          mesFiltroSelecionado={mesFiltro}
        />

        <SecaoMetasLimites
          transacoes={transacoesMetricasGerais}
          categorias={categoriasUnicas}
          mesAtual={mesFiltro}
          metas={metas}
          onAdicionarMeta={handleAdicionarMeta}
          onDeletarMeta={handleDeletarMeta}
        />

        <SaldosPorBanco transacoes={transacoes} />

        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => setModalAtiva("graficos")}
            className="flex items-center justify-center gap-2 rounded-xl border border-[#8ba0b5] bg-gradient-to-b from-[#e5e7eb] via-[#bfc4cc] to-[#8f98a3] px-4 py-3 text-sm font-semibold text-[#334155] shadow-md transition hover:brightness-105 active:scale-[0.99] cursor-pointer"
          >
            <BarChart3 className="h-4 w-4" aria-hidden="true" />
            Análise gráfica
          </button>
          <button
            type="button"
            onClick={() => setModalAtiva("cartao")}
            className="flex items-center justify-center gap-2 rounded-xl border border-[#8ba0b5] bg-gradient-to-b from-[#e5e7eb] via-[#bfc4cc] to-[#8f98a3] px-4 py-3 text-sm font-semibold text-[#334155] shadow-md transition hover:brightness-105 active:scale-[0.99] cursor-pointer"
          >
            <CreditCard className="h-4 w-4" aria-hidden="true" />
            Cadastrar novo cartão
          </button>
          <button
            type="button"
            onClick={() => setModalAtiva("duplicar")}
            className="flex items-center justify-center gap-2 rounded-xl border border-[#8ba0b5] bg-gradient-to-b from-[#e5e7eb] via-[#bfc4cc] to-[#8f98a3] px-4 py-3 text-sm font-semibold text-[#334155] shadow-md transition hover:brightness-105 active:scale-[0.99] cursor-pointer"
          >
            <Copy className="h-4 w-4" aria-hidden="true" />
            Importar gastos fixos
          </button>
          <button
            type="button"
            onClick={() => setModalAtiva("pagar")}
            className="flex items-center justify-center gap-2 rounded-xl border border-[#8ba0b5] bg-gradient-to-b from-[#e5e7eb] via-[#bfc4cc] to-[#8f98a3] px-4 py-3 text-sm font-semibold text-[#334155] shadow-md transition hover:brightness-105 active:scale-[0.99] cursor-pointer"
          >
            <Check className="h-4 w-4" aria-hidden="true" />
            Pagar fatura
          </button>
        </div>

        <div ref={formularioRef}>
          <FormularioTransacao
            onAdicionarTransacao={handleAdicionarTransacao}
            onEditarTransacao={handleEditarTransacao}
            transacaoEmEdicao={transacaoEmEdicao}
            onCancelarEdicao={() => setTransacaoEmEdicao(null)}
            cartoes={cartoes}
          />
        </div>

        <div className="mt-8">
          <FiltrosTransacao
            filtros={filtros}
            setFiltros={setFiltros}
            bancos={bancosUnicos}
            categorias={categoriasUnicas}
            onLimpar={handleLimparFiltrosHistorico}
          />

          <ListaTransacoes
            transacoes={transacoesFiltradasHistorico}
            onDeletarTransacao={handleDeletarTransacao}
            onAlternarPago={handleAlternarPago}
            onIniciarEdicao={handleIniciarEdicao}
            cartoes={cartoes}
          />
        </div>

        {modalAtiva && (
          <div
            className="fixed inset-0 z-100 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-sm sm:p-6"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setModalAtiva(null);
            }}
          >
            <div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-titulo"
              tabIndex={-1}
              className="flex max-h-[calc(100dvh-1.5rem)] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl shadow-black/50 outline-none sm:max-h-[calc(100dvh-3rem)]"
            >
              <div className="flex shrink-0 items-center justify-between border-b border-slate-800 px-4 py-3 sm:px-6">
                <h2 id="modal-titulo" className="text-base font-semibold text-slate-100">
                  {modalAtiva === "graficos"
                    ? "Análise gráfica"
                    : modalAtiva === "cartao"
                    ? "Cadastrar novo cartão"
                    : modalAtiva === "duplicar"
                    ? "Importar gastos fixos"
                    : "Pagar fatura"}
                </h2>
                <button
                  type="button"
                  onClick={() => setModalAtiva(null)}
                  aria-label="Fechar modal"
                  className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="overflow-y-auto p-4 sm:p-6">
                {modalAtiva === "graficos" && (
                  <SecaoGraficos
                    transacoes={transacoesMetricasGerais}
                    modoModal
                  />
                )}
                {modalAtiva === "cartao" && (
                  <FormularioCartao
                    onAdicionarCartao={handleAdicionarCartao}
                    cartoes={cartoes}
                    onDeletarCartao={handleDeletarCartao}
                    modoModal
                  />
                )}
                {(modalAtiva === "duplicar" || modalAtiva === "pagar") && (
                  <AcoesRapidas
                    onDuplicarGastosFixos={handleDuplicarGastosFixos}
                    onPagarFaturaLote={handlePagarFaturaLote}
                    cartoes={cartoes}
                    modoModal
                    acao={modalAtiva}
                  />
                )}
              </div>
            </div>
          </div>
        )}

        <Footer />
      </main>
    </div>
  );
}
import { useState } from "react";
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

export default function App() {
  const { token, usuario, handleLogout, handleLoginSucesso } = useAuth();
  const [mostrarAlterarSenha, setMostrarAlterarSenha] = useState(false);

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

        <SecaoGraficos transacoes={transacoesMetricasGerais} />

        <FormularioCartao
          onAdicionarCartao={handleAdicionarCartao}
          cartoes={cartoes}
          onDeletarCartao={handleDeletarCartao}
        />

        <div ref={formularioRef}>
          <FormularioTransacao
            onAdicionarTransacao={handleAdicionarTransacao}
            onEditarTransacao={handleEditarTransacao}
            transacaoEmEdicao={transacaoEmEdicao}
            onCancelarEdicao={() => setTransacaoEmEdicao(null)}
            cartoes={cartoes}
          />
        </div>

        <AcoesRapidas
          onDuplicarGastosFixos={handleDuplicarGastosFixos}
          onPagarFaturaLote={handlePagarFaturaLote}
          cartoes={cartoes}
        />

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

        <Footer />
      </main>
    </div>
  );
}
import React from 'react';

interface HeaderProps {
  mesFiltro: string; // Ex: "2026-09"
  onMesFiltroChange: (mes: string) => void;
  usuarioNome: string;
  mostrarAlterarSenha: boolean;
  onToggleAlterarSenha: () => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  mesFiltro,
  onMesFiltroChange,
  usuarioNome,
  mostrarAlterarSenha,
  onToggleAlterarSenha,
  onLogout,
}) => {
  // Formata a string "YYYY-MM" para algo como "Setembro / 2026"
  const formatarMesAno = (dataStr: string) => {
    if (!dataStr) return 'Balanço Geral';
    
    const [ano, mes] = dataStr.split('-');
    if (!ano || !mes) return dataStr;

    const data = new Date(Number(ano), Number(mes) - 1, 1);
    const nomeMes = data.toLocaleString('pt-BR', { month: 'long' });
    // Capitaliza a primeira letra do mês
    const mesFormatado = nomeMes.charAt(0).toUpperCase() + nomeMes.slice(1);

    return `${mesFormatado} / ${ano}`;
  };

  return (
    <header className="sticky top-0 z-50 bg-brand-navy/95 backdrop-blur-md border-b border-brand-blue/30 text-white py-3 px-4 shadow-sm shadow-brand-navy/20">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-3">
        {/* Logotipo e Título */}
        <div className="flex items-center gap-3">
          <div className="bg-slate-950 p-2 rounded-full border border-brand-cyan/30">
            <img src="/F.svg" alt="Logo do FinanceApp" className="w-6 h-6 object-contain" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">
              FinanceApp <span className="text-brand-cyan font-normal">| Controle Pessoal</span>
            </h1>
            <p className="hidden sm:block text-xs text-white/65">
              Gestão de Receitas, Despesas e Investimentos
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2">
          <div className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
            <div className="leading-tight">
              <p className="text-[10px] text-white/60">Usuário autenticado</p>
              <p className="max-w-32 truncate text-xs font-semibold text-emerald-300" title={usuarioNome}>
                {usuarioNome}
              </p>
            </div>
          </div>
          <button
            onClick={onToggleAlterarSenha}
            className="text-xs bg-white/10 hover:bg-white/15 text-white/90 border border-white/15 px-3 py-2 rounded-lg transition-colors cursor-pointer font-medium"
          >
            {mostrarAlterarSenha ? "Fechar senha" : "Alterar senha"}
          </button>
          <button
            onClick={onLogout}
            className="text-xs bg-rose-500/15 hover:bg-rose-500/25 text-rose-200 border border-rose-400/25 px-3 py-2 rounded-lg transition-colors cursor-pointer font-medium"
          >
            Sair
          </button>
          <div className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5">
            <div className="leading-tight">
              <p className="text-[10px] text-white/60">Métricas gerais</p>
              <p className="text-xs font-semibold text-white/90">{formatarMesAno(mesFiltro)}</p>
            </div>
            <label className="sr-only" htmlFor="filtro-mes-cabecalho">Mês de referência</label>
            <input
              id="filtro-mes-cabecalho"
              type="month"
              value={mesFiltro}
              onChange={(e) => onMesFiltroChange(e.target.value)}
              className="w-36 bg-transparent text-sm text-white [color-scheme:dark] outline-none cursor-pointer"
              aria-label="Selecionar mês de referência"
            />
            {mesFiltro && (
              <button
                onClick={() => onMesFiltroChange("")}
                className="text-[11px] text-white/65 hover:text-white underline cursor-pointer whitespace-nowrap"
              >
                Balanço geral
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
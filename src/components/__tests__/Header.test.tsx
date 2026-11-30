import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Header } from '../Header';

describe('Header', () => {
  it('aplica o mês selecionado e mantém as ações da conta disponíveis', () => {
    const onMesFiltroChange = vi.fn();
    const onToggleAlterarSenha = vi.fn();
    const onLogout = vi.fn();

    render(
      <Header
        mesFiltro="2026-09"
        onMesFiltroChange={onMesFiltroChange}
        usuarioNome="Ana"
        mostrarAlterarSenha={false}
        onToggleAlterarSenha={onToggleAlterarSenha}
        onLogout={onLogout}
      />,
    );

    expect(screen.getByText('Ana')).toBeInTheDocument();
    expect(screen.getByLabelText('Selecionar mês de referência')).toHaveValue('2026-09');
    expect(screen.queryByText('Setembro / 2026')).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Selecionar mês de referência'), {
      target: { value: '2026-10' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Balanço geral' }));
    fireEvent.click(screen.getByRole('button', { name: 'Alterar senha' }));
    fireEvent.click(screen.getByRole('button', { name: 'Sair' }));

    expect(onMesFiltroChange).toHaveBeenNthCalledWith(1, '2026-10');
    expect(onMesFiltroChange).toHaveBeenNthCalledWith(2, '');
    expect(onToggleAlterarSenha).toHaveBeenCalledOnce();
    expect(onLogout).toHaveBeenCalledOnce();
  });
});

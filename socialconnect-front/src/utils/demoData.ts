import type { Beneficiario } from '../types/beneficiario';

const NOMES_BASE = [
  'Ana Paula Silva',
  'Bruno Henrique Oliveira',
  'Carla Mendes Santos',
  'Daniel Costa Pereira',
  'Eduarda Ferreira Lima',
  'Felipe Rodrigues Souza',
  'Gabriela Almeida Rocha',
  'Henrique Martins Alves',
  'Isabela Ribeiro Gomes',
  'João Pedro Carvalho',
];

const SITUACOES = [
  'Baixa renda',
  'Insegurança alimentar',
  'Desemprego prolongado',
  'Idoso sem benefício',
  'Família monoparental',
];

/**
 * Gera uma lista fictícia de beneficiários em memória para demonstrar
 * o comportamento de performance do React em listas grandes (1.000+ itens)
 * sem depender de massa pré-cadastrada no banco de dados.
 */
export function gerarBeneficiariosDemo(quantidade = 1200): Beneficiario[] {
  return Array.from({ length: quantidade }, (_, index) => {
    const id = index + 1;
    const nomeBase = NOMES_BASE[index % NOMES_BASE.length];
    const cpfNumerico = String(10000000000 + id).slice(0, 11);
    const dia = String((index % 28) + 1).padStart(2, '0');
    const mes = String((index % 12) + 1).padStart(2, '0');

    return {
      idBeneficiario: id,
      nome: `${nomeBase} #${id}`,
      cpf: cpfNumerico,
      telefone: `1799${String(1000000 + id).slice(-7)}`,
      endereco: `Rua das Flores, ${id} - Centro`,
      situacaoVulnerabilidade: SITUACOES[index % SITUACOES.length],
      dataCadastro: `2026-${mes}-${dia}`,
    };
  });
}

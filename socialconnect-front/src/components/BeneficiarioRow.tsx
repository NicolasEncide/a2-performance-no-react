import React from 'react';
import { IconButton, TableCell, TableRow, Tooltip } from '@mui/material';
import { Delete, Edit } from '@mui/icons-material';
import type { Beneficiario } from '../types/beneficiario';

interface BeneficiarioRowProps {
  beneficiario: Beneficiario;
  onEdit?: (beneficiario: Beneficiario) => void;
  onDelete: (beneficiario: Beneficiario) => void;
}

/**
 * Componente de linha da tabela de beneficiários.
 * Isolar a linha permite aplicar React.memo para evitar re-renders
 * de todas as linhas quando apenas o estado do componente pai muda.
 */
export const BeneficiarioRow: React.FC<BeneficiarioRowProps> = ({
  beneficiario,
  onEdit,
  onDelete,
}) => {
  return (
    <TableRow hover>
      <TableCell>{beneficiario.idBeneficiario}</TableCell>
      <TableCell>{beneficiario.nome}</TableCell>
      <TableCell>{beneficiario.cpf}</TableCell>
      <TableCell>{beneficiario.situacaoVulnerabilidade || '-'}</TableCell>
      <TableCell>
        {beneficiario.dataCadastro
          ? new Date(beneficiario.dataCadastro).toLocaleDateString('pt-BR')
          : '-'}
      </TableCell>
      <TableCell align="right">
        <Tooltip title="Editar beneficiário">
          <IconButton
            color="primary"
            onClick={() => onEdit && onEdit(beneficiario)}
            aria-label={`Editar beneficiário ${beneficiario.nome}`}
          >
            <Edit />
          </IconButton>
        </Tooltip>
        <Tooltip title="Excluir beneficiário">
          <IconButton
            color="error"
            onClick={() => onDelete(beneficiario)}
            aria-label={`Excluir beneficiário ${beneficiario.nome}`}
          >
            <Delete />
          </IconButton>
        </Tooltip>
      </TableCell>
    </TableRow>
  );
};

/**
 * Versão memoizada: só re-renderiza se as props (beneficiario, onEdit, onDelete)
 * mudarem de referência ou valor.
 */
export const BeneficiarioRowMemo = React.memo(BeneficiarioRow);

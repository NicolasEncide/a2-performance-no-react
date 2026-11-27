import React, {
  Profiler,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  FormControlLabel,
  Pagination,
  Paper,
  Skeleton,
  Stack,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TextField,
  Typography,
} from '@mui/material';
import { PersonOff, Refresh, Speed } from '@mui/icons-material';
import api from '../services/api';
import type { Beneficiario, Page } from '../types/beneficiario';
import { BeneficiarioRow, BeneficiarioRowMemo } from './BeneficiarioRow';
import { gerarBeneficiariosDemo } from '../utils/demoData';

type SortField =
  | 'idBeneficiario'
  | 'nome'
  | 'cpf'
  | 'situacaoVulnerabilidade'
  | 'dataCadastro';
type SortOrder = 'asc' | 'desc';

interface BeneficiarioListProps {
  onEdit?: (beneficiario: Beneficiario) => void;
}

const COLUMNS: { id: SortField; label: string }[] = [
  { id: 'idBeneficiario', label: 'ID' },
  { id: 'nome', label: 'Nome' },
  { id: 'cpf', label: 'CPF' },
  { id: 'situacaoVulnerabilidade', label: 'Situação' },
  { id: 'dataCadastro', label: 'Data Cadastro' },
];

const PAGE_SIZE = 10;

function filtrarEOrdenar(
  lista: Beneficiario[],
  busca: string,
  orderBy: SortField,
  order: SortOrder,
  ordenarLocalmente: boolean
): Beneficiario[] {
  const termo = busca.trim().toLowerCase();
  const filtrados = termo
    ? lista.filter(
        (b) =>
          b.nome.toLowerCase().includes(termo) ||
          b.cpf.includes(termo) ||
          (b.situacaoVulnerabilidade ?? '').toLowerCase().includes(termo)
      )
    : lista;

  if (!ordenarLocalmente) {
    return filtrados;
  }

  return [...filtrados].sort((a, b) => {
    const valA = a[orderBy] ?? '';
    const valB = b[orderBy] ?? '';
    if (valA < valB) return order === 'asc' ? -1 : 1;
    if (valA > valB) return order === 'asc' ? 1 : -1;
    return 0;
  });
}

export const BeneficiarioList: React.FC<BeneficiarioListProps> = ({ onEdit }) => {
  const [beneficiarios, setBeneficiarios] = useState<Beneficiario[]>([]);
  const [demoBeneficiarios, setDemoBeneficiarios] = useState<Beneficiario[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [orderBy, setOrderBy] = useState<SortField>('nome');
  const [order, setOrder] = useState<SortOrder>('asc');

  // Controles simples do Mini-Lab (Tema 5 - Performance no React)
  const [modoDemo, setModoDemo] = useState<boolean>(false);
  const [otimizado, setOtimizado] = useState<boolean>(true);
  const [busca, setBusca] = useState<string>('');
  const [uiContador, setUiContador] = useState<number>(0);

  // Refs para registrar o Profiler sem disparar setState (evita loop de re-render).
  const profilerTextRef = useRef<HTMLSpanElement | null>(null);
  const renderCountRef = useRef<number>(0);

  const carregarBeneficiarios = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get<Page<Beneficiario>>(
        `/beneficiarios?page=${page}&size=${PAGE_SIZE}&sort=${orderBy},${order}`
      );
      setBeneficiarios(response.data.content);
      setTotalPages(Math.max(response.data.totalPages, 1));
      setError(null);
    } catch (err) {
      console.error('Erro ao buscar beneficiários:', err);
      setError(
        'Falha ao carregar a lista de beneficiários. Verifique se a API está rodando ou ative o Modo Demo.'
      );
    } finally {
      setLoading(false);
    }
  }, [page, orderBy, order]);

  useEffect(() => {
    if (!modoDemo) {
      carregarBeneficiarios();
    } else {
      setError(null);
      setLoading(false);
      setDemoBeneficiarios((prev) =>
        prev.length > 0 ? prev : gerarBeneficiariosDemo(1200)
      );
    }
  }, [modoDemo, carregarBeneficiarios]);

  const handleSort = (property: SortField) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
    setPage(0);
  };

  // useCallback evita recriar a função de exclusão a cada render do componente pai.
  const handleDelete = useCallback(
    async (beneficiario: Beneficiario) => {
      const confirmar = window.confirm(
        `Deseja realmente excluir o beneficiário "${beneficiario.nome}"?`
      );
      if (!confirmar) return;

      if (modoDemo) {
        setDemoBeneficiarios((prev) =>
          prev.filter((item) => item.idBeneficiario !== beneficiario.idBeneficiario)
        );
        return;
      }

      try {
        await api.delete(`/beneficiarios/${beneficiario.idBeneficiario}`);
        carregarBeneficiarios();
      } catch (err) {
        console.error('Erro ao excluir beneficiário:', err);
        setError('Não foi possível excluir o beneficiário selecionado.');
      }
    },
    [modoDemo, carregarBeneficiarios]
  );

  const handlePageChange = (_event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value - 1);
  };

  const listaOrigem = modoDemo ? demoBeneficiarios : beneficiarios;

  // useMemo memoriza o filtro/ordenação para não recalcular quando apenas uiContador muda.
  const listaMemoizada = useMemo(
    () => filtrarEOrdenar(listaOrigem, busca, orderBy, order, modoDemo),
    [listaOrigem, busca, orderBy, order, modoDemo]
  );

  const listaExibida = otimizado
    ? listaMemoizada
    : filtrarEOrdenar(listaOrigem, busca, orderBy, order, modoDemo);

  const handleProfilerRender: React.ProfilerOnRenderCallback = (
    _id,
    _phase,
    actualDuration
  ) => {
    renderCountRef.current += 1;
    if (profilerTextRef.current) {
      profilerTextRef.current.textContent = `Profiler: ${actualDuration.toFixed(2)} ms | Renders: ${renderCountRef.current}`;
    }
  };

  const RowComponent = otimizado ? BeneficiarioRowMemo : BeneficiarioRow;

  return (
    <Box>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1}
        sx={{ justifyContent: 'space-between', alignItems: { sm: 'center' }, mb: 2 }}
      >
        <Typography variant="h5" component="h2" sx={{ fontWeight: 600 }}>
          Beneficiários Cadastrados ({listaExibida.length})
        </Typography>

        <Chip
          icon={<Speed />}
          color={otimizado ? 'success' : 'warning'}
          variant="outlined"
          label={
            <span ref={profilerTextRef}>
              {import.meta.env.DEV
                ? 'Profiler: aguardando...'
                : 'Profiler: use npm run dev para medir'}
            </span>
          }
        />
      </Stack>

      <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={2}
          sx={{ alignItems: { md: 'center' }, justifyContent: 'space-between' }}
        >
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <FormControlLabel
              control={
                <Switch
                  checked={modoDemo}
                  onChange={(e) => setModoDemo(e.target.checked)}
                />
              }
              label="Modo Demo (1.200 registros)"
            />
            <FormControlLabel
              control={
                <Switch
                  checked={otimizado}
                  onChange={(e) => setOtimizado(e.target.checked)}
                  color="success"
                />
              }
              label="Otimizações (memo / useMemo / useCallback)"
            />
          </Stack>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
            <TextField
              size="small"
              label="Filtrar lista (nome/CPF)"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
            <Button
              variant="outlined"
              startIcon={<Refresh />}
              onClick={() => setUiContador((prev) => prev + 1)}
            >
              Re-render Pai ({uiContador})
            </Button>
          </Stack>
        </Stack>
      </Paper>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} role="alert">
          {error}
        </Alert>
      )}

      <Profiler id="TabelaBeneficiarios" onRender={handleProfilerRender}>
        <TableContainer component={Paper} elevation={2} sx={{ overflowX: 'auto' }}>
          <Table aria-label="Tabela de beneficiários cadastrados">
            <TableHead>
              <TableRow>
                {COLUMNS.map((column) => (
                  <TableCell
                    key={column.id}
                    sortDirection={orderBy === column.id ? order : false}
                    sx={{ fontWeight: 700 }}
                  >
                    <TableSortLabel
                      active={orderBy === column.id}
                      direction={orderBy === column.id ? order : 'asc'}
                      onClick={() => handleSort(column.id)}
                      aria-label={`Ordenar por ${column.label}`}
                    >
                      {column.label}
                    </TableSortLabel>
                  </TableCell>
                ))}
                <TableCell align="right" sx={{ fontWeight: 700 }}>
                  Ações
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {loading ? (
                Array.from({ length: 5 }).map((_, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Skeleton variant="text" width={30} />
                    </TableCell>
                    <TableCell>
                      <Skeleton variant="text" width="80%" />
                    </TableCell>
                    <TableCell>
                      <Skeleton variant="text" width={110} />
                    </TableCell>
                    <TableCell>
                      <Skeleton variant="text" width="70%" />
                    </TableCell>
                    <TableCell>
                      <Skeleton variant="text" width={90} />
                    </TableCell>
                    <TableCell align="right">
                      <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end' }}>
                        <Skeleton variant="circular" width={32} height={32} />
                        <Skeleton variant="circular" width={32} height={32} />
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))
              ) : listaExibida.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                    <Stack spacing={1} sx={{ alignItems: 'center', color: 'text.secondary' }}>
                      <PersonOff sx={{ fontSize: 48 }} aria-hidden="true" />
                      <Typography variant="subtitle1">
                        Nenhum beneficiário encontrado
                      </Typography>
                    </Stack>
                  </TableCell>
                </TableRow>
              ) : (
                listaExibida.map((b) => (
                  <RowComponent
                    key={b.idBeneficiario}
                    beneficiario={b}
                    onEdit={
                      otimizado ? onEdit : (item) => onEdit && onEdit(item)
                    }
                    onDelete={
                      otimizado
                        ? handleDelete
                        : (item) => {
                            void handleDelete(item);
                          }
                    }
                  />
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Profiler>

      {!modoDemo && !loading && totalPages > 0 && (
        <Stack sx={{ alignItems: 'center', mt: 3 }}>
          <Pagination
            count={totalPages}
            page={page + 1}
            onChange={handlePageChange}
            color="primary"
            aria-label="Paginação de beneficiários"
          />
        </Stack>
      )}
    </Box>
  );
};

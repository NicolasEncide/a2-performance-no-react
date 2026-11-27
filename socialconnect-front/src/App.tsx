import { Suspense, lazy, useCallback, useState } from 'react';
import {
  AppBar,
  Box,
  Button,
  CircularProgress,
  Container,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material';
import { Add, ListAlt } from '@mui/icons-material';
import type { Beneficiario } from './types/beneficiario';

// Code splitting com React.lazy: cada tela é carregada em chunk separado sob demanda.
const BeneficiarioList = lazy(() =>
  import('./components/BeneficiarioList').then((module) => ({
    default: module.BeneficiarioList,
  }))
);

const BeneficiarioForm = lazy(() =>
  import('./components/BeneficiarioForm').then((module) => ({
    default: module.BeneficiarioForm,
  }))
);

function App() {
  const [view, setView] = useState<'list' | 'form'>('list');
  const [beneficiarioSelecionado, setBeneficiarioSelecionado] =
    useState<Beneficiario | null>(null);

  const handleNovoClick = useCallback(() => {
    setBeneficiarioSelecionado(null);
    setView('form');
  }, []);

  const handleListagemClick = useCallback(() => {
    setBeneficiarioSelecionado(null);
    setView('list');
  }, []);

  // useCallback mantém a referência estável para não quebrar o React.memo das linhas.
  const handleEditBeneficiario = useCallback((beneficiario: Beneficiario) => {
    setBeneficiarioSelecionado(beneficiario);
    setView('form');
  }, []);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" elevation={1}>
        <Toolbar sx={{ flexWrap: 'wrap', gap: 2, py: 1 }}>
          <Typography variant="h6" component="h1" sx={{ flexGrow: 1, fontWeight: 700 }}>
            SocialConnect - Gestão de Assistência Social
          </Typography>
          <Stack direction="row" spacing={1} component="nav" aria-label="Navegação principal">
            <Button
              color="inherit"
              variant={view === 'list' ? 'outlined' : 'text'}
              startIcon={<ListAlt />}
              onClick={handleListagemClick}
              aria-label="Ir para listagem de beneficiários"
            >
              Listagem
            </Button>
            <Button
              color="secondary"
              variant="contained"
              startIcon={<Add />}
              onClick={handleNovoClick}
              aria-label="Ir para formulário de novo beneficiário"
            >
              Novo Beneficiário
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" component="main" sx={{ py: 4 }}>
        <Suspense
          fallback={
            <Stack spacing={2} sx={{ alignItems: 'center', py: 8 }}>
              <CircularProgress />
              <Typography variant="body2" color="text.secondary">
                Carregando módulo...
              </Typography>
            </Stack>
          }
        >
          {view === 'list' ? (
            <BeneficiarioList onEdit={handleEditBeneficiario} />
          ) : (
            <BeneficiarioForm
              beneficiarioParaEditar={beneficiarioSelecionado}
              onSuccess={handleListagemClick}
              onCancel={handleListagemClick}
            />
          )}
        </Suspense>
      </Container>
    </Box>
  );
}

export default App;

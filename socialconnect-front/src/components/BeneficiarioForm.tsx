import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import {
  beneficiarioSchema,
  type BeneficiarioFormData,
} from '../schemas/beneficiarioSchema';
import api from '../services/api';
import type { Beneficiario } from '../types/beneficiario';

interface BeneficiarioFormProps {
  beneficiarioParaEditar?: Beneficiario | null;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function BeneficiarioForm({
  beneficiarioParaEditar,
  onSuccess,
  onCancel,
}: BeneficiarioFormProps) {
  const [apiError, setApiError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<BeneficiarioFormData>({
    resolver: zodResolver(beneficiarioSchema),
    defaultValues: {
      nome: '',
      cpf: '',
      telefone: '',
      endereco: '',
      situacaoVulnerabilidade: '',
    },
  });

  useEffect(() => {
    if (beneficiarioParaEditar) {
      reset({
        nome: beneficiarioParaEditar.nome || '',
        cpf: beneficiarioParaEditar.cpf || '',
        telefone: beneficiarioParaEditar.telefone || '',
        endereco: beneficiarioParaEditar.endereco || '',
        situacaoVulnerabilidade: beneficiarioParaEditar.situacaoVulnerabilidade || '',
      });
    } else {
      reset({
        nome: '',
        cpf: '',
        telefone: '',
        endereco: '',
        situacaoVulnerabilidade: '',
      });
    }
  }, [beneficiarioParaEditar, reset]);

  const onSubmit = async (data: BeneficiarioFormData) => {
    setApiError(null);
    setSuccessMessage(null);
    try {
      if (beneficiarioParaEditar) {
        await api.put(`/beneficiarios/${beneficiarioParaEditar.idBeneficiario}`, data);
        setSuccessMessage('Beneficiário atualizado com sucesso!');
      } else {
        await api.post('/beneficiarios', data);
        setSuccessMessage('Beneficiário criado com sucesso!');
        reset();
      }
      if (onSuccess) {
        onSuccess();
      }
    } catch (err) {
      let mensagem = 'Erro ao salvar beneficiário.';
      if (axios.isAxiosError(err) && err.response?.data) {
        const responseData = err.response.data as { detail?: string; title?: string };
        mensagem = responseData.detail || responseData.title || mensagem;
      }
      setApiError(mensagem);
    }
  };

  return (
    <Paper elevation={2} sx={{ maxWidth: 600, mx: 'auto', p: { xs: 2, sm: 4 } }}>
      <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 600 }}>
        {beneficiarioParaEditar ? 'Editar Beneficiário' : 'Novo Beneficiário'}
      </Typography>

      {apiError && (
        <Alert severity="error" sx={{ mb: 2 }} role="alert">
          {apiError}
        </Alert>
      )}

      {successMessage && (
        <Alert severity="success" sx={{ mb: 2 }} role="status">
          {successMessage}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <TextField
          label="Nome"
          {...register('nome')}
          error={!!errors.nome}
          helperText={errors.nome?.message}
          fullWidth
          required
          margin="normal"
          slotProps={{ htmlInput: { 'aria-label': 'Nome completo do beneficiário' } }}
        />

        <TextField
          label="CPF"
          {...register('cpf')}
          error={!!errors.cpf}
          helperText={errors.cpf?.message || 'Informe apenas os 11 dígitos numéricos'}
          fullWidth
          required
          margin="normal"
          slotProps={{
            htmlInput: { maxLength: 11, 'aria-label': 'CPF do beneficiário (11 dígitos)' },
          }}
        />

        <TextField
          label="Telefone"
          {...register('telefone')}
          error={!!errors.telefone}
          helperText={errors.telefone?.message || 'Ex: 11999999999 (apenas números)'}
          fullWidth
          margin="normal"
          slotProps={{ htmlInput: { maxLength: 11, 'aria-label': 'Telefone do beneficiário' } }}
        />

        <TextField
          label="Endereço"
          {...register('endereco')}
          error={!!errors.endereco}
          helperText={errors.endereco?.message}
          fullWidth
          margin="normal"
          slotProps={{ htmlInput: { 'aria-label': 'Endereço do beneficiário' } }}
        />

        <TextField
          label="Situação de Vulnerabilidade"
          {...register('situacaoVulnerabilidade')}
          error={!!errors.situacaoVulnerabilidade}
          helperText={errors.situacaoVulnerabilidade?.message}
          fullWidth
          multiline
          rows={3}
          margin="normal"
          slotProps={{
            htmlInput: { 'aria-label': 'Descrição da situação de vulnerabilidade' },
          }}
        />

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 3 }}>
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
            startIcon={
              isSubmitting ? <CircularProgress size={20} color="inherit" /> : undefined
            }
            aria-label={
              beneficiarioParaEditar ? 'Salvar alterações do beneficiário' : 'Cadastrar beneficiário'
            }
          >
            {isSubmitting
              ? 'Cadastrando...'
              : beneficiarioParaEditar
                ? 'Salvar Alterações'
                : 'Cadastrar'}
          </Button>

          {onCancel && (
            <Button
              type="button"
              variant="outlined"
              onClick={onCancel}
              disabled={isSubmitting}
              aria-label="Cancelar e voltar para a listagem"
            >
              Cancelar
            </Button>
          )}
        </Stack>
      </Box>
    </Paper>
  );
}

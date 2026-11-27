import { z } from 'zod';

export const beneficiarioSchema = z.object({
  nome: z
    .string()
    .min(3, 'Nome deve ter pelo menos 3 caracteres')
    .max(150, 'Nome deve ter no máximo 150 caracteres'),
  cpf: z
    .string()
    .regex(/^\d{11}$/, 'CPF deve ter 11 dígitos'),
  telefone: z
    .union([z.string().regex(/^\d{10,11}$/, 'Telefone inválido'), z.literal('')])
    .optional(),
  endereco: z
    .string()
    .max(255, 'Endereço deve ter no máximo 255 caracteres')
    .optional(),
  situacaoVulnerabilidade: z
    .string()
    .max(500, 'Situação deve ter no máximo 500 caracteres')
    .optional(),
});

export type BeneficiarioFormData = z.infer<typeof beneficiarioSchema>;

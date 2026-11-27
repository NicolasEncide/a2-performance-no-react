# SocialConnect API

> API RESTful de gestão para instituições sociais (ONGs, bancos de alimentos,
> CRAS, abrigos). Conecta doadores, voluntários e beneficiários.

**Disciplina:** Tópicos Especiais em Sistemas para Internet III
**Stack:** Java 21 · Spring Boot · Spring Data JPA · Flyway · PostgreSQL

---

## Como Rodar

### Pré-requisitos

- JDK 21 LTS ([Adoptium](https://adoptium.net/))
- Maven 3.9+ (ou use o wrapper: `./mvnw`)
- PostgreSQL (local na porta 5432 ou via Docker)
- IDE: IntelliJ IDEA (recomendado) ou VS Code

### 1. Iniciar o Banco de Dados (PostgreSQL)

Caso use Docker:
```bash
docker compose up -d
```

Ou certifique-se de que o seu serviço local do PostgreSQL está rodando com uma base de dados chamada `socialconnect`.
> As credenciais padrão configuradas em `application.properties` são:
> - **Host**: `localhost:5432`
> - **Database**: `socialconnect`
> - **User**: `postgres`
> - **Password**: `postgres`
>
> Você também pode sobrescrevê-las usando as variáveis de ambiente `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USERNAME` e `DB_PASSWORD`.

### 2. Compilar e Rodar a Aplicação

```bash
# Compile o projeto
./mvnw clean compile

# Rode a aplicação (as migrações do Flyway executarão automaticamente)
./mvnw spring-boot:run
```

A documentação Swagger estará disponível em:
`http://localhost:8080/swagger-ui.html`

---

## Front-end e Mini-Laboratório A2 — Grupo 5 (Performance no React)

### Pré-requisitos
- Node.js 20+ e npm

### Como Executar o Front-end (`socialconnect-front`)
```bash
cd socialconnect-front
npm install
npm run dev
```
Acesse `http://localhost:5173`.

### Como Testar o Comparativo de Performance
1. Na tela de listagem, ative o switch **Modo Demo (1.200 registros)** (funciona mesmo sem o back-end rodando).
2. Observe o indicador **Profiler** no topo direito (ativo em `npm run dev`) e abra também o **React DevTools Profiler** no navegador.
3. Com **Otimizações (memo / useMemo / useCallback)** ativado, clique em **Re-render Pai** e note o baixo tempo de renderização.
4. Desative o switch de **Otimizações** e clique novamente em **Re-render Pai** para comparar o impacto de re-renderizar 1.200 linhas sem memoização.
5. Para validar o **Code Splitting** (`React.lazy` + `Suspense`), execute `npm run build` dentro de `socialconnect-front` e observe os chunks separados de `BeneficiarioList` e `BeneficiarioForm`.

### Documentação A2
- Relatório técnico resumido: [docs/relatorio.md](docs/relatorio.md)
- Slides da apresentação: [docs/slides.pdf](docs/slides.pdf) (versão editável em [docs/slides.pptx](docs/slides.pptx))
- Registro de uso de IA: [AI_USAGE.md](AI_USAGE.md)

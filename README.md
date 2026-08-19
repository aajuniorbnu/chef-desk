# ChefDesk

ChefDesk é um painel de gestão para restaurantes, criado para centralizar a operação do salão, cozinha, estoque, cardápio, fornecedores e custos em uma interface limpa e objetiva.

O projeto foi pensado como uma aplicação administrativa: rápida de navegar, fácil de entender e útil para a rotina real de quem precisa acompanhar pedidos, cadastrar itens e tomar decisões com base em preço de custo.

## O Que O Sistema Faz

- Exibe uma dashboard operacional com indicadores, vendas da semana, fila da cozinha e resumo por origem.
- Gerencia pratos do cardápio, com categoria, preço, tempo de preparo, imagem e ingredientes vinculados.
- Controla ingredientes, estoque mínimo, validade, fornecedor e preço de compra.
- Mantém cadastro de fornecedores, clientes, funcionários e pedidos.
- Calcula custos de pratos e drinks a partir dos insumos cadastrados.
- Sugere preço de venda com base em custo por porção, perdas e markup.
- Apresenta uma interface responsiva com navegação lateral, cards, tabelas e formulários.

## Destaque: Calculadora De Custos

A página **Custos** ajuda a montar uma ficha técnica simples para pratos, drinks, sobremesas ou combos.

Ela permite informar:

- insumos usados na receita;
- quantidade consumida de cada insumo;
- preço de venda;
- número de porções;
- percentual de perda ou desperdício;
- markup desejado.

Com isso, o sistema apresenta:

- custo total da receita;
- custo com perdas;
- custo por porção;
- margem atual;
- preço sugerido por porção.

Essa tela é especialmente útil para transformar dados de fornecedores em decisões práticas de precificação.

## Módulos

| Área | Descrição |
| --- | --- |
| Dashboard | Visão geral da operação, vendas e fila da cozinha. |
| Pratos | Cadastro e manutenção dos itens do cardápio. |
| Ingredientes | Controle de insumos, estoque, validade e fornecedores. |
| Custos | Cálculo de custo e preço sugerido para pratos e drinks. |
| Fornecedores | Cadastro comercial dos parceiros de compra. |
| Pedidos | Registro e acompanhamento de pedidos. |
| Clientes | Cadastro de clientes e dados de fidelidade. |
| Funcionários | Gestão de equipe, cargos, turnos e status. |

## Tecnologias

- Angular 21
- TypeScript
- Angular Router
- Angular Forms
- RxJS
- Tailwind CSS
- PostCSS
- Java 21
- Spring Boot 4.1
- Spring Security com JWT
- Spring Data JPA
- PostgreSQL 18
- Flyway
- Docker Compose

## Identidade Visual

A interface usa uma paleta principal em tons de azul, com aparência clara e administrativa. Os gráficos mantêm cores de preenchimento mais vibrantes para facilitar leitura e comparação visual.

## Estrutura Do Projeto

```text
src/
  app/
    models/          # Tipos e contratos usados pelas telas
    pages/           # Páginas organizadas por módulo
    service/         # Serviços HTTP para integração com a API
    app.routes.ts    # Rotas da aplicação
  styles.css         # Estilos globais e componentes base
tailwind.config.js   # Paleta, sombras e configuração do Tailwind
```

## Como Rodar Localmente

### 1. Configurar os segredos

Copie o modelo de configuração:

```bash
cp .env.example .env
```

Gere duas chaves diferentes e coloque os resultados em `JWT_SECRET_BASE64` e
`DATA_ENCRYPTION_KEY_BASE64`:

```bash
openssl rand -base64 32
openssl rand -base64 32
```

Troque também as senhas de PostgreSQL e administrador. O arquivo `.env` é
ignorado pelo Git e nunca deve ser enviado ao repositório.

### 2. Iniciar PostgreSQL e API

```bash
docker compose up --build
```

A API ficará disponível em `http://127.0.0.1:8080`. O Flyway cria e versiona
automaticamente todo o esquema do PostgreSQL. O usuário administrador inicial
usa `BOOTSTRAP_ADMIN_EMAIL` e `BOOTSTRAP_ADMIN_PASSWORD`.

### 3. Iniciar o frontend

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm start
```

Acesse no navegador:

```text
http://127.0.0.1:4200/
```

O servidor Angular encaminha `/api` para a API local por meio de
`proxy.conf.json`.

## Build

Para gerar a versão de produção:

```bash
npm run build
```

O resultado será gerado em:

```text
dist/chef-desk
```

## Backend e segurança

O backend está em `backend/` e segue uma arquitetura modular, separando os
domínios de autenticação, clientes, fornecedores, funcionários, ingredientes,
pratos e pedidos. Controllers cuidam do protocolo HTTP, services concentram as
regras transacionais, repositories isolam a persistência e DTOs definem os
contratos validados.

Medidas implementadas:

- senhas armazenadas somente como BCrypt com custo 12;
- JWT assinado e com validade curta de 15 minutos;
- bloqueio da conta por 15 minutos após cinco falhas;
- respostas de login uniformes para reduzir enumeração de usuários;
- perfis `ADMIN`, `GERENTE` e `OPERADOR` com autorização por endpoint;
- CPF e CNPJ criptografados com AES-256-GCM e IV aleatório;
- hashes SHA-256 separados para impedir duplicidade de CPF/CNPJ sem descriptografar;
- validação de entrada e limites de tamanho em todos os DTOs;
- CORS limitado às origens configuradas;
- credenciais e chaves somente por variáveis de ambiente;
- migrations Flyway e `ddl-auto=validate`, sem alteração automática do schema;
- chaves estrangeiras, índices e constraints financeiras no PostgreSQL;
- total do pedido e preços recalculados no servidor, ignorando valores adulterados no cliente;
- respostas de erro sem stack trace ou detalhes internos.

O token do navegador fica em `sessionStorage`, sendo removido ao fechar a aba ou
ao expirar. Em uma implantação pública, prefira TLS obrigatório e um provedor
OpenID Connect com cookies `HttpOnly` ou BFF.

### API

```text
POST /api/v1/auth/login
GET|POST|PUT|DELETE /api/v1/restaurante/clientes
GET|POST|PUT|DELETE /api/v1/restaurante/fornecedores
GET|POST|PUT|DELETE /api/v1/restaurante/funcionarios
GET|POST|PUT|DELETE /api/v1/restaurante/ingredientes
GET|POST|PUT|DELETE /api/v1/restaurante/pratos
GET|POST|PUT|PATCH|DELETE /api/v1/restaurante/pedidos
```

Todos os endpoints de negócio exigem `Authorization: Bearer <token>`.

### Executar testes do backend

```bash
cd backend
mvn test
```

## Rotas Principais

| Rota | Tela |
| --- | --- |
| `/` | Dashboard |
| `/pratos` | Lista de pratos |
| `/pratos/cadastrar` | Cadastro de prato |
| `/ingredientes` | Lista de ingredientes |
| `/custos` | Calculadora de custos |
| `/fornecedores` | Lista de fornecedores |
| `/pedidos` | Lista de pedidos |
| `/clientes` | Lista de clientes |
| `/funcionarios` | Lista de funcionários |

## Scripts Disponíveis

| Comando | Função |
| --- | --- |
| `npm start` | Inicia o servidor Angular em modo desenvolvimento. |
| `npm run build` | Gera a aplicação para produção. |
| `npm run watch` | Gera build em modo observação para desenvolvimento. |
| `npm run ng` | Executa comandos do Angular CLI. |

## Boas Ideias Para Evoluir

- Salvar fichas técnicas de custos na API.
- Adicionar filtros e busca nas listagens.
- Trocar IDs manuais por selects com dados carregados da API.
- Criar relatórios de margem por prato, categoria e fornecedor.
- Exibir alertas de estoque mínimo e validade próxima.

## Sobre O Projeto

ChefDesk é uma aplicação administrativa full stack com Angular, Java/Spring Boot e PostgreSQL: CRUDs, autenticação por perfil, fichas de pratos, pedidos, cálculo de custos e uma camada visual consistente. A proposta é aproximar tecnologia e rotina operacional de restaurante em uma ferramenta simples, segura e expansível.

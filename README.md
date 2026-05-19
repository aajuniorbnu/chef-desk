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

## Build

Para gerar a versão de produção:

```bash
npm run build
```

O resultado será gerado em:

```text
dist/chef-desk
```

## Integração Com API

Os serviços da aplicação consomem a API:

```text
https://api.franciscosensaulas.com
```

Os endpoints estão organizados dentro dos services em:

```text
src/app/service/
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
- Incluir autenticação por perfil de usuário.
- Melhorar pedidos com itens dinâmicos e cálculo automático de total.

## Sobre O Projeto

ChefDesk é um exercício completo de aplicação administrativa em Angular: CRUDs, rotas, serviços, formulários, dashboard, cálculo de custos e uma camada visual consistente. A proposta é aproximar tecnologia e rotina operacional de restaurante em uma ferramenta simples, clara e expansível.

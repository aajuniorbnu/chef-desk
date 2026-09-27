# ChefDesk

Sistema de gestão para restaurantes que reúne operação, cardápio, ingredientes, fornecedores, clientes, equipe, pedidos e acompanhamento financeiro.

## Características do projeto

- Frontend responsivo em Angular 21, TypeScript, HTML e Tailwind CSS.
- Backend em Java 25 e Spring Boot 4.1, com API REST, Spring Data JPA e validação de dados.
- Persistência em PostgreSQL, com migrações versionadas pelo Flyway.
- Autenticação JWT e perfis de acesso: administrador, gerente e operador.
- Senhas protegidas com BCrypt; CPF e CNPJ criptografados.
- Documentação da API com OpenAPI/Swagger, habilitada no perfil local.
- Dashboard operacional com pedidos do dia, faturamento, ticket médio, vendas da semana, mesas ativas e fila da cozinha.
- Dashboard financeira com compras recebidas, contas a pagar, saídas pagas, recebimentos de clientes, taxas, custos e saldo das movimentações.
- Atualizações financeiras por eventos do servidor após a confirmação das transações, sem consultas periódicas dos totais.
- Carrossel de três imagens no login, com troca a cada seis segundos, navegação manual, pausa e respeito à preferência por movimento reduzido.

## Módulos

| Módulo | Finalidade |
| --- | --- |
| Pratos | Cardápio com categoria, preço, tempo de preparo, imagem e ingredientes vinculados. |
| Ingredientes | Quantidade, unidade, estoque mínimo, validade, fornecedor e histórico de compras. |
| Fichas técnicas | Cálculo de custos, perdas, porções, margem e preço sugerido. |
| Fornecedores | Cadastro dos parceiros e comparação de custos de compra. |
| Pedidos | Comandas, clientes, funcionários, itens, situação, delivery e pagamentos. |
| Clientes | Cadastro e dados de fidelidade. |
| Funcionários | Cadastro de equipe, cargos, turnos e situação. |
| Financeiro | Contas de fornecedores, recebimentos, repasses de cartão e movimentações. |

## Regras de negócio

### Pedidos e vendas

- O total do pedido é calculado no servidor a partir dos preços dos pratos e das quantidades solicitadas.
- O pedido pode ser identificado como presencial ou delivery.
- Finalizar um pedido não confirma automaticamente seu pagamento.
- Pedidos cancelados não podem receber pagamento e não entram nos indicadores operacionais de faturamento.
- Cada pedido admite um pagamento integral, em uma única forma: Pix, dinheiro ou cartão.
- Depois da confirmação do pagamento, o pedido não pode ser editado, cancelado ou excluído sem um fluxo de estorno.
- Repetir a confirmação de pagamento não cria outra entrada. Uma tentativa de trocar a forma de um pagamento já confirmado é rejeitada.

### Compras dos fornecedores

- Cada registro corresponde a um ingrediente de um pedido ou nota, com fornecedor, data, referência, quantidade e valor total.
- Os ingredientes de uma mesma compra podem compartilhar a referência do pedido ou nota.
- Compras novas ficam pendentes de recebimento.
- Somente compras recebidas participam do cálculo de custos e dos totais financeiros.
- Confirmar recebimento atualiza a referência de custo e gera uma conta a pagar pelo valor integral da linha de compra.
- Confirmar pagamento baixa a conta e registra a saída de caixa com data e hora.
- Receber e pagar executa as duas etapas na mesma transação para compras à vista.
- Não é permitido pagar uma compra antes de confirmar seu recebimento.
- Confirmações repetidas não duplicam valores nem alteram a data do primeiro pagamento. Confirmações concorrentes são protegidas por bloqueio do registro.
- O registro de compras e recebimentos não movimenta automaticamente as quantidades do estoque.

### Custos dos ingredientes

- Custo unitário = valor total da compra ÷ quantidade comprada.
- O custo atual usa a compra recebida de data mais recente do ingrediente, entre todos os fornecedores.
- Em datas iguais, prevalece o registro de maior ID.
- Uma compra antiga registrada posteriormente não substitui uma compra de data mais recente.
- O custo da compra é independente da quantidade atual em estoque.
- Sem compras recebidas, usa-se preço ÷ quantidade do cadastro; com quantidade zero, o custo de referência é zero.
- A média dos fornecedores é a média aritmética do último custo unitário recebido de cada fornecedor para o mesmo ingrediente, sem ponderação por quantidade.
- Sem compras recebidas, a média dos fornecedores fica sem valor.
- A unidade do ingrediente não pode ser alterada depois de existirem compras registradas, para preservar a comparação entre valores.

### Fichas técnicas e preços

- O custo de cada insumo é seu custo unitário atual multiplicado pela quantidade utilizada na receita.
- O subtotal da receita é a soma dos custos dos insumos.
- Custo com perdas = subtotal × (1 + percentual de perdas ÷ 100).
- Custo por porção = custo com perdas ÷ quantidade de porções, considerando no mínimo uma porção.
- Preço sugerido = custo por porção × (1 + markup ÷ 100).
- Margem = (preço de venda − custo por porção) ÷ preço de venda × 100; com preço de venda zero, o indicador é zero.
- Atualizar custos e preços sugeridos não altera automaticamente o preço de venda cadastrado.
- O resumo rápido do cardápio considera uma unidade de cada ingrediente vinculado; a ficha permite ajustar as quantidades utilizadas.

### Recebimentos dos clientes

| Origem e forma | Taxa de cartão | Custo de delivery | Entrada no caixa |
| --- | --- | --- | --- |
| Presencial — Pix | 0% | 0% | Imediata na confirmação do pagamento. |
| Presencial — dinheiro | 0% | 0% | Imediata na confirmação do pagamento. |
| Presencial — cartão | 4% | 0% | Após confirmar o repasse. |
| Delivery — Pix ou dinheiro | 0% | 20% | Imediata na confirmação, pelo valor líquido do custo. |
| Delivery — cartão | Sem taxa adicional | 20% | Após confirmar o repasse, pelo valor líquido do custo. |

- Os percentuais incidem sobre o total do pedido calculado no servidor.
- Delivery tem custo total de 20%, sem acumular os 4% do cartão.
- Cada custo é arredondado para centavos.
- Valor líquido = bruto − taxa do cartão − custo de delivery.
- O registro preserva os valores bruto e líquido, os custos e as datas de confirmação e recebimento.
- Vendas no cartão ficam a receber até a confirmação do repasse.
- Repetir a confirmação do repasse não duplica entradas nem altera a data original.
- Pedidos existentes não recebem pagamentos presumidos.

### Dashboard financeira

- Os totais financeiros consideram todo o período registrado.
- Compras pendentes de recebimento não entram nos totais de fornecedores.
- Compras recebidas e ainda não pagas compõem as contas a pagar.
- Somente pagamentos confirmados aos fornecedores compõem as saídas pagas.
- Vendas confirmadas, custos do cartão, custos de delivery, entradas líquidas recebidas e cartão a receber são apresentados separadamente.
- Custos já descontados do valor líquido não são subtraídos novamente do saldo.
- Saldo das movimentações = entradas líquidas recebidas − pagamentos aos fornecedores.
- O saldo das movimentações não representa lucro e não inclui saldo inicial ou outras despesas.
- Recebimentos, pagamentos e repasses notificam os painéis conectados somente após a transação ser concluída. Operações revertidas não geram atualização.
- A distribuição de eventos em tempo real atende sessões conectadas à mesma instância da API. Após reconectar, o painel consulta os dados atuais.

### Permissões e integridade

- As consultas e operações de negócio exigem autenticação.
- Administradores e gerentes podem registrar compras, confirmar recebimentos e pagamentos de fornecedores e confirmar repasses de cartão.
- Usuários autenticados podem registrar pedidos e seus pagamentos, respeitando as validações do servidor.
- Restrições de banco, chaves estrangeiras e transações protegem a consistência dos registros financeiros.
- Credenciais e chaves são configurações externas e não fazem parte do repositório.

## Limites atuais

- Os pagamentos e repasses são registros internos de operações realizadas; o sistema não executa transferências bancárias.
- Não há pagamentos parciais, divisão entre formas, parcelamento ou estornos.
- Fichas montadas na calculadora ainda não possuem persistência própria na API.
- Compras não geram movimentação automática de estoque.
- O financeiro não inclui outras despesas, conciliação bancária ou saldo inicial.

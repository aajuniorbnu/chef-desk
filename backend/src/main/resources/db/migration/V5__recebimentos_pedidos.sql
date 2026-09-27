ALTER TABLE pedidos ADD COLUMN delivery BOOLEAN NOT NULL DEFAULT FALSE;
CREATE TABLE recebimentos_pedido (
    id BIGSERIAL PRIMARY KEY,
    pedido_id BIGINT NOT NULL UNIQUE REFERENCES pedidos(id) ON DELETE RESTRICT,
    forma_pagamento VARCHAR(20) NOT NULL CHECK (forma_pagamento IN ('PIX','DINHEIRO','CARTAO')),
    bruto NUMERIC(14,2) NOT NULL CHECK (bruto >= 0),
    taxa_cartao NUMERIC(14,2) NOT NULL CHECK (taxa_cartao >= 0),
    custo_delivery NUMERIC(14,2) NOT NULL CHECK (custo_delivery >= 0),
    liquido NUMERIC(14,2) NOT NULL CHECK (liquido >= 0 AND liquido = bruto - taxa_cartao - custo_delivery),
    confirmado_em TIMESTAMPTZ NOT NULL,
    recebido_em TIMESTAMPTZ,
    CHECK (forma_pagamento = 'CARTAO' OR recebido_em IS NOT NULL)
);

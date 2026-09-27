ALTER TABLE compras_ingrediente ADD COLUMN pago_em TIMESTAMPTZ;
ALTER TABLE compras_ingrediente ADD CONSTRAINT ck_compra_pagamento_recebida CHECK (pago_em IS NULL OR recebido);

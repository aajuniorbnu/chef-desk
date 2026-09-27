-- Compras existentes precisam de confirmação explícita de recebimento.
ALTER TABLE compras_ingrediente ADD COLUMN recebido BOOLEAN NOT NULL DEFAULT FALSE;
CREATE INDEX ix_compras_recebidas ON compras_ingrediente(ingrediente_id, data DESC, id DESC) WHERE recebido = TRUE;

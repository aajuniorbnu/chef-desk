CREATE TABLE compras_ingrediente (
    id BIGSERIAL PRIMARY KEY,
    ingrediente_id BIGINT NOT NULL REFERENCES ingredientes(id) ON DELETE RESTRICT,
    fornecedor_id BIGINT NOT NULL REFERENCES fornecedores(id) ON DELETE RESTRICT,
    data DATE NOT NULL,
    referencia VARCHAR(80) NOT NULL,
    quantidade NUMERIC(14,3) NOT NULL CHECK (quantidade > 0),
    valor_total NUMERIC(14,2) NOT NULL CHECK (valor_total >= 0)
);
CREATE INDEX ix_compras_ingrediente_data ON compras_ingrediente(ingrediente_id, data DESC, id DESC);

CREATE TABLE usuarios (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(254) NOT NULL,
    password_hash VARCHAR(100) NOT NULL,
    nome VARCHAR(120) NOT NULL,
    role VARCHAR(30) NOT NULL,
    ativo BOOLEAN NOT NULL DEFAULT TRUE,
    failed_login_attempts INTEGER NOT NULL DEFAULT 0,
    locked_until TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uk_usuarios_email UNIQUE (email),
    CONSTRAINT ck_usuarios_role CHECK (role IN ('ADMIN', 'GERENTE', 'OPERADOR')),
    CONSTRAINT ck_usuarios_failed_attempts CHECK (failed_login_attempts >= 0)
);

CREATE TABLE clientes (
    id BIGSERIAL PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    email VARCHAR(254) NOT NULL,
    telefone VARCHAR(30) NOT NULL,
    data_nascimento DATE NOT NULL,
    pontos_fidelidade INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uk_clientes_email UNIQUE (email),
    CONSTRAINT ck_clientes_pontos CHECK (pontos_fidelidade >= 0)
);

CREATE TABLE fornecedores (
    id BIGSERIAL PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    cnpj_encrypted TEXT NOT NULL,
    cnpj_hash VARCHAR(64) NOT NULL,
    email VARCHAR(254) NOT NULL,
    telefone VARCHAR(30) NOT NULL,
    cidade VARCHAR(100) NOT NULL,
    estado VARCHAR(2) NOT NULL,
    categoria VARCHAR(80) NOT NULL,
    ativo BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uk_fornecedores_cnpj_hash UNIQUE (cnpj_hash)
);

CREATE TABLE funcionarios (
    id BIGSERIAL PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    cpf_encrypted TEXT NOT NULL,
    cpf_hash VARCHAR(64) NOT NULL,
    email VARCHAR(254) NOT NULL,
    cargo VARCHAR(80) NOT NULL,
    turno VARCHAR(50) NOT NULL,
    salario NUMERIC(14,2) NOT NULL,
    data_admissao DATE NOT NULL,
    ativo BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uk_funcionarios_cpf_hash UNIQUE (cpf_hash),
    CONSTRAINT uk_funcionarios_email UNIQUE (email),
    CONSTRAINT ck_funcionarios_salario CHECK (salario >= 0)
);

CREATE TABLE ingredientes (
    id BIGSERIAL PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    quantidade NUMERIC(14,3) NOT NULL,
    unidade VARCHAR(30) NOT NULL,
    estoque_minimo NUMERIC(14,3) NOT NULL,
    validade DATE,
    fornecedor_id BIGINT NOT NULL REFERENCES fornecedores(id) ON DELETE RESTRICT,
    preco NUMERIC(14,2) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT ck_ingredientes_quantidade CHECK (quantidade >= 0),
    CONSTRAINT ck_ingredientes_estoque_minimo CHECK (estoque_minimo >= 0),
    CONSTRAINT ck_ingredientes_preco CHECK (preco >= 0)
);
CREATE INDEX ix_ingredientes_fornecedor ON ingredientes(fornecedor_id);

CREATE TABLE pratos (
    id BIGSERIAL PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    descricao VARCHAR(1000) NOT NULL,
    categoria VARCHAR(80) NOT NULL,
    preco NUMERIC(14,2) NOT NULL,
    tempo_preparo INTEGER NOT NULL,
    imagem_url VARCHAR(2048),
    ativo BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT ck_pratos_preco CHECK (preco >= 0),
    CONSTRAINT ck_pratos_tempo CHECK (tempo_preparo > 0)
);

CREATE TABLE prato_ingredientes (
    prato_id BIGINT NOT NULL REFERENCES pratos(id) ON DELETE CASCADE,
    ingrediente_id BIGINT NOT NULL REFERENCES ingredientes(id) ON DELETE RESTRICT,
    PRIMARY KEY (prato_id, ingrediente_id)
);
CREATE INDEX ix_prato_ingredientes_ingrediente ON prato_ingredientes(ingrediente_id);

CREATE TABLE pedidos (
    id BIGSERIAL PRIMARY KEY,
    cliente_id BIGINT NOT NULL REFERENCES clientes(id) ON DELETE RESTRICT,
    funcionario_id BIGINT NOT NULL REFERENCES funcionarios(id) ON DELETE RESTRICT,
    mesa INTEGER,
    status VARCHAR(40) NOT NULL,
    total NUMERIC(14,2) NOT NULL,
    observacao VARCHAR(1000),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT ck_pedidos_mesa CHECK (mesa IS NULL OR mesa > 0),
    CONSTRAINT ck_pedidos_total CHECK (total >= 0)
);
CREATE INDEX ix_pedidos_cliente ON pedidos(cliente_id);
CREATE INDEX ix_pedidos_funcionario ON pedidos(funcionario_id);
CREATE INDEX ix_pedidos_created_at ON pedidos(created_at DESC);

CREATE TABLE itens_pedido (
    id BIGSERIAL PRIMARY KEY,
    pedido_id BIGINT NOT NULL REFERENCES pedidos(id) ON DELETE CASCADE,
    prato_id BIGINT NOT NULL REFERENCES pratos(id) ON DELETE RESTRICT,
    quantidade INTEGER NOT NULL,
    preco_unitario NUMERIC(14,2) NOT NULL,
    CONSTRAINT ck_itens_pedido_quantidade CHECK (quantidade > 0),
    CONSTRAINT ck_itens_pedido_preco CHECK (preco_unitario >= 0)
);
CREATE INDEX ix_itens_pedido_pedido ON itens_pedido(pedido_id);
CREATE INDEX ix_itens_pedido_prato ON itens_pedido(prato_id);

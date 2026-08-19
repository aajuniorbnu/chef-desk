package com.chefdesk.fornecedor;
public record FornecedorResponse(Long id, String nome, String cnpj, String email, String telefone,
                                 String cidade, String estado, String categoria, boolean ativo) {}


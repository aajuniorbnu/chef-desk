package com.chefdesk.cliente;

import java.time.Instant;
import java.time.LocalDate;

public record ClienteResponse(
        Long id,
        String nome,
        String email,
        String telefone,
        LocalDate dataNascimento,
        int pontosFidelidade,
        Instant createdAt
) {
    static ClienteResponse from(Cliente cliente) {
        return new ClienteResponse(cliente.getId(), cliente.getNome(), cliente.getEmail(),
                cliente.getTelefone(), cliente.getDataNascimento(), cliente.getPontosFidelidade(),
                cliente.getCreatedAt());
    }
}


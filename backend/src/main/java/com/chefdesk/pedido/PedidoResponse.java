package com.chefdesk.pedido;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
public record PedidoResponse(Long id, Long clienteId, Long funcionarioId, Integer mesa, String status,
                             List<ItemPedidoResponse> itens, BigDecimal total, String observacao,
                             String clienteNome, String funcionarioNome, Instant createdAt, boolean delivery) {
    static PedidoResponse from(Pedido p) { return new PedidoResponse(p.getId(), p.getCliente().getId(), p.getFuncionario().getId(), p.getMesa(), p.getStatus(), p.getItens().stream().map(ItemPedidoResponse::from).toList(), p.getTotal(), p.getObservacao(), p.getCliente().getNome(), p.getFuncionario().getNome(), p.getCreatedAt(), p.isDelivery()); }
}


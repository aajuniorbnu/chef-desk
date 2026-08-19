package com.chefdesk.pedido;
import java.math.BigDecimal;
public record ItemPedidoResponse(Long pratoId, String nomePrato, int quantidade, BigDecimal precoUnitario) {
    static ItemPedidoResponse from(ItemPedido i) { return new ItemPedidoResponse(i.getPrato().getId(), i.getPrato().getNome(), i.getQuantidade(), i.getPrecoUnitario()); }
}


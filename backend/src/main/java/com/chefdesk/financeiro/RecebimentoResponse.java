package com.chefdesk.financeiro;
import java.math.BigDecimal;
import java.time.Instant;
public record RecebimentoResponse(Long pedidoId, FormaPagamento formaPagamento, boolean delivery,
    BigDecimal bruto, BigDecimal taxaCartao, BigDecimal custoDelivery, BigDecimal liquido,
    Instant confirmadoEm, Instant recebidoEm) {
    public static RecebimentoResponse from(RecebimentoPedido r) {
        return new RecebimentoResponse(r.getPedido().getId(), r.getFormaPagamento(), r.getPedido().isDelivery(),
            r.getBruto(), r.getTaxaCartao(), r.getCustoDelivery(), r.getLiquido(), r.getConfirmadoEm(), r.getRecebidoEm());
    }
}

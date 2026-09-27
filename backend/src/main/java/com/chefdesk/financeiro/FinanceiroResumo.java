package com.chefdesk.financeiro;

import com.chefdesk.ingrediente.CompraIngrediente;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public record FinanceiroResumo(BigDecimal comprasRecebidas, BigDecimal contasAPagar, BigDecimal saidasPagas, List<Conta> contas,
    BigDecimal vendasConfirmadas, BigDecimal taxasCartao, BigDecimal custosDelivery,
    BigDecimal entradasLiquidas, BigDecimal cartaoAReceber, BigDecimal saldoMovimentacoes,
    List<RecebimentoResponse> recebimentos) {
    public record Conta(Long compraId, Long ingredienteId, String ingrediente, String fornecedor,
                        String referencia, BigDecimal valor, Instant pagoEm) {}
    public static FinanceiroResumo from(List<CompraIngrediente> compras) {
        return from(compras, List.of());
    }
    public static FinanceiroResumo from(List<CompraIngrediente> compras, List<RecebimentoPedido> vendas) {
        var recebidas = compras.stream().filter(CompraIngrediente::isRecebido).toList();
        var total = recebidas.stream().map(CompraIngrediente::getValorTotal).reduce(BigDecimal.ZERO, BigDecimal::add);
        var pago = recebidas.stream().filter(c -> c.getPagoEm() != null).map(CompraIngrediente::getValorTotal).reduce(BigDecimal.ZERO, BigDecimal::add);
        var contas = recebidas.stream().map(c -> new Conta(c.getId(), c.getIngrediente().getId(), c.getIngrediente().getNome(),
            c.getFornecedor().getNome(), c.getReferencia(), c.getValorTotal(), c.getPagoEm())).toList();
        var bruto = vendas.stream().map(RecebimentoPedido::getBruto).reduce(BigDecimal.ZERO, BigDecimal::add);
        var taxas = vendas.stream().map(RecebimentoPedido::getTaxaCartao).reduce(BigDecimal.ZERO, BigDecimal::add);
        var delivery = vendas.stream().map(RecebimentoPedido::getCustoDelivery).reduce(BigDecimal.ZERO, BigDecimal::add);
        var entradas = vendas.stream().filter(r -> r.getRecebidoEm() != null).map(RecebimentoPedido::getLiquido).reduce(BigDecimal.ZERO, BigDecimal::add);
        var aReceber = vendas.stream().filter(r -> r.getRecebidoEm() == null).map(RecebimentoPedido::getLiquido).reduce(BigDecimal.ZERO, BigDecimal::add);
        return new FinanceiroResumo(total, total.subtract(pago), pago, contas, bruto, taxas, delivery,
            entradas, aReceber, entradas.subtract(pago), vendas.stream().map(RecebimentoResponse::from).toList());
    }
}

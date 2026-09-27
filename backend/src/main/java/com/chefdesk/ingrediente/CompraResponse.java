package com.chefdesk.ingrediente;
import java.math.BigDecimal;
import java.time.LocalDate;
public record CompraResponse(Long id, Long fornecedorId, String fornecedorNome, LocalDate data,
    String referencia, BigDecimal quantidade, BigDecimal valorTotal, BigDecimal custoUnitario, boolean recebido, java.time.Instant pagoEm) {
    static CompraResponse from(CompraIngrediente c) {
        return new CompraResponse(c.getId(), c.getFornecedor().getId(), c.getFornecedor().getNome(),
            c.getData(), c.getReferencia(), c.getQuantidade(), c.getValorTotal(), c.custoUnitario(), c.isRecebido(), c.getPagoEm());
    }
}

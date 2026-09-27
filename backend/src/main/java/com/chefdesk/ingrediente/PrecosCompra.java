package com.chefdesk.ingrediente;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.LinkedHashMap;
import java.util.List;
public record PrecosCompra(BigDecimal ultimo, BigDecimal media) {
    // A lista deve estar ordenada pela data do pedido e, em empate, pelo ID decrescente.
    static PrecosCompra calcular(List<CompraIngrediente> compras) {
        if (compras.isEmpty()) return new PrecosCompra(null, null);
        var fornecedores = new LinkedHashMap<Long, BigDecimal>();
        for (var compra : compras) fornecedores.putIfAbsent(compra.getFornecedor().getId(), compra.custoUnitario());
        var soma = fornecedores.values().stream().reduce(BigDecimal.ZERO, BigDecimal::add);
        return new PrecosCompra(compras.getFirst().custoUnitario(),
            soma.divide(BigDecimal.valueOf(fornecedores.size()), 6, RoundingMode.HALF_UP));
    }
}

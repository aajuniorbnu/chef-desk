package com.chefdesk.ingrediente;
import java.math.BigDecimal;
import java.time.LocalDate;
public record IngredienteResponse(Long id, String nome, BigDecimal quantidade, String unidade,
                                  BigDecimal estoqueMinimo, LocalDate validade, Long fornecedorId,
                                  BigDecimal preco, String fornecedorNome, BigDecimal custoUnitarioAtual, BigDecimal mediaFornecedores,
                                  LocalDate dataUltimaCompra, String fornecedorUltimaCompra) {
    static IngredienteResponse from(Ingrediente i, java.util.List<CompraIngrediente> compras) {
        var precos = PrecosCompra.calcular(compras);
        var ultima = compras.isEmpty() ? null : compras.getFirst();
        return new IngredienteResponse(i.getId(), i.getNome(), i.getQuantidade(), i.getUnidade(),
                i.getEstoqueMinimo(), i.getValidade(), i.getFornecedor().getId(), i.getPreco(),
                i.getFornecedor().getNome(), precos.ultimo() != null ? precos.ultimo() :
                (i.getQuantidade().signum() > 0 ? i.getPreco().divide(i.getQuantidade(), 6, java.math.RoundingMode.HALF_UP) : BigDecimal.ZERO),
                precos.media(), ultima == null ? null : ultima.getData(), ultima == null ? null : ultima.getFornecedor().getNome());
    }
}


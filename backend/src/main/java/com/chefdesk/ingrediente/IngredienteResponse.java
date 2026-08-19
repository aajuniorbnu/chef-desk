package com.chefdesk.ingrediente;
import java.math.BigDecimal;
import java.time.LocalDate;
public record IngredienteResponse(Long id, String nome, BigDecimal quantidade, String unidade,
                                  BigDecimal estoqueMinimo, LocalDate validade, Long fornecedorId,
                                  BigDecimal preco, String fornecedorNome) {
    static IngredienteResponse from(Ingrediente i) {
        return new IngredienteResponse(i.getId(), i.getNome(), i.getQuantidade(), i.getUnidade(),
                i.getEstoqueMinimo(), i.getValidade(), i.getFornecedor().getId(), i.getPreco(),
                i.getFornecedor().getNome());
    }
}


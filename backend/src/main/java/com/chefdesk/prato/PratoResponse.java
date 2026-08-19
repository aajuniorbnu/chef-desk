package com.chefdesk.prato;
import java.math.BigDecimal;
import java.util.List;
public record PratoResponse(Long id, String nome, String descricao, String categoria, BigDecimal preco,
                            int tempoPreparo, String imagemUrl, List<Long> ingredientesIds, boolean ativo) {
    static PratoResponse from(Prato p) { return new PratoResponse(p.getId(), p.getNome(), p.getDescricao(), p.getCategoria(), p.getPreco(), p.getTempoPreparo(), p.getImagemUrl(), p.getIngredientes().stream().map(i -> i.getId()).sorted().toList(), p.isAtivo()); }
}


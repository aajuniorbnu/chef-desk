package com.chefdesk.ingrediente;

import com.chefdesk.fornecedor.Fornecedor;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import org.junit.jupiter.api.Test;
import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.*;

class PrecosCompraTest {
    private CompraIngrediente compra(long fornecedorId, String quantidade, String total) {
        var fornecedor = mock(Fornecedor.class);
        when(fornecedor.getId()).thenReturn(fornecedorId);
        return new CompraIngrediente(mock(Ingrediente.class), fornecedor,
            new CompraRequest(fornecedorId, LocalDate.now(), "NF-123", new BigDecimal(quantidade), new BigDecimal(total)));
    }
    @Test void usaUltimaCompraEMediaDoUltimoPrecoPorFornecedor() {
        var precos = PrecosCompra.calcular(List.of(
            compra(1, "2", "30"), compra(2, "10", "100"), compra(1, "1", "99")));
        assertThat(precos.ultimo()).isEqualByComparingTo("15");
        assertThat(precos.media()).isEqualByComparingTo("12.5");
    }
    @Test void naoInventaMediaSemCompras() {
        var precos = PrecosCompra.calcular(List.of());
        assertThat(precos.ultimo()).isNull();
        assertThat(precos.media()).isNull();
    }
    @Test void aceitaCustoZeroSemRecorrerAoPrecoAntigo() {
        var precos = PrecosCompra.calcular(List.of(compra(1, "3", "0"), compra(1, "1", "90")));
        assertThat(precos.ultimo()).isZero();
        assertThat(precos.media()).isZero();
    }
    @Test void preservaPrecisaoParaQuantidadesFracionadas() {
        assertThat(compra(1, "0.125", "2.50").custoUnitario()).isEqualByComparingTo("20");
    }
    @Test void custoDaCompraIndependeDoEstoqueAtual() {
        var ingrediente = mock(Ingrediente.class);
        var fornecedor = mock(Fornecedor.class);
        when(ingrediente.getFornecedor()).thenReturn(fornecedor);
        when(ingrediente.getQuantidade()).thenReturn(BigDecimal.ZERO);
        when(ingrediente.getPreco()).thenReturn(new BigDecimal("999"));
        var response = IngredienteResponse.from(ingrediente, List.of(compra(1, "2", "30")));
        assertThat(response.custoUnitarioAtual()).isEqualByComparingTo("15");
    }
    @Test void semComprasUsaCadastroEMantemMediaAusente() {
        var ingrediente = mock(Ingrediente.class);
        when(ingrediente.getFornecedor()).thenReturn(mock(Fornecedor.class));
        when(ingrediente.getQuantidade()).thenReturn(new BigDecimal("4"));
        when(ingrediente.getPreco()).thenReturn(new BigDecimal("20"));
        var response = IngredienteResponse.from(ingrediente, List.of());
        assertThat(response.custoUnitarioAtual()).isEqualByComparingTo("5");
        assertThat(response.mediaFornecedores()).isNull();
    }
}

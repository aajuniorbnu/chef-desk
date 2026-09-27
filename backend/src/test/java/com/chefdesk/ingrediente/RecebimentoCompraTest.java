package com.chefdesk.ingrediente;

import com.chefdesk.fornecedor.Fornecedor;
import com.chefdesk.fornecedor.FornecedorService;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.*;

class RecebimentoCompraTest {
    @Test void compraNovaFicaPendenteEAConfirmacaoPodeSerRepetida() {
        var compra = new CompraIngrediente(mock(Ingrediente.class), mock(Fornecedor.class),
            new CompraRequest(1L, LocalDate.now(), "NF", BigDecimal.ONE, BigDecimal.TEN));
        assertThat(compra.isRecebido()).isFalse();
        compra.receber();
        compra.receber();
        assertThat(compra.isRecebido()).isTrue();
    }

    @Test void custosConsultamSomenteComprasRecebidas() {
        var repository = mock(IngredienteRepository.class);
        var compras = mock(CompraRepository.class);
        var ingrediente = mock(Ingrediente.class);
        when(ingrediente.getId()).thenReturn(1L);
        when(ingrediente.getFornecedor()).thenReturn(mock(Fornecedor.class));
        when(ingrediente.getQuantidade()).thenReturn(BigDecimal.ONE);
        when(ingrediente.getPreco()).thenReturn(BigDecimal.TEN);
        when(repository.findById(1L)).thenReturn(Optional.of(ingrediente));
        when(compras.findByIngredienteIdAndRecebidoTrueOrderByDataDescIdDesc(1L)).thenReturn(List.of());
        var service = new IngredienteService(repository, mock(FornecedorService.class), compras, mock(org.springframework.context.ApplicationEventPublisher.class));
        assertThat(service.get(1L).custoUnitarioAtual()).isEqualByComparingTo("10");
        verify(compras).findByIngredienteIdAndRecebidoTrueOrderByDataDescIdDesc(1L);
        verify(compras, never()).findByIngredienteIdOrderByDataDescIdDesc(anyLong());
    }
}

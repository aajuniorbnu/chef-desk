package com.chefdesk.ingrediente;

import com.chefdesk.financeiro.FinanceiroResumo;
import com.chefdesk.financeiro.FinanceiroAlterado;
import com.chefdesk.fornecedor.Fornecedor;
import com.chefdesk.fornecedor.FornecedorService;
import com.chefdesk.common.error.BusinessException;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.springframework.context.ApplicationEventPublisher;
import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;

class FinanceiroCompraTest {
    private CompraIngrediente compra(String total) {
        return new CompraIngrediente(mock(Ingrediente.class), mock(Fornecedor.class),
            new CompraRequest(1L, LocalDate.now(), "NF-1", BigDecimal.ONE, new BigDecimal(total)));
    }
    @Test void pendentesNaoEntramNoFinanceiro() {
        var resumo = FinanceiroResumo.from(List.of(compra("30")));
        assertThat(resumo.comprasRecebidas()).isZero();
        assertThat(resumo.contasAPagar()).isZero();
        assertThat(resumo.saidasPagas()).isZero();
        assertThat(resumo.contas()).isEmpty();
    }
    @Test void recebimentoGeraContaEPagamentoBaixaSemDuplicar() {
        var compra = compra("120.50");
        compra.receber();
        var antes = FinanceiroResumo.from(List.of(compra));
        assertThat(antes.contasAPagar()).isEqualByComparingTo("120.50");
        assertThat(antes.saidasPagas()).isZero();
        compra.pagar();
        var data = compra.getPagoEm();
        compra.receber(); compra.pagar();
        var depois = FinanceiroResumo.from(List.of(compra));
        assertThat(depois.contasAPagar()).isZero();
        assertThat(depois.saidasPagas()).isEqualByComparingTo("120.50");
        assertThat(depois.comprasRecebidas()).isEqualByComparingTo("120.50");
        assertThat(compra.getPagoEm()).isEqualTo(data);
        assertThat(depois.contas()).hasSize(1);
    }
    @Test void naoPermitePagarSemReceber() {
        var compra = compra("10");
        assertThatThrownBy(compra::pagar).isInstanceOf(BusinessException.class);
        assertThat(compra.getPagoEm()).isNull();
    }
    @Test void somaContasPendentesEPagasSeparadamente() {
        var a = compra("10"); a.receber();
        var b = compra("20"); b.receber(); b.pagar();
        var resumo = FinanceiroResumo.from(List.of(a, b, compra("90")));
        assertThat(resumo.comprasRecebidas()).isEqualByComparingTo("30");
        assertThat(resumo.contasAPagar()).isEqualByComparingTo("10");
        assertThat(resumo.saidasPagas()).isEqualByComparingTo("20");
    }
    @Test void receberEPagarUsaBloqueioEPublicaEvento() {
        var repository = mock(CompraRepository.class);
        var eventos = mock(ApplicationEventPublisher.class);
        var compra = compra("42");
        when(repository.bloquear(2L, 1L)).thenReturn(Optional.of(compra));
        var service = new IngredienteService(mock(IngredienteRepository.class), mock(FornecedorService.class), repository, eventos);
        service.receberCompra(1L, 2L, true);
        assertThat(compra.isRecebido()).isTrue();
        assertThat(compra.getPagoEm()).isNotNull();
        verify(repository).bloquear(2L, 1L);
        verify(eventos).publishEvent(any(FinanceiroAlterado.class));
    }
}

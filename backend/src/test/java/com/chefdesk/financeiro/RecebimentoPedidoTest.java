package com.chefdesk.financeiro;

import com.chefdesk.pedido.Pedido;
import com.chefdesk.pedido.PedidoRepository;
import com.chefdesk.common.error.BusinessException;
import org.springframework.context.ApplicationEventPublisher;
import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;

class RecebimentoPedidoTest {
    private Pedido pedido(boolean delivery, String valor) {
        var pedido = mock(Pedido.class);
        when(pedido.getId()).thenReturn(1L);
        when(pedido.getTotal()).thenReturn(new BigDecimal(valor));
        when(pedido.getStatus()).thenReturn("FINALIZADO");
        when(pedido.isDelivery()).thenReturn(delivery);
        return pedido;
    }
    @ParameterizedTest
    @CsvSource({"PIX,false,0,0,100,true", "DINHEIRO,false,0,0,100,true", "CARTAO,false,4,0,96,false",
                "PIX,true,0,20,80,true", "DINHEIRO,true,0,20,80,true", "CARTAO,true,0,20,80,false"})
    void calculaAsTresFormasComESemDelivery(FormaPagamento forma, boolean delivery, String taxa, String custo, String liquido, boolean imediato) {
        var r = new RecebimentoPedido(pedido(delivery, "100"), forma);
        assertThat(r.getTaxaCartao()).isEqualByComparingTo(taxa);
        assertThat(r.getCustoDelivery()).isEqualByComparingTo(custo);
        assertThat(r.getLiquido()).isEqualByComparingTo(liquido);
        assertThat(r.getRecebidoEm() != null).isEqualTo(imediato);
    }
    @Test void arredondaTaxasEmCentavos() {
        var r = new RecebimentoPedido(pedido(false, "19.99"), FormaPagamento.CARTAO);
        assertThat(r.getTaxaCartao()).isEqualByComparingTo("0.80");
        assertThat(r.getLiquido()).isEqualByComparingTo("19.19");
    }
    @Test void repasseMoveValorParaCaixaSemDuplicar() {
        var r = new RecebimentoPedido(pedido(true, "100"), FormaPagamento.CARTAO);
        var antes = FinanceiroResumo.from(List.of(), List.of(r));
        assertThat(antes.entradasLiquidas()).isZero();
        assertThat(antes.cartaoAReceber()).isEqualByComparingTo("80");
        r.confirmarRepasse();
        var data = r.getRecebidoEm();
        r.confirmarRepasse();
        var depois = FinanceiroResumo.from(List.of(), List.of(r));
        assertThat(depois.entradasLiquidas()).isEqualByComparingTo("80");
        assertThat(depois.cartaoAReceber()).isZero();
        assertThat(depois.saldoMovimentacoes()).isEqualByComparingTo("80");
        assertThat(depois.custosDelivery()).isEqualByComparingTo("20");
        assertThat(r.getRecebidoEm()).isEqualTo(data);
    }
    @Test void pedidoCanceladoNaoRecebePagamento() {
        var pedido = pedido(false, "100"); when(pedido.getStatus()).thenReturn("CANCELADO");
        assertThatThrownBy(() -> new RecebimentoPedido(pedido, FormaPagamento.PIX)).isInstanceOf(BusinessException.class);
    }
    @Test void pixNaoPermiteNovoRepasse() {
        var r = new RecebimentoPedido(pedido(false, "100"), FormaPagamento.PIX);
        assertThatThrownBy(r::confirmarRepasse).isInstanceOf(BusinessException.class);
    }
    @Test void repeticaoDoPagamentoNaoCriaOutroRecebimento() {
        var pedidos = mock(PedidoRepository.class); var recebimentos = mock(RecebimentoRepository.class);
        var eventos = mock(ApplicationEventPublisher.class); var pedido = pedido(false, "100");
        when(pedidos.bloquear(1L)).thenReturn(Optional.of(pedido));
        var existente = new RecebimentoPedido(pedido, FormaPagamento.PIX);
        when(recebimentos.findByPedidoId(1L)).thenReturn(Optional.of(existente));
        var service = new RecebimentoService(pedidos, recebimentos, eventos);
        service.confirmar(1L, new RecebimentoRequest(FormaPagamento.PIX));
        verify(recebimentos, never()).save(any());
        verifyNoInteractions(eventos);
        assertThatThrownBy(() -> service.confirmar(1L, new RecebimentoRequest(FormaPagamento.CARTAO))).isInstanceOf(BusinessException.class);
    }
    @Test void usaTotalDoServidorEPublicaEvento() {
        var pedidos = mock(PedidoRepository.class); var recebimentos = mock(RecebimentoRepository.class);
        var eventos = mock(ApplicationEventPublisher.class);
        var pedido = pedido(false, "150");
        when(pedidos.bloquear(1L)).thenReturn(Optional.of(pedido));
        when(recebimentos.findByPedidoId(1L)).thenReturn(Optional.empty());
        new RecebimentoService(pedidos, recebimentos, eventos).confirmar(1L, new RecebimentoRequest(FormaPagamento.CARTAO));
        verify(recebimentos).save(argThat(r -> r.getLiquido().compareTo(new BigDecimal("144")) == 0));
        verify(eventos).publishEvent(any(FinanceiroAlterado.class));
    }
}

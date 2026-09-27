package com.chefdesk.financeiro;

import com.chefdesk.pedido.PedidoRepository;
import com.chefdesk.common.error.BusinessException;
import com.chefdesk.common.error.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.context.ApplicationEventPublisher;

@Service
public class RecebimentoService {
    private final PedidoRepository pedidos;
    private final RecebimentoRepository recebimentos;
    private final ApplicationEventPublisher eventos;
    public RecebimentoService(PedidoRepository pedidos, RecebimentoRepository recebimentos, ApplicationEventPublisher eventos) {
        this.pedidos = pedidos; this.recebimentos = recebimentos; this.eventos = eventos;
    }
    @Transactional public void confirmar(Long pedidoId, RecebimentoRequest request) {
        var pedido = pedidos.bloquear(pedidoId).orElseThrow(() -> new ResourceNotFoundException("Pedido", pedidoId));
        var existente = recebimentos.findByPedidoId(pedidoId);
        if (existente.isPresent()) {
            if (existente.get().getFormaPagamento() != request.formaPagamento())
                throw new BusinessException("Este pedido já possui pagamento confirmado com outra forma.");
            return;
        }
        recebimentos.save(new RecebimentoPedido(pedido, request.formaPagamento()));
        eventos.publishEvent(new FinanceiroAlterado());
    }
    @Transactional public void repassar(Long pedidoId) {
        pedidos.bloquear(pedidoId).orElseThrow(() -> new ResourceNotFoundException("Pedido", pedidoId));
        var recebimento = recebimentos.findByPedidoId(pedidoId).orElseThrow(() -> new ResourceNotFoundException("Recebimento", pedidoId));
        recebimento.confirmarRepasse();
        eventos.publishEvent(new FinanceiroAlterado());
    }
}

package com.chefdesk.financeiro;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.EntityGraph;
import java.util.List;
import java.util.Optional;
public interface RecebimentoRepository extends JpaRepository<RecebimentoPedido, Long> {
    Optional<RecebimentoPedido> findByPedidoId(Long pedidoId);
    boolean existsByPedidoId(Long pedidoId);
    @EntityGraph(attributePaths = {"pedido"})
    List<RecebimentoPedido> findAllByOrderByConfirmadoEmDesc();
}

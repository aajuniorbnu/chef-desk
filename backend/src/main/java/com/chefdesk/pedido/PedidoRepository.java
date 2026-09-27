package com.chefdesk.pedido;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
public interface PedidoRepository extends JpaRepository<Pedido, Long> {
    @org.springframework.data.jpa.repository.Lock(jakarta.persistence.LockModeType.PESSIMISTIC_WRITE)
    @org.springframework.data.jpa.repository.Query("select p from Pedido p where p.id = :id")
    java.util.Optional<Pedido> bloquear(Long id);
    List<Pedido> findAllByOrderByCreatedAtDesc();
    List<Pedido> findAllByClienteIdOrderByCreatedAtDesc(Long clienteId);
}


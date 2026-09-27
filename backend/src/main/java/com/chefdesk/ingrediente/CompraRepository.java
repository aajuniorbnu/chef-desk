package com.chefdesk.ingrediente;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
public interface CompraRepository extends JpaRepository<CompraIngrediente, Long> {
    List<CompraIngrediente> findByIngredienteIdOrderByDataDescIdDesc(Long ingredienteId);
    List<CompraIngrediente> findByIngredienteIdAndRecebidoTrueOrderByDataDescIdDesc(Long ingredienteId);
    @org.springframework.data.jpa.repository.Lock(jakarta.persistence.LockModeType.PESSIMISTIC_WRITE)
    @org.springframework.data.jpa.repository.Query("select c from CompraIngrediente c where c.id = :id and c.ingrediente.id = :ingredienteId")
    java.util.Optional<CompraIngrediente> bloquear(Long id, Long ingredienteId);
    @org.springframework.data.jpa.repository.EntityGraph(attributePaths = {"ingrediente", "fornecedor"})
    List<CompraIngrediente> findByRecebidoTrueOrderByDataDescIdDesc();
    boolean existsByIngredienteId(Long ingredienteId);
}

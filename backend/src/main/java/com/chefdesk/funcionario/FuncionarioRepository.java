package com.chefdesk.funcionario;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
public interface FuncionarioRepository extends JpaRepository<Funcionario, Long> {
    List<Funcionario> findAllByAtivoTrueOrderByNomeAsc();
}


package com.chefdesk.funcionario;

import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/v1/restaurante/funcionarios")
@PreAuthorize("hasAnyRole('ADMIN','GERENTE')")
public class FuncionarioController {
    private final FuncionarioService service; public FuncionarioController(FuncionarioService service) { this.service = service; }
    @GetMapping public List<FuncionarioResponse> list() { return service.list(); }
    @GetMapping("/ativos") public List<FuncionarioResponse> active() { return service.active(); }
    @GetMapping("/{id}") public FuncionarioResponse get(@PathVariable Long id) { return service.get(id); }
    @PostMapping public ResponseEntity<Void> create(@Valid @RequestBody FuncionarioRequest r) { var item = service.create(r); return ResponseEntity.created(URI.create("/api/v1/restaurante/funcionarios/" + item.id())).build(); }
    @PutMapping("/{id}") public ResponseEntity<Void> update(@PathVariable Long id, @Valid @RequestBody FuncionarioRequest r) { service.update(id, r); return ResponseEntity.noContent().build(); }
    @DeleteMapping("/{id}") @PreAuthorize("hasRole('ADMIN')") public ResponseEntity<Void> delete(@PathVariable Long id) { service.delete(id); return ResponseEntity.noContent().build(); }
}

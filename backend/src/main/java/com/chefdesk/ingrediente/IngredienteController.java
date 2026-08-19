package com.chefdesk.ingrediente;

import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/v1/restaurante/ingredientes")
public class IngredienteController {
    private final IngredienteService service; public IngredienteController(IngredienteService service) { this.service = service; }
    @GetMapping public List<IngredienteResponse> list() { return service.list(); }
    @GetMapping("/{id}") public IngredienteResponse get(@PathVariable Long id) { return service.get(id); }
    @PostMapping @PreAuthorize("hasAnyRole('ADMIN','GERENTE')") public ResponseEntity<Void> create(@Valid @RequestBody IngredienteRequest r) { var item = service.create(r); return ResponseEntity.created(URI.create("/api/v1/restaurante/ingredientes/" + item.id())).build(); }
    @PutMapping("/{id}") @PreAuthorize("hasAnyRole('ADMIN','GERENTE')") public ResponseEntity<Void> update(@PathVariable Long id, @Valid @RequestBody IngredienteRequest r) { service.update(id, r); return ResponseEntity.noContent().build(); }
    @DeleteMapping("/{id}") @PreAuthorize("hasRole('ADMIN')") public ResponseEntity<Void> delete(@PathVariable Long id) { service.delete(id); return ResponseEntity.noContent().build(); }
}


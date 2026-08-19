package com.chefdesk.prato;

import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/v1/restaurante/pratos")
public class PratoController {
    private final PratoService service; public PratoController(PratoService service) { this.service = service; }
    @GetMapping public List<PratoResponse> list() { return service.list(); }
    @GetMapping("/{id}") public PratoResponse get(@PathVariable Long id) { return service.get(id); }
    @PostMapping @PreAuthorize("hasAnyRole('ADMIN','GERENTE')") public ResponseEntity<Void> create(@Valid @RequestBody PratoRequest r) { var item = service.create(r); return ResponseEntity.created(URI.create("/api/v1/restaurante/pratos/" + item.id())).build(); }
    @PutMapping("/{id}") @PreAuthorize("hasAnyRole('ADMIN','GERENTE')") public ResponseEntity<Void> update(@PathVariable Long id, @Valid @RequestBody PratoRequest r) { service.update(id, r); return ResponseEntity.noContent().build(); }
    @DeleteMapping("/{id}") @PreAuthorize("hasRole('ADMIN')") public ResponseEntity<Void> delete(@PathVariable Long id) { service.delete(id); return ResponseEntity.noContent().build(); }
}

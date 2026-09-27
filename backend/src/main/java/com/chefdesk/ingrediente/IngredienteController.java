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
    @GetMapping("/{id}/compras") public List<CompraResponse> compras(@PathVariable Long id) { return service.compras(id); }
    @PostMapping("/{id}/compras") @PreAuthorize("hasAnyRole('ADMIN','GERENTE')")
    public ResponseEntity<Void> registrarCompra(@PathVariable Long id, @Valid @RequestBody CompraRequest r) {
        service.registrarCompra(id, r); return ResponseEntity.noContent().build();
    }
    @PatchMapping("/{id}/compras/{compraId}/receber") @PreAuthorize("hasAnyRole('ADMIN','GERENTE')")
    public ResponseEntity<Void> receberCompra(@PathVariable Long id, @PathVariable Long compraId, @RequestParam(defaultValue = "false") boolean pagarAgora) {
        service.receberCompra(id, compraId, pagarAgora); return ResponseEntity.noContent().build();
    }
    @PatchMapping("/{id}/compras/{compraId}/pagar") @PreAuthorize("hasAnyRole('ADMIN','GERENTE')")
    public ResponseEntity<Void> pagarCompra(@PathVariable Long id, @PathVariable Long compraId) {
        service.pagarCompra(id, compraId); return ResponseEntity.noContent().build();
    }
    @DeleteMapping("/{id}") @PreAuthorize("hasRole('ADMIN')") public ResponseEntity<Void> delete(@PathVariable Long id) { service.delete(id); return ResponseEntity.noContent().build(); }
}


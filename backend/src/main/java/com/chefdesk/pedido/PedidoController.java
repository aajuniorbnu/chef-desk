package com.chefdesk.pedido;

import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/v1/restaurante/pedidos")
public class PedidoController {
    private final PedidoService service; public PedidoController(PedidoService service) { this.service = service; }
    @GetMapping public List<PedidoResponse> list() { return service.list(); }
    @GetMapping("/cliente/{clienteId}") public List<PedidoResponse> byClient(@PathVariable Long clienteId) { return service.byClient(clienteId); }
    @GetMapping("/{id}") public PedidoResponse get(@PathVariable Long id) { return service.get(id); }
    @PostMapping public ResponseEntity<Void> create(@Valid @RequestBody PedidoRequest r) { var item = service.create(r); return ResponseEntity.created(URI.create("/api/v1/restaurante/pedidos/" + item.id())).build(); }
    @PutMapping("/{id}") public ResponseEntity<Void> update(@PathVariable Long id, @Valid @RequestBody PedidoRequest r) { service.update(id, r); return ResponseEntity.noContent().build(); }
    @PatchMapping("/{id}/status") public ResponseEntity<Void> status(@PathVariable Long id, @Valid @RequestBody StatusRequest r) { service.updateStatus(id, r); return ResponseEntity.noContent().build(); }
    @DeleteMapping("/{id}") @PreAuthorize("hasAnyRole('ADMIN','GERENTE')") public ResponseEntity<Void> delete(@PathVariable Long id) { service.delete(id); return ResponseEntity.noContent().build(); }
}

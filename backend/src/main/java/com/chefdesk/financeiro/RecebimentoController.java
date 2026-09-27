package com.chefdesk.financeiro;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
@RestController @RequestMapping("/api/v1/restaurante/pedidos/{id}/recebimento")
public class RecebimentoController {
    private final RecebimentoService service;
    public RecebimentoController(RecebimentoService service) { this.service = service; }
    @PostMapping public ResponseEntity<Void> confirmar(@PathVariable Long id, @Valid @RequestBody RecebimentoRequest r) {
        service.confirmar(id, r); return ResponseEntity.noContent().build();
    }
    @PatchMapping("/repasse") @PreAuthorize("hasAnyRole('ADMIN','GERENTE')")
    public ResponseEntity<Void> repasse(@PathVariable Long id) { service.repassar(id); return ResponseEntity.noContent().build(); }
}

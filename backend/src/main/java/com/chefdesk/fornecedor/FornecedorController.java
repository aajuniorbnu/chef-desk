package com.chefdesk.fornecedor;

import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/restaurante/fornecedores")
public class FornecedorController {
    private final FornecedorService service;
    public FornecedorController(FornecedorService service) { this.service = service; }
    @GetMapping public List<FornecedorResponse> list() { return service.list(); }
    @GetMapping("/{id}") public FornecedorResponse get(@PathVariable Long id) { return service.get(id); }
    @PostMapping @PreAuthorize("hasAnyRole('ADMIN','GERENTE')")
    public ResponseEntity<Void> create(@Valid @RequestBody FornecedorRequest request) {
        var item = service.create(request);
        return ResponseEntity.created(URI.create("/api/v1/restaurante/fornecedores/" + item.id())).build();
    }
    @PutMapping("/{id}") @PreAuthorize("hasAnyRole('ADMIN','GERENTE')")
    public ResponseEntity<Void> update(@PathVariable Long id, @Valid @RequestBody FornecedorRequest request) {
        service.update(id, request); return ResponseEntity.noContent().build();
    }
    @DeleteMapping("/{id}") @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) { service.delete(id); return ResponseEntity.noContent().build(); }
}


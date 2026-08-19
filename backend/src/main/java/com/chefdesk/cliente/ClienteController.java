package com.chefdesk.cliente;

import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/restaurante/clientes")
public class ClienteController {
    private final ClienteService service;
    public ClienteController(ClienteService service) { this.service = service; }

    @GetMapping
    List<ClienteResponse> list() { return service.list(); }
    @GetMapping("/{id}")
    ClienteResponse get(@PathVariable Long id) { return service.get(id); }
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','GERENTE','OPERADOR')")
    ResponseEntity<Void> create(@Valid @RequestBody ClienteRequest request) {
        var created = service.create(request);
        return ResponseEntity.created(URI.create("/api/v1/restaurante/clientes/" + created.id())).build();
    }
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','GERENTE','OPERADOR')")
    ResponseEntity<Void> update(@PathVariable Long id, @Valid @RequestBody ClienteRequest request) {
        service.update(id, request); return ResponseEntity.noContent().build();
    }
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','GERENTE')")
    ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id); return ResponseEntity.noContent().build();
    }
}

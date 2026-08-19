package com.chefdesk.cliente;

import com.chefdesk.common.error.ResourceNotFoundException;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ClienteService {
    private final ClienteRepository repository;

    public ClienteService(ClienteRepository repository) { this.repository = repository; }

    @Transactional(readOnly = true)
    public List<ClienteResponse> list() {
        return repository.findAll(Sort.by("nome")).stream().map(ClienteResponse::from).toList();
    }

    @Transactional(readOnly = true)
    public ClienteResponse get(Long id) { return ClienteResponse.from(find(id)); }

    @Transactional
    public ClienteResponse create(ClienteRequest request) {
        var cliente = new Cliente();
        cliente.update(request);
        return ClienteResponse.from(repository.save(cliente));
    }

    @Transactional
    public void update(Long id, ClienteRequest request) { find(id).update(request); }

    @Transactional
    public void delete(Long id) { repository.delete(find(id)); }

    public Cliente find(Long id) {
        return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Cliente", id));
    }
}

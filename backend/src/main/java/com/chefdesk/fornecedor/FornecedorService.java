package com.chefdesk.fornecedor;

import com.chefdesk.common.error.ResourceNotFoundException;
import com.chefdesk.common.security.CryptoService;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class FornecedorService {
    private final FornecedorRepository repository;
    private final CryptoService crypto;
    public FornecedorService(FornecedorRepository repository, CryptoService crypto) {
        this.repository = repository; this.crypto = crypto;
    }
    @Transactional(readOnly = true)
    public List<FornecedorResponse> list() { return repository.findAll(Sort.by("nome")).stream().map(this::response).toList(); }
    @Transactional(readOnly = true)
    public FornecedorResponse get(Long id) { return response(find(id)); }
    @Transactional
    public FornecedorResponse create(FornecedorRequest request) {
        var entity = new Fornecedor(); apply(entity, request); return response(repository.save(entity));
    }
    @Transactional public void update(Long id, FornecedorRequest request) { apply(find(id), request); }
    @Transactional public void delete(Long id) { repository.delete(find(id)); }
    public Fornecedor find(Long id) { return repository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Fornecedor", id)); }
    private void apply(Fornecedor entity, FornecedorRequest request) {
        var normalized = crypto.normalize(request.cnpj());
        entity.update(request, crypto.encrypt(normalized), crypto.hashForLookup(normalized));
    }
    private FornecedorResponse response(Fornecedor entity) {
        return new FornecedorResponse(entity.getId(), entity.getNome(), crypto.decrypt(entity.getCnpjEncrypted()),
                entity.getEmail(), entity.getTelefone(), entity.getCidade(), entity.getEstado(),
                entity.getCategoria(), entity.isAtivo());
    }
}


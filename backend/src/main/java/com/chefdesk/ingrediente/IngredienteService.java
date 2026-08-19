package com.chefdesk.ingrediente;

import com.chefdesk.common.error.ResourceNotFoundException;
import com.chefdesk.fornecedor.FornecedorService;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class IngredienteService {
    private final IngredienteRepository repository; private final FornecedorService fornecedores;
    public IngredienteService(IngredienteRepository repository, FornecedorService fornecedores) { this.repository = repository; this.fornecedores = fornecedores; }
    @Transactional(readOnly = true) public List<IngredienteResponse> list() { return repository.findAll(Sort.by("nome")).stream().map(IngredienteResponse::from).toList(); }
    @Transactional(readOnly = true) public IngredienteResponse get(Long id) { return IngredienteResponse.from(find(id)); }
    @Transactional public IngredienteResponse create(IngredienteRequest r) { var entity = new Ingrediente(); apply(entity, r); return IngredienteResponse.from(repository.save(entity)); }
    @Transactional public void update(Long id, IngredienteRequest r) { apply(find(id), r); }
    @Transactional public void delete(Long id) { repository.delete(find(id)); }
    public Ingrediente find(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Ingrediente", id)); }
    public List<Ingrediente> findAllByIds(java.util.Collection<Long> ids) {
        var unique = new java.util.LinkedHashSet<>(ids); var found = repository.findAllById(unique);
        if (found.size() != unique.size()) throw new ResourceNotFoundException("Ingrediente", "um dos IDs informados");
        return found;
    }
    private void apply(Ingrediente entity, IngredienteRequest r) { entity.update(r, fornecedores.find(r.fornecedorId())); }
}


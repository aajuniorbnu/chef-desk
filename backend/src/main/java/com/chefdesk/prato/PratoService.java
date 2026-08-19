package com.chefdesk.prato;

import com.chefdesk.common.error.ResourceNotFoundException;
import com.chefdesk.ingrediente.IngredienteService;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PratoService {
    private final PratoRepository repository; private final IngredienteService ingredientes;
    public PratoService(PratoRepository repository, IngredienteService ingredientes) { this.repository = repository; this.ingredientes = ingredientes; }
    @Transactional(readOnly = true) public List<PratoResponse> list() { return repository.findAll(Sort.by("nome")).stream().map(PratoResponse::from).toList(); }
    @Transactional(readOnly = true) public PratoResponse get(Long id) { return PratoResponse.from(find(id)); }
    @Transactional public PratoResponse create(PratoRequest r) { var entity = new Prato(); apply(entity, r); return PratoResponse.from(repository.save(entity)); }
    @Transactional public void update(Long id, PratoRequest r) { apply(find(id), r); }
    @Transactional public void delete(Long id) { repository.delete(find(id)); }
    public Prato find(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Prato", id)); }
    private void apply(Prato entity, PratoRequest r) { entity.update(r, ingredientes.findAllByIds(r.ingredientesIds())); }
}


package com.chefdesk.ingrediente;

import com.chefdesk.common.error.ResourceNotFoundException;
import com.chefdesk.fornecedor.FornecedorService;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class IngredienteService {
    private final org.springframework.context.ApplicationEventPublisher eventos;
    private final CompraRepository compras;
    private final IngredienteRepository repository; private final FornecedorService fornecedores;
    public IngredienteService(IngredienteRepository repository, FornecedorService fornecedores, CompraRepository compras, org.springframework.context.ApplicationEventPublisher eventos) { this.eventos = eventos; this.compras = compras; this.repository = repository; this.fornecedores = fornecedores; }
    @Transactional(readOnly = true) public List<IngredienteResponse> list() { return repository.findAll(Sort.by("nome")).stream().map(this::response).toList(); }
    @Transactional(readOnly = true) public IngredienteResponse get(Long id) { return response(find(id)); }
    @Transactional public IngredienteResponse create(IngredienteRequest r) { var entity = new Ingrediente(); apply(entity, r); return response(repository.save(entity)); }
    @Transactional public void update(Long id, IngredienteRequest r) { apply(find(id), r); }
    @Transactional public void delete(Long id) { repository.delete(find(id)); }
    public Ingrediente find(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Ingrediente", id)); }
    public List<Ingrediente> findAllByIds(java.util.Collection<Long> ids) {
        var unique = new java.util.LinkedHashSet<>(ids); var found = repository.findAllById(unique);
        if (found.size() != unique.size()) throw new ResourceNotFoundException("Ingrediente", "um dos IDs informados");
        return found;
    }
    private IngredienteResponse response(Ingrediente i) { return IngredienteResponse.from(i, compras.findByIngredienteIdAndRecebidoTrueOrderByDataDescIdDesc(i.getId())); }
    @Transactional(readOnly = true) public List<CompraResponse> compras(Long id) {
        find(id); return compras.findByIngredienteIdOrderByDataDescIdDesc(id).stream().map(CompraResponse::from).toList();
    }
    @Transactional public void registrarCompra(Long id, CompraRequest r) {
        compras.save(new CompraIngrediente(find(id), fornecedores.find(r.fornecedorId()), r));
    }
    @Transactional public void receberCompra(Long id, Long compraId) { receberCompra(id, compraId, false); }
    @Transactional public void receberCompra(Long id, Long compraId, boolean pagarAgora) {
        var compra = compraBloqueada(id, compraId);
        compra.receber();
        if (pagarAgora) compra.pagar();
        eventos.publishEvent(new com.chefdesk.financeiro.FinanceiroAlterado());
    }
    @Transactional public void pagarCompra(Long id, Long compraId) {
        compraBloqueada(id, compraId).pagar();
        eventos.publishEvent(new com.chefdesk.financeiro.FinanceiroAlterado());
    }
    private CompraIngrediente compraBloqueada(Long id, Long compraId) {
        return compras.bloquear(compraId, id).orElseThrow(() -> new ResourceNotFoundException("Compra", compraId));
    }
    private void apply(Ingrediente entity, IngredienteRequest r) { if (entity.getId() != null && !entity.getUnidade().equalsIgnoreCase(r.unidade().trim()) && compras.existsByIngredienteId(entity.getId()))
            throw new com.chefdesk.common.error.BusinessException("Não é possível alterar a unidade de um ingrediente com compras registradas.");
        entity.update(r, fornecedores.find(r.fornecedorId())); }
}


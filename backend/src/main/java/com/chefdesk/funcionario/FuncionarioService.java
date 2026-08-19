package com.chefdesk.funcionario;

import com.chefdesk.common.error.ResourceNotFoundException;
import com.chefdesk.common.security.CryptoService;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class FuncionarioService {
    private final FuncionarioRepository repository; private final CryptoService crypto;
    public FuncionarioService(FuncionarioRepository repository, CryptoService crypto) { this.repository = repository; this.crypto = crypto; }
    @Transactional(readOnly = true) public List<FuncionarioResponse> list() { return repository.findAll(Sort.by("nome")).stream().map(this::response).toList(); }
    @Transactional(readOnly = true) public List<FuncionarioResponse> active() { return repository.findAllByAtivoTrueOrderByNomeAsc().stream().map(this::response).toList(); }
    @Transactional(readOnly = true) public FuncionarioResponse get(Long id) { return response(find(id)); }
    @Transactional public FuncionarioResponse create(FuncionarioRequest request) { var entity = new Funcionario(); apply(entity, request); return response(repository.save(entity)); }
    @Transactional public void update(Long id, FuncionarioRequest request) { apply(find(id), request); }
    @Transactional public void delete(Long id) { repository.delete(find(id)); }
    public Funcionario find(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Funcionário", id)); }
    private void apply(Funcionario entity, FuncionarioRequest request) {
        var normalized = crypto.normalize(request.cpf()); entity.update(request, crypto.encrypt(normalized), crypto.hashForLookup(normalized));
    }
    private FuncionarioResponse response(Funcionario entity) { return new FuncionarioResponse(entity.getId(), entity.getNome(), crypto.decrypt(entity.getCpfEncrypted()), entity.getEmail(), entity.getCargo(), entity.getTurno(), entity.getSalario(), entity.getDataAdmissao(), entity.isAtivo()); }
}


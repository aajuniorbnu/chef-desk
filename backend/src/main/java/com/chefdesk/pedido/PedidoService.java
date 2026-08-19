package com.chefdesk.pedido;

import com.chefdesk.cliente.ClienteService;
import com.chefdesk.common.error.ResourceNotFoundException;
import com.chefdesk.funcionario.FuncionarioService;
import com.chefdesk.prato.PratoService;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PedidoService {
    private final PedidoRepository repository; private final ClienteService clientes;
    private final FuncionarioService funcionarios; private final PratoService pratos;
    public PedidoService(PedidoRepository repository, ClienteService clientes, FuncionarioService funcionarios, PratoService pratos) {
        this.repository = repository; this.clientes = clientes; this.funcionarios = funcionarios; this.pratos = pratos;
    }
    @Transactional(readOnly = true) public List<PedidoResponse> list() { return repository.findAllByOrderByCreatedAtDesc().stream().map(PedidoResponse::from).toList(); }
    @Transactional(readOnly = true) public List<PedidoResponse> byClient(Long clienteId) { clientes.find(clienteId); return repository.findAllByClienteIdOrderByCreatedAtDesc(clienteId).stream().map(PedidoResponse::from).toList(); }
    @Transactional(readOnly = true) public PedidoResponse get(Long id) { return PedidoResponse.from(find(id)); }
    @Transactional public PedidoResponse create(PedidoRequest r) { var entity = new Pedido(); apply(entity, r); return PedidoResponse.from(repository.save(entity)); }
    @Transactional public void update(Long id, PedidoRequest r) { apply(find(id), r); }
    @Transactional public void updateStatus(Long id, StatusRequest r) { find(id).updateStatus(r.status()); }
    @Transactional public void delete(Long id) { repository.delete(find(id)); }
    private Pedido find(Long id) { return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Pedido", id)); }
    private void apply(Pedido entity, PedidoRequest r) {
        entity.updateHeader(r, clientes.find(r.clienteId()), funcionarios.find(r.funcionarioId()));
        entity.replaceItems(r.itens().stream().map(item -> new ItemPedido(pratos.find(item.pratoId()), item.quantidade())).toList());
    }
}


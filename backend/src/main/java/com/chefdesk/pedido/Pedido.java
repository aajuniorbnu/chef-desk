package com.chefdesk.pedido;

import com.chefdesk.cliente.Cliente;
import com.chefdesk.common.persistence.AuditableEntity;
import com.chefdesk.funcionario.Funcionario;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Entity @Table(name = "pedidos")
public class Pedido extends AuditableEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "cliente_id") private Cliente cliente;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "funcionario_id") private Funcionario funcionario;
    private Integer mesa;
    @Column(nullable = false) private boolean delivery;
    public boolean isDelivery() { return delivery; }
    @Column(nullable = false, length = 40) private String status;
    @Column(nullable = false, precision = 14, scale = 2) private BigDecimal total = BigDecimal.ZERO;
    @Column(length = 1000) private String observacao;
    @OneToMany(mappedBy = "pedido", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ItemPedido> itens = new ArrayList<>();

    protected Pedido() {}
    public Long getId() { return id; } public Cliente getCliente() { return cliente; }
    public Funcionario getFuncionario() { return funcionario; } public Integer getMesa() { return mesa; }
    public String getStatus() { return status; } public BigDecimal getTotal() { return total; }
    public String getObservacao() { return observacao; } public List<ItemPedido> getItens() { return itens; }

    public void updateHeader(PedidoRequest r, Cliente cliente, Funcionario funcionario) {
        this.delivery = Boolean.TRUE.equals(r.delivery());
        this.cliente = cliente; this.funcionario = funcionario; this.mesa = r.mesa() == null || r.mesa() == 0 ? null : r.mesa();
        this.status = r.status().trim().toUpperCase(java.util.Locale.ROOT);
        this.observacao = r.observacao() == null || r.observacao().isBlank() ? null : r.observacao().trim();
    }
    public void replaceItems(List<ItemPedido> novosItens) {
        Objects.requireNonNull(novosItens, "A lista de itens não pode ser nula");
        itens.clear();
        var novoTotal = BigDecimal.ZERO;
        for (var itemRecebido : novosItens) {
            var item = Objects.requireNonNull(itemRecebido, "O pedido não pode conter itens nulos");
            item.attachTo(this);
            itens.add(item);
            var subtotal = Objects.requireNonNull(item.subtotal(), "O subtotal do item não pode ser nulo");
            novoTotal = novoTotal.add(subtotal);
        }
        total = novoTotal;
    }
    public void updateStatus(String status) { this.status = status.trim().toUpperCase(java.util.Locale.ROOT); }
}

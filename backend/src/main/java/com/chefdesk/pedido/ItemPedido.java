package com.chefdesk.pedido;

import com.chefdesk.prato.Prato;
import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity @Table(name = "itens_pedido")
public class ItemPedido {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "pedido_id") private Pedido pedido;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "prato_id") private Prato prato;
    @Column(nullable = false) private int quantidade;
    @Column(name = "preco_unitario", nullable = false, precision = 14, scale = 2) private BigDecimal precoUnitario;

    protected ItemPedido() {}
    public ItemPedido(Prato prato, int quantidade) { this.prato = prato; this.quantidade = quantidade; this.precoUnitario = prato.getPreco(); }
    void attachTo(Pedido pedido) { this.pedido = pedido; }
    public Prato getPrato() { return prato; } public int getQuantidade() { return quantidade; }
    public BigDecimal getPrecoUnitario() { return precoUnitario; }
    public BigDecimal subtotal() { return precoUnitario.multiply(BigDecimal.valueOf(quantidade)); }
}


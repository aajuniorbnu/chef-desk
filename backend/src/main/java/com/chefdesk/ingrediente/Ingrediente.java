package com.chefdesk.ingrediente;

import com.chefdesk.common.persistence.AuditableEntity;
import com.chefdesk.fornecedor.Fornecedor;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity @Table(name = "ingredientes")
public class Ingrediente extends AuditableEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 120) private String nome;
    @Column(nullable = false, precision = 14, scale = 3) private BigDecimal quantidade;
    @Column(nullable = false, length = 30) private String unidade;
    @Column(name = "estoque_minimo", nullable = false, precision = 14, scale = 3) private BigDecimal estoqueMinimo;
    private LocalDate validade;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "fornecedor_id") private Fornecedor fornecedor;
    @Column(nullable = false, precision = 14, scale = 2) private BigDecimal preco;

    protected Ingrediente() {}
    public Long getId() { return id; } public String getNome() { return nome; }
    public BigDecimal getQuantidade() { return quantidade; } public String getUnidade() { return unidade; }
    public BigDecimal getEstoqueMinimo() { return estoqueMinimo; } public LocalDate getValidade() { return validade; }
    public Fornecedor getFornecedor() { return fornecedor; } public BigDecimal getPreco() { return preco; }
    public void update(IngredienteRequest r, Fornecedor fornecedor) {
        nome = r.nome().trim(); quantidade = r.quantidade(); unidade = r.unidade().trim();
        estoqueMinimo = r.estoqueMinimo(); validade = r.validade(); this.fornecedor = fornecedor; preco = r.preco();
    }
}


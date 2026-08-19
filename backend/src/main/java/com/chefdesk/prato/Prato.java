package com.chefdesk.prato;

import com.chefdesk.common.persistence.AuditableEntity;
import com.chefdesk.ingrediente.Ingrediente;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.util.LinkedHashSet;
import java.util.Set;

@Entity @Table(name = "pratos")
public class Prato extends AuditableEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 120) private String nome;
    @Column(nullable = false, length = 1000) private String descricao;
    @Column(nullable = false, length = 80) private String categoria;
    @Column(nullable = false, precision = 14, scale = 2) private BigDecimal preco;
    @Column(name = "tempo_preparo", nullable = false) private int tempoPreparo;
    @Column(name = "imagem_url", length = 2048) private String imagemUrl;
    @Column(nullable = false) private boolean ativo;
    @ManyToMany
    @JoinTable(name = "prato_ingredientes", joinColumns = @JoinColumn(name = "prato_id"), inverseJoinColumns = @JoinColumn(name = "ingrediente_id"))
    private Set<Ingrediente> ingredientes = new LinkedHashSet<>();

    protected Prato() {}
    public Long getId() { return id; } public String getNome() { return nome; }
    public String getDescricao() { return descricao; } public String getCategoria() { return categoria; }
    public BigDecimal getPreco() { return preco; } public int getTempoPreparo() { return tempoPreparo; }
    public String getImagemUrl() { return imagemUrl; } public boolean isAtivo() { return ativo; }
    public Set<Ingrediente> getIngredientes() { return ingredientes; }
    public void update(PratoRequest r, java.util.Collection<Ingrediente> ingredientes) {
        nome = r.nome().trim(); descricao = r.descricao().trim(); categoria = r.categoria().trim();
        preco = r.preco(); tempoPreparo = r.tempoPreparo(); imagemUrl = normalizeNullable(r.imagemUrl());
        ativo = r.ativo(); this.ingredientes.clear(); this.ingredientes.addAll(ingredientes);
    }
    private String normalizeNullable(String value) { return value == null || value.isBlank() ? null : value.trim(); }
}

